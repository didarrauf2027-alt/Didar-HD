package com.didar.iptv

import java.io.DataInputStream
import java.io.DataOutputStream
import java.io.File

data class Channel(
    val name: String,
    val url: String,
    val logo: String,
    val group: String,
    val radio: Boolean = false,
    // The owner's own logo drawn over the picture: image link, corner (tl, tr, bl, br) and size (s, m, l).
    val mark: String = "",
    val markPos: String = "",
    val markSize: String = "",
    // Backup links for the same channel, tried in turn when the link before fails.
    val alts: List<String> = emptyList(),
    // What the channel's server is to be told, when its owner asks for it: the name of the browser
    // (User-Agent) and the page the link is opened from (Referer). Empty = the app's usual ones.
    val agent: String = "",
    val referer: String = "",
    // The channel's name in the programme guide (tvg-id), when the list gives one (Epg.kt).
    val tid: String = "",
    // Its DRM (Drm.kt): "clearkey" or "widevine", and the keys (KID:KEY) or the licence server's address.
    val drm: String = "",
    val lic: String = "",
    // Its picture made by a program, not the video chip (SoftDecode.kt): hz-soft="1", which the admin panel writes.
    val soft: Boolean = false,
    // Pinned by the owner (hz-pin="1", from the admin panel): always first, and Edit mode cannot move it.
    val pin: Boolean = false,
    // A «💎 Premium» channel (hz-pay="1", from the admin panel): shown with «$»; a Free code gets no link for it (Trial.kt).
    val pay: Boolean = false
)

object Store {
    var list: List<Channel> = emptyList()
    var index: Int = 0
}

object M3u {
    private val logoRe = Regex("tvg-logo=\"([^\"]*)\"")
    private val groupRe = Regex("group-title=\"([^\"]*)\"")
    private val idRe = Regex("tvg-id=\"([^\"]*)\"")
    // The programme guide's address, in the list's first line: url-tvg="..." (or x-tvg-url).
    private val guideRe = Regex("(?:url-tvg|x-tvg-url)=\"([^\",]*)")
    // radio="true" marks a radio station. The admin panel writes it.
    private val radioRe = Regex("radio=\"(true|1)\"", RegexOption.IGNORE_CASE)
    private val markRe = Regex("hz-mark=\"([^\"]*)\"")
    private val posRe = Regex("hz-pos=\"([^\"]*)\"")
    private val sizeRe = Regex("hz-size=\"([^\"]*)\"")
    private val softRe = Regex("hz-soft=\"(1|true)\"", RegexOption.IGNORE_CASE)
    private val pinRe = Regex("hz-pin=\"(1|true)\"", RegexOption.IGNORE_CASE)
    private val payRe = Regex("hz-pay=\"(1|true)\"", RegexOption.IGNORE_CASE)
    private const val BG = "#DIDAR-RADIO-BG:"
    // How to reach the seller, for the Contact page of Settings: "wa=...&tg=...&vb=...&h=...&p=...",
    // each value written as in a link. The admin panel writes it.
    private const val CONTACT = "#DIDAR-CONTACT:"
    // A backup link: a line between the channel's #EXTINF line and its own link. The admin panel writes it.
    private const val ALT = "#DIDAR-ALT:"
    // What to tell the channel's server: lines in the same place, written the way other players know them.
    // The admin panel writes them; a list made elsewhere may have them too.
    private val optRe = Regex("^#EXTVLCOPT:http-(user-agent|referr?er)=(.*)$", RegexOption.IGNORE_CASE)
    // The same, written after the link itself: link|User-Agent=...&Referer=...
    private val tailRe = Regex("^(.+?)\\|((?:user-agent|referr?er|drmscheme|drmlicense)=.*)$", RegexOption.IGNORE_CASE)
    // A channel's DRM, the way Kodi writes it (Drm.kt).
    private const val PROP = "#KODIPROP:inputstream.adaptive."

    // The picture shown behind radio stations. It comes from the list's
    // "#DIDAR-RADIO-BG:" line, which the admin panel writes. Empty = no picture.
    @Volatile
    var radioBg = ""
        private set

    // How to reach the seller: wa (WhatsApp), tg (Telegram), vb (Viber), h (hours), p (place); empty when unknown.
    @Volatile
    var contact: Map<String, String> = emptyMap()
        private set

    // The address of the programme guide that the list names; empty when it names none.
    @Volatile
    var epgUrl = ""
        private set

