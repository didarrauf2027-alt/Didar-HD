package com.didar.iptv

import android.content.Context
import android.util.Base64
import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException
import java.net.HttpURLConnection
import java.net.InetAddress
import java.net.ServerSocket
import java.net.Socket
import java.net.URL
import java.net.URLDecoder
import java.net.URLEncoder
import java.util.concurrent.Callable
import java.util.concurrent.ExecutionException
import java.util.concurrent.Executors
import java.util.concurrent.Future

// The viewer's own list, added in Settings after a code (SourcesUi.kt): an M3U link, an Xtream account or a MAC
// portal. Each is made into M3U text, so the rest of the app reads it as it reads any list.
object Sources {
    const val M3U = "m3u"
    const val XTREAM = "xtream"
    const val MAC = "mac"
    private const val PORT = 38917
    private const val MAG = "Mozilla/5.0 (QtEmbedded; U; Linux; C) AppleWebKit/533.3 (KHTML, like Gecko) MAG200 stbapp ver: 2 rev: 250 Safari/533.3"

    private val AGENTS = listOf("VLC/3.0.20 LibVLC/3.0.20", "IPTVSmartersPro", "okhttp/4.12.0", "Mozilla/5.0")

    // What worked the last time, so that refused ways are not tried again on every load.
    @Volatile private var good = 0
    @Volatile private var apiOnly = false

    private fun prefs(c: Context) = c.getSharedPreferences("kurdtv", Context.MODE_PRIVATE)
    fun type(c: Context) = prefs(c).getString("src_type", "") ?: ""
    fun value(c: Context, k: String) = prefs(c).getString("src_$k", "") ?: ""

    fun set(c: Context, type: String, a: String = "", b: String = "", d: String = "") {
        prefs(c).edit().putString("src_type", type).putString("src_a", a).putString("src_b", b).putString("src_c", d).putBoolean("src_api", false).apply()
        apiOnly = false
        token = ""
    }

    private fun address(s: String): String {
        val t = s.trim()
        return if ("://" in t) t else "http://$t"
    }
    private fun enc(s: String) = URLEncoder.encode(s, "UTF-8").replace("+", "%20")

    private fun get(u: String, headers: Map<String, String> = emptyMap(), hops: Int = 0, agent: Int = 0): String {
        val h = URL(u).openConnection() as HttpURLConnection
        h.connectTimeout = 15_000
        h.readTimeout = 60_000
        // Many IPTV servers answer a media player and refuse a browser's name.
        h.setRequestProperty("User-Agent", AGENTS[(good + agent) % AGENTS.size])
        for ((k, v) in headers) h.setRequestProperty(k, v)
        try {
            val code = h.responseCode
            // A move from http to https (or back) is not followed by Android on its own.
            val next = h.getHeaderField("Location")
            if (code in 300..399 && next != null && hops < 5) return get(URL(URL(u), next).toString(), headers, hops + 1, agent)
            // Refused: some servers answer only the players they know.
            if (code == 403 && "User-Agent" !in headers && agent < AGENTS.lastIndex) return get(u, headers, hops, agent + 1)
            if (code != 200) throw IOException("HTTP $code")
            if ("User-Agent" !in headers && agent > 0) good = (good + agent) % AGENTS.size
            return h.inputStream.bufferedReader().use { it.readText() }
        } finally { h.disconnect() }
    }

    // The list of the source chosen. Not for the main thread.
    fun text(c: Context): String {
        good = prefs(c).getInt("src_agent", 0).coerceIn(0, AGENTS.lastIndex)
        apiOnly = prefs(c).getBoolean("src_api", false)
        val t = when (type(c)) {
            XTREAM -> xtream(address(value(c, "a")).trimEnd('/'), value(c, "b"), value(c, "c"))
            MAC -> mac(c)
            else -> m3u(address(value(c, "a")))
        }
        if (!t.contains("#EXTINF")) throw IOException("not a list")
        prefs(c).edit().putInt("src_agent", good).putBoolean("src_api", apiOnly).apply()
        return t
    }

