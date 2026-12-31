package com.didar.iptv

// How the channel list comes to the main screen (MainActivity.kt): a new app gets its own code, the code (or a direct
// address) brings the list, and a refused code asks for another.

// A new app gets its own code first (Join.kt).
internal fun MainActivity.join() = Join(this) { c, why ->
    if (c == null) askCode(why) else {
        getSharedPreferences("kurdtv", 0).edit().putString("code", c).putString("url", "").apply()
        load()
    }
}.show()

internal fun MainActivity.askCode(error: String = "") {
    if (isFinishing || isDestroyed) return
    if (fullscreen) setFullscreen(false)
    val p = getSharedPreferences("kurdtv", 0)
    ActivationScreen(this, p.getString("code", "") ?: "", error, shown.isNotEmpty()) { v ->
        val ed = p.edit()
        if (v.startsWith("http", ignoreCase = true)) ed.putString("url", v).putString("code", "")
        else ed.putString("code", v).putString("url", "")
        ed.apply()
        load()
    }.show()
}

// "first": as the app opens, over the list kept on the device (Quick.kt): when the server's is the same, nothing is drawn again.
internal fun MainActivity.load(first: Boolean = false) {
    val p = getSharedPreferences("kurdtv", 0)
    val code = p.getString("code", "") ?: ""
    val direct = p.getString("url", "") ?: ""
    if (code.isEmpty() && direct.isEmpty()) return
    Thread {
        try {
            val playlistUrl = if (code.isNotEmpty()) Access.resolve(this, code) else direct
            // The viewer's own list (Sources.kt) only after a code, and the code is still asked about first:
            // a wrong or ended one is refused as before.
            val own = code.isNotEmpty() && Sources.type(this).isNotEmpty()
            val text = if (own) {
                try {
                    Access.fetch(playlistUrl)
                    p.edit().putString("expires", Access.expires).apply()
                } catch (e: CodeException) { throw e } catch (_: Exception) {}
                Sources.text(this)
            } else {
                Access.fetch(playlistUrl).also { p.edit().putString("expires", Access.expires).apply() }
            }
            val parsed = if (first && Quick.same(text)) null else {
                cacheFile.writeText(text)
                M3u.parseKept(filesDir, text, getString(R.string.other_group))
            }
            runOnUiThread {
                if (parsed != null) setData(parsed)
                // The window of a scan, when one is open (ChannelSearch.kt).
                ChannelSearch.found(this)
                live.loaded()
            }
        } catch (e: CodeException) {
            runOnUiThread {
                ChannelSearch.failed()
                quiet()
                askCode(e.message ?: getString(R.string.code_invalid))
            }
        } catch (e: Exception) {
            runOnUiThread {
                ChannelSearch.failed()
                // For the viewer's own list, say why (without the address, which may hold a password).
                val why = if (Sources.type(this).isEmpty()) "" else
                    "\n" + e.javaClass.simpleName + ": " + (e.message ?: "").replace(Regex("\\S*://\\S*"), "…").take(80)
                say(getString(R.string.load_failed) + why)
                if (shown.isEmpty() && fullscreen) setFullscreen(false)
            }
        }
    }.start()
}

// A channel found by voice (Voice.kt), played on the whole screen.
fun MainActivity.playFound(c: Channel) {
    endSearch()
    if (placeIn(shown, c) < 0) { gi = 0; applyGroup() }
    playChannel(c)
    setFullscreen(true)
}
