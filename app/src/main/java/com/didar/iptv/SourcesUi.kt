package com.didar.iptv

import android.app.AlertDialog
import android.text.InputType
import android.view.View
import android.widget.EditText
import android.widget.LinearLayout

// Settings → ئەژمێر → «M3U · Xtream · MAC Portal» (Sources.kt): which list the app shows, and its details.
internal fun SettingsScreen.sources() {
    val types = listOf("", Sources.M3U, Sources.XTREAM, Sources.MAC)
    val names = listOf("لیستی کۆدەکە (بنەڕەت)", "M3U", "Xtream", "MAC Portal")
    val now = types.indexOf(Sources.type(a)).coerceAtLeast(0)
    AlertDialog.Builder(a, AlertDialog.THEME_DEVICE_DEFAULT_DARK)
        .setTitle("M3U · Xtream · MAC Portal")
        .setItems(names.mapIndexed { i, n -> if (i == now) "✓ $n" else n }.toTypedArray()) { _, i ->
            when (types[i]) {
                Sources.M3U -> form(Sources.M3U, names[i], listOf("لینکی M3U"))
                Sources.XTREAM -> form(Sources.XTREAM, names[i], listOf("سێرڤەر (http://host:port)", "ناوی بەکارهێنەر", "وشەی نهێنی"))
                Sources.MAC -> form(Sources.MAC, names[i], listOf("ناونیشانی پۆرتاڵ (http://host/c/)", "MAC (00:1A:79:XX:XX:XX)"))
                else -> { Sources.set(a, ""); dialog.dismiss(); onRefresh() }
            }
        }.show()
}

private fun SettingsScreen.form(type: String, name: String, hints: List<String>) {
    val box = LinearLayout(a)
    box.orientation = LinearLayout.VERTICAL
    box.layoutDirection = View.LAYOUT_DIRECTION_LTR
    box.setPadding(px(20f), px(8f), px(20f), 0)
    val fields = hints.mapIndexed { i, h ->
        val f = EditText(a)
        f.hint = h
        f.setSingleLine()
        f.inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS or InputType.TYPE_TEXT_VARIATION_URI
        if (Sources.type(a) == type) f.setText(Sources.value(a, listOf("a", "b", "c")[i]))
        box.addView(f, LinearLayout.LayoutParams(fill, wrap))
        f
    }
    AlertDialog.Builder(a, AlertDialog.THEME_DEVICE_DEFAULT_DARK)
        .setTitle(name)
        .setView(box)
        .setPositiveButton("پاشەکەوت") { _, _ ->
            val v = fields.map { it.text.toString().trim() }
            if (v.all { it.isNotEmpty() }) {
                Sources.set(a, type, v[0], v.getOrElse(1) { "" }, v.getOrElse(2) { "" })
                dialog.dismiss()
                onRefresh()
            }
        }
        .setNegativeButton("پاشگەزبوونەوە", null)
        .setNeutralButton("📱 QR") { _, _ -> SourceQr.show(this@form, type) }
        .show()
}