    // An M3U link. A server that closes the download of a get.php link often still gives the same account's
    // channels by player_api, so the name and password in the link are used for that.
    private fun m3u(link: String): String {
        val at = link.indexOf("/get.php?")
        var refused: IOException? = null
        if (!apiOnly || at < 0) try { return get(link) } catch (e: IOException) { refused = e }
        if (at < 0) throw refused ?: IOException("not a list")
        val q = link.substring(at + "/get.php?".length).split('&')
            .associate { it.substringBefore('=') to URLDecoder.decode(it.substringAfter('=', ""), "UTF-8") }
        val user = q["username"] ?: throw refused ?: IOException("not a list")
        val pass = q["password"] ?: throw refused ?: IOException("not a list")
        // get.php was asked just now, so it is not asked a second time.
        apiOnly = true
        return try { xtream(link.substring(0, at), user, pass) } catch (e: Exception) { apiOnly = false; throw e }
    }

    // One channel as two lines of M3U. A comma would cut the name (M3u.kt), so it is written the Kurdish way.
    private fun line(out: StringBuilder, name: String, logo: String, group: String, url: String) {
        fun clean(s: String) = s.replace('\n', ' ').replace('\r', ' ').replace("\"", "'")
        out.append("#EXTINF:-1")
        if (logo.startsWith("http")) out.append(" tvg-logo=\"").append(clean(logo)).append('"')
        out.append(" group-title=\"").append(clean(group)).append("\",").append(clean(name).replace(',', '،')).append('\n')
        out.append(url).append('\n')
    }

    // ---- Xtream: the provider's own M3U (live, films and series); where that is closed, live and films by player_api.
    private fun xtream(base: String, user: String, pass: String): String {
        val who = "username=" + enc(user) + "&password=" + enc(pass)
        if (!apiOnly) try {
            val all = get("$base/get.php?$who&type=m3u_plus&output=ts")
            if (all.contains("#EXTINF")) return all
        } catch (_: IOException) {}
        val api = "$base/player_api.php?$who"
        val out = StringBuilder("#EXTM3U\n")
        // Two answers are fetched at a time.
        val pool = Executors.newFixedThreadPool(2)
        fun fetch(action: String) = pool.submit(Callable { get("$api&action=$action") })
        fun wait(f: Future<String>): String = try { f.get() } catch (e: ExecutionException) { throw e.cause ?: e }
        fun part(cats: Future<String>, streams: Future<String>, path: String) {
            val names = HashMap<String, String>()
            val cs = JSONArray(wait(cats))
            for (i in 0 until cs.length()) cs.optJSONObject(i)?.let { names[it.optString("category_id")] = it.optString("category_name") }
            val l = JSONArray(wait(streams))
            for (i in 0 until l.length()) {
                val o = l.optJSONObject(i) ?: continue
                val ext = if (path == "live") "ts" else o.optString("container_extension").ifEmpty { "mp4" }
                line(out, o.optString("name"), o.optString("stream_icon"), names[o.optString("category_id")] ?: "",
                    "$base/$path/" + enc(user) + "/" + enc(pass) + "/" + o.optString("stream_id") + "." + ext)
            }
        }
        try {
            val liveCats = fetch("get_live_categories")
            val liveList = fetch("get_live_streams")
            val vodCats = fetch("get_vod_categories")
            val vodList = fetch("get_vod_streams")
            part(liveCats, liveList, "live")
            try { part(vodCats, vodList, "movie") } catch (_: Exception) {}
        } finally { pool.shutdownNow() }
        apiOnly = true
        return out.toString()
    }

    // ---- MAC portal (Stalker): the live channels. A channel's link lives a short while, so the list holds an
    // address on this device, and the portal is asked for the real link when the channel is opened (serve).
    @Volatile private var token = ""
    @Volatile private var api = ""

    private fun root(portal: String) = address(portal).trimEnd('/').removeSuffix("/c")