    fun parse(text: String, defaultGroup: String): List<Channel> {
        val out = ArrayList<Channel>()
        var name: String? = null
        var logo = ""
        var group = ""
        var radio = false
        var mark = ""
        var pos = ""
        var size = ""
        var alts = ArrayList<String>()
        var agent = ""
        var referer = ""
        var bg = ""
        var guide = ""
        var tid = ""
        var drm = ""
        var lic = ""
        var soft = false
        var pin = false
        var pay = false
        // Many lists write the DRM lines before the #EXTINF line of their channel: they wait for it here.
        var waitDrm = ""
        var waitLic = ""
        var reach = emptyMap<String, String>()
        for (raw in text.lineSequence()) {
            val s = raw.trim()
            if (s.isEmpty()) continue
            if (s.startsWith("#EXTM3U")) {
                guide = guideRe.find(s)?.groupValues?.get(1)?.trim() ?: ""
            } else if (s.startsWith(CONTACT)) {
                reach = s.substring(CONTACT.length).split("&").mapNotNull { part ->
                    val k = part.substringBefore("=", "").trim()
                    val v = decode(part.substringAfter("=", "")).trim()
                    if (k.isEmpty() || v.isEmpty()) null else Pair(k, v)
                }.toMap()
            } else if (s.startsWith(BG)) {
                bg = s.substring(BG.length).trim()
            } else if (s.startsWith("#EXTINF")) {
                name = s.substringAfterLast(",").trim()
                logo = logoRe.find(s)?.groupValues?.get(1) ?: ""
                group = groupRe.find(s)?.groupValues?.get(1) ?: ""
                radio = radioRe.containsMatchIn(s)
                mark = markRe.find(s)?.groupValues?.get(1)?.trim() ?: ""
                pos = posRe.find(s)?.groupValues?.get(1) ?: ""
                size = sizeRe.find(s)?.groupValues?.get(1) ?: ""
                tid = idRe.find(s)?.groupValues?.get(1)?.trim() ?: ""
                soft = softRe.containsMatchIn(s)
                pin = pinRe.containsMatchIn(s)
                pay = payRe.containsMatchIn(s)
                alts = ArrayList()
                agent = ""
                referer = ""
                drm = waitDrm
                lic = waitLic
                waitDrm = ""
                waitLic = ""
            } else if (s.startsWith(PROP, ignoreCase = true)) {
                val k = s.substring(PROP.length).substringBefore("=").trim().lowercase()
                val v = s.substringAfter("=", "").trim()
                if (k == "license_type") { if (name != null) drm = drmKind(v) else waitDrm = drmKind(v) }
                else if (k == "license_key") { if (name != null) lic = v else waitLic = v }
            } else if (s.startsWith(ALT)) {
                val u = s.substring(ALT.length).trim()
                if (name != null && u.isNotEmpty()) alts.add(u)
            } else if (s.startsWith("#")) {
                val m = if (name != null) optRe.find(s) else null
                if (m != null) {
                    val v = m.groupValues[2].trim()
                    if (m.groupValues[1].startsWith("u", ignoreCase = true)) agent = v else referer = v
                }
            } else if (name != null) {
                var link = s
                val tail = tailRe.find(s)
                if (tail != null) {
                    link = tail.groupValues[1]
                    for (part in tail.groupValues[2].split("&")) {
                        val key = part.substringBefore("=").trim().lowercase()
                        val v = decode(part.substringAfter("=", "")).trim()
                        when (key) {
                            "user-agent" -> agent = v
                            "referer", "referrer" -> referer = v
                            "drmscheme" -> drm = drmKind(v)
                            "drmlicense" -> lic = v
                        }
                    }
                }
                out.add(Channel(name, link, logo, group.ifEmpty { defaultGroup }, radio, mark, pos, size, alts, agent, referer, tid, drm, lic, soft, pin, pay))
                name = null
            }
        }
        radioBg = bg
        epgUrl = guide
        contact = reach
        return out
    }

    // ---- the list already read is kept (channels.bin): while the text is the same, it is not read line by line again.
    // Raise CACHE when Channel or parse() changes.
    private const val CACHE = 1

    @Synchronized
    fun parseKept(dir: File, text: String, defaultGroup: String): List<Channel> {
        val f = File(dir, "channels.bin")
        val key = "$CACHE|${text.length}|${text.hashCode()}|$defaultGroup"
        try {
            DataInputStream(f.inputStream().buffered(65536)).use { i ->
                if (i.str() == key) {
                    val bg = i.str()
                    val guide = i.str()
                    val reach = LinkedHashMap<String, String>()
                    repeat(i.readInt()) { reach[i.str()] = i.str() }
                    val n = i.readInt()
                    val out = ArrayList<Channel>(n)
                    repeat(n) {
                        out.add(Channel(i.str(), i.str(), i.str(), i.str(), i.readBoolean(), i.str(), i.str(), i.str(),
                            List(i.readInt()) { _ -> i.str() }, i.str(), i.str(), i.str(), i.str(), i.str(),
                            i.readBoolean(), i.readBoolean(), i.readBoolean()))
                    }
                    radioBg = bg
                    epgUrl = guide
                    contact = reach
                    return out
                }
            }
        } catch (_: Exception) {}

        val out = parse(text, defaultGroup)
        try {
            val tmp = File(dir, "channels.tmp")
            DataOutputStream(tmp.outputStream().buffered(65536)).use { o ->
                o.str(key); o.str(radioBg); o.str(epgUrl)
                o.writeInt(contact.size)
                for ((k, v) in contact) { o.str(k); o.str(v) }
                o.writeInt(out.size)
                for (c in out) {
                    o.str(c.name); o.str(c.url); o.str(c.logo); o.str(c.group)
                    o.writeBoolean(c.radio)
                    o.str(c.mark); o.str(c.markPos); o.str(c.markSize)
                    o.writeInt(c.alts.size); for (a in c.alts) o.str(a)
                    o.str(c.agent); o.str(c.referer); o.str(c.tid); o.str(c.drm); o.str(c.lic)
                    o.writeBoolean(c.soft); o.writeBoolean(c.pin); o.writeBoolean(c.pay)
                }
            }
            tmp.renameTo(f)
        } catch (_: Exception) {}
        return out
    }

    private fun DataOutputStream.str(s: String) {
        val b = s.toByteArray(Charsets.UTF_8)
        writeInt(b.size)
        write(b)
    }

    private fun DataInputStream.str(): String {
        val b = ByteArray(readInt())
        readFully(b)
        return String(b, Charsets.UTF_8)
    }

    // A value as it stands after a link, where its letters may be written as %20 and the like.
    private fun decode(v: String): String =
        try { java.net.URLDecoder.decode(v.replace("+", "%2B"), "UTF-8") } catch (_: Exception) { v }
}
