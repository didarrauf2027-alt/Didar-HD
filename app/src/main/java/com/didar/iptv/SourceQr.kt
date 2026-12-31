package com.didar.iptv

import android.app.Dialog
import android.graphics.Color
import android.view.Gravity
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import java.io.InputStream
import java.net.Inet4Address
import java.net.NetworkInterface
import java.net.ServerSocket
import java.net.Socket
import java.net.URLDecoder
import java.security.SecureRandom
import java.util.Collections
import kotlin.concurrent.thread

/** QR bo "m3u", "xtream" w "mac": mobile form pir dakatawa, TV pashakawti dakat. */
object SourceQr {

    fun show(s: SettingsScreen, type: String) {
        val a = s.a
        val ip = localIp()
        if (ip == null) {
            Toast.makeText(a, "تیڤی بە Wi-Fi یان کێبڵ پەیوەست نییە", Toast.LENGTH_LONG).show()
            return
        }
        val server = try { ServerSocket(0) } catch (e: Exception) {
            Toast.makeText(a, "نەکرایەوە، دووبارە هەوڵ بدەرەوە", Toast.LENGTH_LONG).show()
            return
        }
        val token = ByteArray(8).also { SecureRandom().nextBytes(it) }
            .joinToString("") { "%02x".format(it) }
        val url = "http://$ip:${server.localPort}/?t=$token"

        val d = a.resources.displayMetrics.density
        fun px(v: Int) = (v * d).toInt()

        val box = LinearLayout(a).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(px(24), px(20), px(24), px(20))
            setBackgroundColor(Color.parseColor("#0A1A44"))
        }
        fun word(t: String, size: Float) = TextView(a).apply {
            text = t
            textSize = size
            gravity = Gravity.CENTER
            setTextColor(Color.WHITE)
            setPadding(0, px(6), 0, px(6))
        }
        box.addView(word("بە کامێرای مۆبایل QR ـەکە بخوێنەوە", 18f))
        box.addView(ImageView(a).apply {
            Qr.make(url)?.let { setImageDrawable(QrDrawable(it)) }
            setBackgroundColor(Color.WHITE)
            setPadding(px(12), px(12), px(12), px(12))
        }, LinearLayout.LayoutParams(px(220), px(220)))
        box.addView(word("مۆبایل و تیڤی لە یەک Wi-Fi بن", 14f))
        box.addView(word(url, 12f))

        val dialog = Dialog(a)
        dialog.setContentView(box)
        dialog.setOnDismissListener { runCatching { server.close() } }
        dialog.show()

        thread(name = "source-qr") {
            while (!server.isClosed) {
                val sock = try { server.accept() } catch (e: Exception) { break }
                val values = runCatching { sock.use { answer(it, type, token) } }.getOrNull()
                    ?: continue
                runCatching { server.close() }
                a.runOnUiThread {
                    Sources.set(a, type, values[0], values[1], values[2])
                    dialog.dismiss()
                    s.dialog.dismiss()
                    s.onRefresh.invoke()
                    Toast.makeText(a, "پاشەکەوت کرا ✓", Toast.LENGTH_LONG).show()
                }
            }
        }
    }

    private fun fields(type: String) = when (type) {
        "xtream" -> listOf("Server (http://host:port)", "Username", "Password")
        "mac" -> listOf("Portal (http://host/c/)", "MAC (00:1A:79:XX:XX:XX)")
        else -> listOf("M3U URL")
    }

    /** Returns [a, b, c] once a complete form has arrived, otherwise null. */
    private fun answer(sock: Socket, type: String, token: String): List<String>? {
        sock.soTimeout = 5000
        val input = sock.getInputStream()
        val first = readLine(input).split(" ")
        if (first.size < 2) return null
        var length = 0
        while (true) {
            val h = readLine(input)
            if (h.isEmpty()) break
            if (h.startsWith("Content-Length:", true)) {
                length = h.substringAfter(':').trim().toIntOrNull() ?: 0
            }
        }
        if (first[1] != "/?t=$token") {
            send(sock, "403 Forbidden", "Forbidden")
            return null
        }
        val names = fields(type)
        if (first[0] == "POST" && length in 1..8192) {
            val body = ByteArray(length)
            var n = 0
            while (n < length) {
                val r = input.read(body, n, length - n)
                if (r < 0) break
                n += r
            }
            val form = String(body, 0, n).split("&").associate {
                it.substringBefore('=') to
                    URLDecoder.decode(it.substringAfter('=', ""), "UTF-8").trim()
            }
            val v = names.indices.map { form["f$it"].orEmpty() }
            if (v.all { it.isNotEmpty() }) {
                send(sock, "200 OK", page("<h2>✓ نێردرا، سەیری تیڤییەکە بکە</h2>"))
                return v + List(3 - v.size) { "" }
            }
        }
        val inputs = names.mapIndexed { i, label ->
            val kind = if (label == "Password") "password" else "text"
            "<label>$label</label><input name=f$i type=$kind required " +
                "autocapitalize=off autocorrect=off spellcheck=false dir=ltr>"
        }.joinToString("")
        send(sock, "200 OK", page(
            "<h2>${type.uppercase()}</h2><form method=post>$inputs<button>ناردن بۆ تیڤی</button></form>"
        ))
        return null
    }

    private fun page(body: String) =
        "<!doctype html><html dir=rtl><meta charset=utf-8>" +
            "<meta name=viewport content='width=device-width,initial-scale=1'>" +
            "<style>body{background:#0A1A44;color:#fff;font-family:sans-serif;padding:20px}" +
            "input,button{width:100%;box-sizing:border-box;padding:14px;margin:6px 0 14px;" +
            "font-size:16px;border-radius:10px;border:0}" +
            "button{background:#FFD400;color:#0A1A44;font-weight:bold}</style>$body</html>"

    private fun send(sock: Socket, status: String, html: String) {
        val bytes = html.toByteArray()
        sock.getOutputStream().apply {
            write(("HTTP/1.1 $status\r\nContent-Type: text/html; charset=utf-8\r\n" +
                "Content-Length: ${bytes.size}\r\nCache-Control: no-store\r\n" +
                "Connection: close\r\n\r\n").toByteArray())
            write(bytes)
            flush()
        }
    }

    private fun readLine(input: InputStream): String {
        val out = StringBuilder()
        while (out.length < 4096) {
            val c = input.read()
            if (c < 0 || c == '\n'.code) break
            if (c != '\r'.code) out.append(c.toChar())
        }
        return out.toString()
    }

    private fun localIp(): String? = runCatching {
        for (ni in Collections.list(NetworkInterface.getNetworkInterfaces())) {
            if (!ni.isUp || ni.isLoopback) continue
            for (addr in Collections.list(ni.inetAddresses)) {
                if (addr is Inet4Address && addr.isSiteLocalAddress) return@runCatching addr.hostAddress
            }
        }
        null
    }.getOrNull()
}