    private fun headers(c: Context): Map<String, String> {
        val h = hashMapOf(
            "User-Agent" to MAG, "X-User-Agent" to "Model: MAG250; Link: WiFi", "Referer" to root(value(c, "a")) + "/c/",
            "Cookie" to "mac=" + enc(value(c, "b").trim().uppercase()) + "; stb_lang=en; timezone=Asia%2FBaghdad")
        if (token.isNotEmpty()) h["Authorization"] = "Bearer $token"
        return h
    }

    private fun ask(c: Context, q: String): Any {
        val o = JSONObject(get("$api?$q&JsHttpRequest=1-xml", headers(c)))
        return o.opt("js") ?: throw IOException("portal")
    }

    @Synchronized
    private fun login(c: Context) {
        val r = root(value(c, "a"))
        var last: Exception = IOException("portal")
        for (p in listOf("$r/portal.php", "$r/server/load.php", "$r/stalker_portal/server/load.php")) {
            try {
                api = p
                token = ""
                token = (ask(c, "type=stb&action=handshake") as JSONObject).getString("token")
                ask(c, "type=stb&action=get_profile")
                return
            } catch (e: Exception) { last = e }
        }
        token = ""
        throw IOException(last.message)
    }

    private fun mac(c: Context): String {
        login(c)
        val names = HashMap<String, String>()
        val gs = ask(c, "type=itv&action=get_genres") as JSONArray
        for (i in 0 until gs.length()) gs.optJSONObject(i)?.let { names[it.optString("id")] = it.optString("title") }
        val data = (ask(c, "type=itv&action=get_all_channels") as JSONObject).getJSONArray("data")
        val out = StringBuilder("#EXTM3U\n")
        for (i in 0 until data.length()) {
            val o = data.optJSONObject(i) ?: continue
            val cmd = o.optString("cmd")
            if (cmd.isEmpty()) continue
            val key = Base64.encodeToString(cmd.toByteArray(Charsets.UTF_8), Base64.URL_SAFE or Base64.NO_WRAP or Base64.NO_PADDING)
            line(out, o.optString("name"), o.optString("logo"), names[o.optString("tv_genre_id")] ?: "",
                "http://127.0.0.1:$PORT/mac/$key.ts")
        }
        return out.toString()
    }

    private fun link(c: Context, cmd: String): String {
        fun once(): String {
            val js = ask(c, "type=itv&action=create_link&cmd=" + enc(cmd)) as JSONObject
            val u = js.getString("cmd").trim().substringAfterLast(' ')
            if (!u.startsWith("http") && !u.startsWith("rtmp") && !u.startsWith("rtsp")) throw IOException("portal")
            return u
        }
        if (token.isNotEmpty()) try { return once() } catch (_: Exception) {}
        login(c)
        return once()
    }

    @Volatile private var server: ServerSocket? = null

    // Answers the players of this app alone (127.0.0.1): "/mac/<channel>.ts" is sent on to the portal's link.
    fun serve(c: Context) {
        if (server != null) return
        val app = c.applicationContext
        val s = try { ServerSocket(PORT, 20, InetAddress.getByName("127.0.0.1")) } catch (_: Exception) { return }
        server = s
        Thread {
            while (true) {
                val k = try { s.accept() } catch (_: Exception) { break }
                Thread { answer(app, k) }.start()
            }
        }.also { it.isDaemon = true }.start()
    }

    private fun answer(c: Context, k: Socket) {
        try {
            k.soTimeout = 10_000
            val path = k.getInputStream().bufferedReader().readLine()?.split(' ')?.getOrNull(1) ?: return
            val reply = try {
                if (type(c) != MAC || !path.startsWith("/mac/")) throw IOException("no")
                val cmd = String(Base64.decode(path.removePrefix("/mac/").substringBefore('.'), Base64.URL_SAFE), Charsets.UTF_8)
                "HTTP/1.1 302 Found\r\nLocation: " + link(c, cmd) + "\r\n"
            } catch (_: Exception) { "HTTP/1.1 502 Bad Gateway\r\n" }
            k.getOutputStream().write((reply + "Content-Length: 0\r\nConnection: close\r\n\r\n").toByteArray(Charsets.UTF_8))
        } catch (_: Exception) {
        } finally { try { k.close() } catch (_: Exception) {} }
    }
}
