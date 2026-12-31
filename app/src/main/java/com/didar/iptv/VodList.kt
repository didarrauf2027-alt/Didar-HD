package com.didar.iptv

import android.content.Context
import java.io.File
import java.util.Locale

// Didar VOD without a server (api_url ends with ".invalid"): the films and series are taken from the channel list
// the app keeps (playlist.m3u). A film: a link with /movie/ in it, or a video file. A series: a link with /series/,
// or a video file, whose name has a season and an episode (S01 E02) or «ئەڵقەی ٢». The categories are the groups.
object VodList {
    private val FILES = listOf(".mp4", ".mkv", ".avi", ".mov", ".m4v", ".webm")
    private val SE = Regex("^(.*?)[\\s._\\-|]*\\bS(\\d{1,2})[\\s._\\-]*E(\\d{1,4})\\b", RegexOption.IGNORE_CASE)
    private val KU = Regex("^(.*?)[\\s._\\-|]*(?:ئەڵقەی|ئەڵقە|الحلقة|حلقة)\\s*(\\d{1,4})")
    private val KIDS = listOf("kids", "cartoon", "منداڵ", "کارتۆن", "اطفال", "أطفال")

    @Volatile private var stamp = 0L

    fun on(c: Context) = c.getString(R.string.api_url).trimEnd('/').endsWith(".invalid")

    private class Found(val title: String, val poster: String, val cat: String, val pay: Boolean) {
        val eps = ArrayList<Triple<Int, Int, String>>()
    }

    // Made again only when the kept list has changed. Not for the main thread.
    @Synchronized
    fun read(c: Context): List<VodItem> {
        val f = File(c.filesDir, "playlist.m3u")
        if (f.lastModified() == stamp && VodData.items.isNotEmpty()) return VodData.items
        val all = M3u.parse(f.readText(), c.getString(R.string.other_group))
        val cats = LinkedHashMap<String, String>()
        val films = ArrayList<VodItem>()
        val series = LinkedHashMap<String, Found>()
        for (ch in all) {
            if (ch.radio) continue
            val path = ch.url.substringBefore('?').lowercase(Locale.ROOT)
            val file = FILES.any { path.endsWith(it) }
            val movie = "/movie/" in path
            val serial = "/series/" in path
            if (!file && !movie && !serial) continue
            val kids = KIDS.any { ch.group.contains(it, true) }
            val cat = if (kids) "kids" else ch.group
            cats[cat] = if (kids) "منداڵان" else ch.group
            val se = if (movie) null else SE.find(ch.name)
            val ku = if (movie || se != null) null else KU.find(ch.name)
            val name = (se ?: ku)?.groupValues?.get(1)?.trim().orEmpty()
            if (name.isEmpty()) {
                films.add(VodItem("m" + Integer.toHexString(ch.url.hashCode()), false, ch.name, ch.logo, "", cat, 0, ch.pay, ch.url, emptyList()))
            } else {
                val s = se?.groupValues?.get(2)?.toInt() ?: 1
                val e = se?.groupValues?.get(3)?.toInt() ?: ku!!.groupValues[2].toInt()
                series.getOrPut("$cat|${name.lowercase()}") { Found(name, ch.logo, cat, ch.pay) }.eps.add(Triple(s, e, ch.url))
            }
        }
        val shows = series.map { (key, x) ->
            val eps = x.eps.sortedWith(compareBy({ it.first }, { it.second })).map { VodEp("ئەڵقەی " + kurdishDigits(it.second.toString()), it.third, it.first) }
            VodItem("s" + Integer.toHexString(key.hashCode()), true, x.title, x.poster, "", x.cat, 0, x.pay, "", eps)
        }
        VodData.putCats(cats.map { VodCat(it.key, it.value, it.value) })
        stamp = f.lastModified()
        return (shows + films).distinctBy { it.id }
    }
}
