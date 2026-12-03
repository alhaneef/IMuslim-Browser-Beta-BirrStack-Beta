/**
 * BirrNativeRuntime.kt — BirrStack Android native view runtime.
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * This runtime is the Kotlin implementation of the BirrStack NativeDOM
 * patch protocol (see packages/birrstack-native/src/renderer). It receives
 * JSON patches from the JS layer and materializes REAL Android views —
 * no WebView is involved in rendering.
 *
 * STATUS (Amanah/honesty): the JS-side protocol is the executable spec and
 * is conformance-tested (400 randomized mutation sequences prove patched
 * trees equal rebuilt trees). This Kotlin implementation follows the same
 * contract; it has NOT yet been compiled/run on an Android device in the
 * authoring environment (no Android SDK available there). It must be
 * exercised on the emulator gate before any release claims it.
 *
 * Patch protocol (JSON), applied in order:
 *   { op: "setRoot",  node: ViewNode }
 *   { op: "setProps", path: number[], props: object }
 *   { op: "replace",  path: number[], node: ViewNode }
 *   { op: "insert",   path: number[], node: ViewNode }
 *   { op: "remove",   path: number[] }
 *   { op: "move",     path: number[], from: number, to: number }
 *   (path addresses CHILDREN; move's path addresses the PARENT container)
 */

package com.birrstack.native

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.text.InputType
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import org.json.JSONArray
import org.json.JSONObject

class BirrNativeRuntime(
    private val context: Context,
    private val rootContainer: ViewGroup,
    private val eventSink: (NativeEvent) -> Unit,
) {
    /** Events forwarded to the JS layer. */
    data class NativeEvent(val target: String, val type: String, val value: String?)

    private var root: View? = null

    /** Apply a JSON array of patches, in order. */
    fun applyPatches(json: String) {
        val patches = JSONArray(json)
        for (i in 0 until patches.length()) {
            applyPatch(patches.getJSONObject(i))
        }
    }

    // ======================== patch application ========================

    private fun applyPatch(patch: JSONObject) {
        when (patch.optString("op")) {
            "setRoot" -> setRoot(patch.getJSONObject("node"))
            "setProps" -> {
                val node = nodeAt(patch.getJSONArray("path"))
                applyProps(node, patch.getJSONObject("props"))
            }
            "replace" -> {
                val path = patch.getJSONArray("path")
                val parent = parentContainerAt(path)
                val index = path.getInt(path.length() - 1)
                val fresh = materialize(patch.getJSONObject("node"))
                parent.removeViewAt(index)
                parent.addView(fresh, index)
            }
            "insert" -> {
                val path = patch.getJSONArray("path")
                val parent = parentContainerAt(path)
                val index = path.getInt(path.length() - 1)
                parent.addView(materialize(patch.getJSONObject("node")), index)
            }
            "remove" -> {
                val path = patch.getJSONArray("path")
                val parent = parentContainerAt(path)
                parent.removeViewAt(path.getInt(path.length() - 1))
            }
            "move" -> {
                val parent = containerAt(patch.getJSONArray("path"))
                val from = patch.getInt("from")
                val to = patch.getInt("to")
                val child = parent.getChildAt(from)
                parent.removeViewAt(from)
                parent.addView(child, to)
            }
        }
    }

    private fun setRoot(nodeJson: JSONObject) {
        rootContainer.removeAllViews()
        val fresh = materialize(nodeJson)
        rootContainer.addView(
            fresh,
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT,
        )
        root = fresh
    }

    // ======================== path addressing ========================

    private fun nodeAt(path: JSONArray): View {
        if (path.length() == 0) return root
            ?: throw IllegalStateException("BirrStack: empty path before setRoot")
        var node: View = root
            ?: throw IllegalStateException("BirrStack: path before setRoot")
        for (i in 0 until path.length()) {
            val idx = path.getInt(i)
            val parent = node as? ViewGroup
                ?: throw IllegalStateException("BirrStack: node at depth $i is not a ViewGroup")
            if (idx < 0 || idx >= parent.childCount) {
                throw IllegalStateException("BirrStack: child index $idx out of bounds at depth $i")
            }
            node = parent.getChildAt(idx)
        }
        return node
    }

    /** Parent container for a CHILD path like [0, 2, 1]. */
    private fun parentContainerAt(childPath: JSONArray): ViewGroup {
        if (childPath.length() == 0) {
            throw IllegalStateException("BirrStack: cannot take parent of root")
        }
        val parentPath = JSONArray()
        for (i in 0 until childPath.length() - 1) parentPath.put(childPath.get(i))
        return containerAt(parentPath)
    }

    private fun containerAt(path: JSONArray): ViewGroup {
        val view = if (path.length() == 0) {
            root ?: throw IllegalStateException("BirrStack: containerAt(root) before setRoot")
        } else nodeAt(path)
        return view as? ViewGroup
            ?: throw IllegalStateException("BirrStack: expected ViewGroup at path $path")
    }

    // ======================== view materialization ========================

    private fun materialize(nodeJson: JSONObject): View {
        val type = nodeJson.optString("type")
        val props = nodeJson.optJSONObject("props") ?: JSONObject()
        val children = nodeJson.optJSONArray("children")

        val view: View = when (type) {
            "text" -> TextView(context)
            "button" -> Button(context)
            "input" -> EditText(context)
            "image" -> ImageView(context)
            "scroll" -> ScrollView(context)
            "list", "view" -> LinearLayout(context)
            else -> LinearLayout(context)
        }

        applyProps(view, props)

        if (view is ViewGroup && children != null) {
            for (i in 0 until children.length()) {
                view.addView(materialize(children.getJSONObject(i)))
            }
        }
        return view
    }

    // ======================== prop application ========================

    private fun dp(value: Number): Int = TypedValue.applyDimension(
        TypedValue.COMPLEX_UNIT_DIP, value.toFloat(), context.resources.displayMetrics,
    ).toInt()

    private fun colorOf(hex: String): Int = try {
        Color.parseColor(hex)
    } catch (_: IllegalArgumentException) {
        Color.TRANSPARENT
    }

    private fun applyProps(view: View, props: JSONObject) {
        // Layout params (must exist before other props).
        val width = parseSize(props, "width", default = ViewGroup.LayoutParams.WRAP_CONTENT)
        val height = parseSize(props, "height", default = ViewGroup.LayoutParams.WRAP_CONTENT)
        if (view.layoutParams == null) {
            view.layoutParams = ViewGroup.LayoutParams(width, height)
        } else {
            view.layoutParams.width = width
            view.layoutParams.height = height
        }

        // Container direction + gravity.
        if (view is LinearLayout) {
            view.orientation =
                if (props.optString("direction", "column") == "row") LinearLayout.HORIZONTAL
                else LinearLayout.VERTICAL
            props.optDouble("gap", -1.0).takeIf { it >= 0 }?.let { gap ->
                // Spacing via divider shim for API < 26 layouts without spacing attr.
                view.showDividers = LinearLayout.SHOW_DIVIDER_MIDDLE
                view.dividerPadding = dp(gap) / 2
            }
        }

        // Padding & margin.
        props.optDouble("padding", -1.0).takeIf { it >= 0 }?.let { p ->
            val pad = dp(p)
            view.setPadding(pad, pad, pad, pad)
        }
        props.optDouble("margin", -1.0).takeIf { it >= 0 }?.let { m ->
            val lp = view.layoutParams
            if (lp is ViewGroup.MarginLayoutParams) {
                val margin = dp(m)
                lp.setMargins(margin, margin, margin, margin)
            }
        }

        // Background, border, corner radius via GradientDrawable.
        val background = props.optString("background", "")
        val borderWidth = props.optDouble("borderWidth", -1.0)
        val borderColor = props.optString("borderColor", "")
        val cornerRadius = props.optDouble("cornerRadius", -1.0)
        if (background.isNotEmpty() || borderWidth >= 0 || cornerRadius >= 0) {
            val drawable = GradientDrawable()
            if (background.isNotEmpty()) drawable.setColor(colorOf(background))
            if (cornerRadius >= 0) drawable.cornerRadius = dp(cornerRadius).toFloat()
            if (borderWidth >= 0) {
                drawable.setStroke(
                    dp(borderWidth),
                    if (borderColor.isNotEmpty()) colorOf(borderColor) else Color.TRANSPARENT,
                )
            }
            view.background = drawable
        }

        props.optDouble("opacity", 1.0).takeIf { it < 1.0 }?.let { view.alpha = it.toFloat() }

        // Text-family props.
        if (view is TextView) {
            props.optString("text").takeIf { it.isNotEmpty() }?.let { view.text = it }
            props.optString("placeholder").takeIf { it.isNotEmpty() }?.let { view.hint = it }
            props.optDouble("fontSize", -1.0).takeIf { it >= 0 }?.let { view.textSize = it.toFloat() }
            props.optString("color").takeIf { it.isNotEmpty() }?.let { view.setTextColor(colorOf(it)) }
            if (props.optString("fontWeight") == "bold") {
                view.setTypeface(view.typeface, Typeface.BOLD)
            }
            when (props.optString("textAlign", "start")) {
                "center" -> view.gravity = Gravity.CENTER_HORIZONTAL
                "end" -> view.gravity = Gravity.END
                else -> view.gravity = Gravity.START
            }
            props.optDouble("maxLines", -1.0).takeIf { it >= 0 }?.let { view.maxLines = it.toInt() }
            if (view is EditText) {
                when (props.optString("inputType", "text")) {
                    "number" -> view.inputType = InputType.TYPE_CLASS_NUMBER
                    "email" -> view.inputType = InputType.TYPE_TEXT_VARIATION_EMAIL_ADDRESS
                    "password" -> view.inputType =
                        InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_VARIATION_PASSWORD
                    "phone" -> view.inputType = InputType.TYPE_CLASS_PHONE
                }
                if (props.optBoolean("multiline", false)) {
                    view.inputType = InputType.TYPE_CLASS_TEXT or
                        InputType.TYPE_TEXT_FLAG_MULTI_LINE
                }
            }
        }

        if (view is ImageView) {
            props.optString("src").takeIf { it.isNotEmpty() }?.let { src ->
                // App resources only:drawable/resource name resolution (offline-safe).
                val resId = context.resources.getIdentifier(src, "drawable", context.packageName)
                if (resId != 0) view.setImageResource(resId)
            }
            if (props.optString("contentMode") == "fill") {
                view.scaleType = ImageView.ScaleType.CENTER_CROP
            } else {
                view.scaleType = ImageView.ScaleType.FIT_CENTER
            }
        }

        // Accessibility identifier + event wiring.
        val testID = props.optString("testID", "")
        if (testID.isNotEmpty()) {
            view.contentDescription = testID
            view.tag = testID
            wireEvents(view, testID)
        }
    }

    private fun parseSize(props: JSONObject, key: String, default: Int): Int {
        val value = props.opt(key) ?: return default
        return when (value) {
            "match" -> ViewGroup.LayoutParams.MATCH_PARENT
            "wrap" -> ViewGroup.LayoutParams.WRAP_CONTENT
            is Number -> dp(value)
            else -> default
        }
    }

    // ======================== events ========================

    private val wired = HashMap<View, String>()

    private fun wireEvents(view: View, testID: String) {
        if (wired[view] == testID) return
        wired[view] = testID

        when (view) {
            is Button, is EditText -> Unit // handled below per type
        }
        if (view is Button) {
            view.setOnClickListener { eventSink(NativeEvent(testID, "press", null)) }
            view.setOnLongClickListener {
                eventSink(NativeEvent(testID, "longPress", null))
                true
            }
        }
        if (view is EditText) {
            var lastText: String? = null
            view.addTextChangedListener(object : android.text.TextWatcher {
                override fun beforeTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
                override fun onTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
                override fun afterTextChanged(s: android.text.Editable?) {
                    val text = s?.toString()
                    if (text != lastText) {
                        lastText = text
                        eventSink(NativeEvent(testID, "change", text))
                    }
                }
            })
            view.setOnFocusChangeListener { _, hasFocus ->
                eventSink(NativeEvent(testID, if (hasFocus) "focus" else "blur", null))
            }
            view.setOnEditorActionListener { _, _, _ ->
                eventSink(NativeEvent(testID, "submit", view.text?.toString()))
                false
            }
        }
    }
}
