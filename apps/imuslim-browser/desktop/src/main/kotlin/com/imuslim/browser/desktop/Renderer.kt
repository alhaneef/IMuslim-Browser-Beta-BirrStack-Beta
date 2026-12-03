/**
 * Renderer.kt — Swing patch-protocol renderer for the IMuslim Browser desktop
 * shell (Edition A).
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * This is the desktop implementation of the BirrStack NativeDOM patch
 * protocol — the SAME contract the Android BirrNativeRuntime (android.view
 * widgets) and the iOS Renderer.swift (UIKit views) implement, and the same
 * the BirrStack executable spec (packages/birrstack-native/src/renderer)
 * conformance-tests. It receives JSON patches:
 *
 *   { op: "setRoot",  node: ViewNode }
 *   { op: "setProps", path: number[], props: object }
 *   { op: "replace",  path: number[], node: ViewNode }
 *   { op: "insert",   path: number[], node: ViewNode }
 *   { op: "remove",   path: number[] }
 *   { op: "move",     path: number[], from: number, to: number }
 *
 * (path addresses CHILDREN; move's path addresses the PARENT container) and
 * materializes REAL Swing components:
 *
 *   view   -> JPanel (GridBagLayout column/row container) / RoundedPanel
 *   text   -> JLabel (single line) / JTextArea (wrapped, plain text only)
 *   input  -> JTextField / JPasswordField / JTextArea (multiline)
 *   button -> JButton
 *   scroll -> JScrollPane
 *   list   -> JList (text children) / column JPanel fallback
 *   image  -> JLabel + ImageIcon (data: URI or fetched via ImageIO)
 *
 * NO JEditorPane, NO HTMLEditorKit, NO HTML rendering of any kind, and no
 * WebView of any brand anywhere — Edition A Law 2. All patch application
 * happens on the EDT (the engine host hops through SwingUtilities.invokeLater
 * before calling applyPatches).
 */
package com.imuslim.browser.desktop

import java.awt.AlphaComposite
import java.awt.BasicStroke
import java.awt.BorderLayout
import java.awt.Color
import java.awt.Dimension
import java.awt.Font
import java.awt.Graphics
import java.awt.Graphics2D
import java.awt.GridBagConstraints
import java.awt.GridBagLayout
import java.awt.Insets
import java.awt.RenderingHints
import java.awt.event.ActionEvent
import java.awt.event.FocusEvent
import java.awt.event.FocusListener
import java.awt.event.MouseAdapter
import java.awt.event.MouseEvent
import java.awt.geom.RoundRectangle2D
import java.net.URI
import java.util.concurrent.ConcurrentHashMap
import javax.imageio.ImageIO
import javax.swing.BorderFactory
import javax.swing.ImageIcon
import javax.swing.JButton
import javax.swing.JComponent
import javax.swing.JLabel
import javax.swing.JList
import javax.swing.JPanel
import javax.swing.JPasswordField
import javax.swing.JScrollPane
import javax.swing.JTextArea
import javax.swing.JTextField
import javax.swing.DefaultListModel
import javax.swing.DefaultListCellRenderer
import javax.swing.SwingWorker
import javax.swing.Timer
import javax.swing.border.Border
import javax.swing.border.CompoundBorder
import javax.swing.border.EmptyBorder
import javax.swing.event.DocumentEvent
import javax.swing.event.DocumentListener
import javax.swing.text.AbstractDocument
import javax.swing.text.AttributeSet
import javax.swing.text.DocumentFilter
import javax.swing.text.JTextComponent

class SwingRenderer(
    private val rootContainer: JComponent,
    private val eventSink: (target: String, type: String, value: String?) -> Unit,
) {

    /** Parallel protocol tree: every node keeps its props JSON + real component. */
    class VNode(
        val type: String,
        var props: Map<String, Any?>,
        var component: JComponent,
        val children: MutableList<VNode> = mutableListOf(),
    )

    private var root: VNode? = null

    // ======================== patch application ========================

    /** Applies a JSON array of patches, in order. MUST be called on the EDT. */
    fun applyPatches(json: String) {
        val patches = try {
            Json.parseArray(json)
        } catch (e: Exception) {
            eventSink("", "invalid-patch", "renderer received malformed patch JSON: ${e.message}")
            return
        }
        for (patchRaw in patches) {
            val patch = Json.obj(patchRaw) ?: continue
            try {
                applyPatch(patch)
            } catch (e: Exception) {
                eventSink("", "patch-error", "patch failed: ${e.message}")
            }
        }
        rootContainer.revalidate()
        rootContainer.repaint()
    }

    private fun applyPatch(patch: Map<String, Any?>) {
        when (Json.str(patch["op"])) {
            "setRoot" -> setRoot(nodeJson(patch["node"]))
            "setProps" -> {
                val node = nodeAt(path(patch))
                val incoming = Json.obj(patch["props"]) ?: emptyMap()
                node.props = mergeProps(node.props, incoming)
                applyProps(node)
                relayoutParentOf(node)
            }
            "replace" -> {
                val p = path(patch)
                val parent = parentAt(p)
                val index = p.last()
                if (index < 0 || index > parent.children.size) throw IllegalArgumentException("replace index $index out of bounds")
                val node = buildNode(nodeJson(patch["node"]))
                if (index == parent.children.size) {
                    parent.children.add(node)
                } else {
                    val old = parent.children[index]
                    detachNode(old)
                    parent.children[index] = node
                }
                relayout(parent)
            }
            "insert" -> {
                val p = path(patch)
                val parent = parentAt(p)
                val index = p.last()
                if (index < 0 || index > parent.children.size) throw IllegalArgumentException("insert index $index out of bounds")
                val node = buildNode(nodeJson(patch["node"]))
                parent.children.add(index, node)
                relayout(parent)
            }
            "remove" -> {
                val p = path(patch)
                val parent = parentAt(p)
                val index = p.last()
                if (index < 0 || index >= parent.children.size) throw IllegalArgumentException("remove index $index out of bounds")
                detachNode(parent.children.removeAt(index))
                relayout(parent)
            }
            "move" -> {
                val parent = nodeAt(path(patch))
                val from = Json.int(patch["from"], -1)
                val to = Json.int(patch["to"], -1)
                if (from < 0 || from >= parent.children.size || to < 0 || to > parent.children.size) {
                    throw IllegalArgumentException("move $from->$to out of bounds")
                }
                val moved = parent.children.removeAt(from)
                parent.children.add(to, moved)
                relayout(parent)
            }
            else -> throw IllegalArgumentException("unknown patch op ${Json.str(patch["op"])}")
        }
    }

    private fun setRoot(nodeJson: Map<String, Any?>) {
        root?.let { detachNode(it) }
        rootContainer.removeAll()
        val node = buildNode(nodeJson)
        root = node
        rootContainer.add(node.component, BorderLayout.CENTER)
        relayout(node)
    }

    private fun nodeJson(raw: Any?): Map<String, Any?> =
        Json.obj(raw) ?: throw IllegalArgumentException("patch node is not an object")

    private fun path(patch: Map<String, Any?>): List<Int> {
        val raw = Json.arr(patch["path"]) ?: throw IllegalArgumentException("patch op requires a path array")
        return raw.map { Json.int(it, -1) }
    }

    /** apply.ts semantics: empty path = root. Throws when the path is invalid. */
    private fun nodeAt(p: List<Int>): VNode {
        val node = root ?: throw IllegalArgumentException("no root before setRoot")
        var current = node
        for (index in p) {
            if (index < 0 || index >= current.children.size) {
                throw IllegalArgumentException("invalid path $p — no child at index $index")
            }
            current = current.children[index]
        }
        return current
    }

    /** apply.ts semantics: parentOf requires path length >= 1. */
    private fun parentAt(p: List<Int>): VNode {
        if (p.isEmpty()) throw IllegalArgumentException("cannot take parent of root (empty path)")
        return nodeAt(p.dropLast(1))
    }

    private fun relayoutParentOf(node: VNode) {
        if (node === root) return
        val parent = findParent(root, node)
        if (parent != null) relayout(parent)
    }

    private fun findParent(current: VNode?, target: VNode): VNode? {
        if (current == null) return null
        if (current.children.contains(target)) return current
        for (child in current.children) {
            findParent(child, target)?.let { return it }
        }
        return null
    }

    private fun detachNode(node: VNode) {
        node.component.parent?.remove(node.component)
        for (child in node.children) detachNode(child)
        node.children.clear()
    }

    // ======================== node building ========================

    private fun buildNode(json: Map<String, Any?>): VNode {
        val type = Json.str(json["type"]) ?: throw IllegalArgumentException("ViewNode requires a type")
        val props = Json.obj(json["props"]) ?: emptyMap()
        val component: JComponent = when (type) {
            "view" ->
                if ((Json.num(props["cornerRadius"], -1.0) ?: -1.0) >= 0) RoundedPanel() else JPanel(GridBagLayout())
            "text" -> createText(props)
            "input" -> createInput(props)
            "button" -> JButton()
            "scroll" -> JScrollPane()
            "list" -> JList(DefaultListModel<String>())
            "image" -> JLabel().apply {
                verticalAlignment = JLabel.CENTER
                horizontalAlignment = JLabel.CENTER
            }
            else -> throw IllegalArgumentException("unknown ViewNode type '$type'")
        }
        val node = VNode(type, props, component)
        applyProps(node)
        val childJson = Json.arr(json["children"]) ?: emptyList()
        for (child in childJson) {
            node.children.add(buildNode(nodeJson(child)))
        }
        return node
    }

    private fun createText(props: Map<String, Any?>): JComponent {
        val maxLines = Json.int(props["maxLines"], -1)
        val multiline = Json.bool(props["multiline"], false) == true
        return if (multiline || maxLines > 1) {
            JTextArea().apply {
                isEditable = false
                isFocusable = false
                lineWrap = true
                wrapStyleWord = true
                isOpaque = false
                border = null
                font = javax.swing.UIManager.getFont("Label.font") ?: Font(Font.DIALOG, Font.PLAIN, 12)
            }
        } else {
            JLabel()
        }
    }

    private fun createInput(props: Map<String, Any?>): JComponent {
        val inputType = Json.str(props["inputType"], "text") ?: "text"
        val multiline = Json.bool(props["multiline"], false) == true
        return when {
            multiline -> JTextArea().apply {
                lineWrap = true
                wrapStyleWord = true
            }
            inputType == "password" -> PlaceholderPasswordField()
            else -> PlaceholderTextField().apply {
                if (inputType == "number") {
                    (document as? AbstractDocument)?.documentFilter = NumericDocumentFilter()
                }
            }
        }
    }

    // ======================== prop application ========================

    /**
     * Re-applies the FULL prop set of a node to its component (idempotent,
     * exactly like the Android runtime). Layout-affecting container props are
     * consumed by relayout(parent); here we handle the component's own state.
     */
    private fun applyProps(node: VNode) {
        val props = node.props
        val c = node.component
        val testID = Json.str(props["testID"], "") ?: ""

        when (node.type) {
            "view" -> {
                val background = Json.str(props["background"], "") ?: ""
                if (background.isNotEmpty()) {
                    c.isOpaque = c !is RoundedPanel
                    c.background = colorOf(background)
                } else if (c !is RoundedPanel) {
                    c.isOpaque = false
                }
                val borderWidth = Json.num(props["borderWidth"], -1.0) ?: -1.0
                val padding = Json.num(props["padding"], -1.0) ?: -1.0
                val inner: Border? = if (padding >= 0) {
                    val pad = padding.toInt()
                    EmptyBorder(pad, pad, pad, pad)
                } else {
                    null
                }
                val outer: Border? = if (borderWidth >= 0) {
                    BorderFactory.createLineBorder(
                        colorOf(Json.str(props["borderColor"], "#000000") ?: "#000000"),
                        borderWidth.toInt(),
                    )
                } else {
                    null
                }
                c.border = when {
                    inner != null && outer != null -> CompoundBorder(outer, inner)
                    inner != null -> inner
                    outer != null -> outer
                    else -> null
                }
                val opacity = Json.num(props["opacity"], 1.0) ?: 1.0
                (c as? RoundedPanel)?.let { rp ->
                    rp.cornerRadius = (Json.num(props["cornerRadius"], 0.0) ?: 0.0).toFloat()
                    rp.borderColor = colorOf(Json.str(props["borderColor"], "#00000000") ?: "#00000000")
                    rp.borderWidth = (Json.num(props["borderWidth"], 0.0) ?: 0.0).toFloat()
                }
                setAlpha(c, opacity.toFloat())
            }
            "text" -> applyTextProps(node)
            "input" -> applyInputProps(node)
            "button" -> {
                val b = c as JButton
                Json.str(props["text"], "")?.let { b.text = it }
                val background = Json.str(props["background"], "") ?: ""
                if (background.isNotEmpty()) {
                    b.background = colorOf(background)
                    b.isOpaque = true
                    b.isContentAreaFilled = true
                }
                b.font = fontFor(b.font, Json.str(props["fontWeight"], "normal") ?: "normal", Json.num(props["fontSize"], -1.0) ?: -1.0)
                Json.str(props["color"], "")?.let { b.foreground = colorOf(it) }
            }
            "scroll" -> {
                val s = c as JScrollPane
                s.border = null
                s.viewportBorder = null
                s.verticalScrollBarPolicy = JScrollPane.VERTICAL_SCROLLBAR_AS_NEEDED
                s.horizontalScrollBarPolicy = JScrollPane.HORIZONTAL_SCROLLBAR_AS_NEEDED
                val background = Json.str(props["background"], "") ?: ""
                if (background.isNotEmpty()) {
                    s.viewport.isOpaque = true
                    s.viewport.background = colorOf(background)
                }
            }
            "list" -> applyListStyleProps(node)
            "image" -> applyImageProps(node)
        }

        // Sizing hints consumed by the parent layout (numeric sizes only).
        val width = props["width"]
        val height = props["height"]
        if (width is Double) {
            c.preferredSize = Dimension(width.toInt(), c.preferredSize.height)
        }
        if (height is Double) {
            c.preferredSize = Dimension(c.preferredSize.width, height.toInt())
        }

        // Accessibility identifier + event wiring (mirrors the Android runtime).
        if (testID.isNotEmpty()) {
            c.accessibleContext.accessibleName = testID
            if (c.getClientProperty("birr.testID") != testID) {
                c.putClientProperty("birr.testID", testID)
                wireEvents(node, testID)
            }
        }
    }

    private fun applyTextProps(node: VNode) {
        val props = node.props
        val text = Json.str(props["text"], "") ?: ""
        val fontSize = Json.num(props["fontSize"], -1.0) ?: -1.0
        val bold = Json.str(props["fontWeight"], "normal") == "bold"
        val color = Json.str(props["color"], "") ?: ""
        val align = Json.str(props["textAlign"], "start") ?: "start"
        when (val c = node.component) {
            is JLabel -> {
                c.text = text
                c.font = fontFor(c.font, if (bold) "bold" else "normal", fontSize)
                if (color.isNotEmpty()) c.foreground = colorOf(color)
                c.horizontalAlignment = when (align) {
                    "center" -> JLabel.CENTER
                    "end" -> JLabel.RIGHT
                    else -> JLabel.LEFT
                }
                c.verticalAlignment = JLabel.TOP
            }
            is JTextArea -> {
                c.text = text
                c.font = fontFor(c.font, if (bold) "bold" else "normal", fontSize)
                if (color.isNotEmpty()) c.foreground = colorOf(color)
                val maxLines = Json.int(props["maxLines"], -1)
                if (maxLines > 1) c.rows = maxLines
            }
        }
    }

    private fun applyInputProps(node: VNode) {
        val props = node.props
        val fontSize = Json.num(props["fontSize"], -1.0) ?: -1.0
        val color = Json.str(props["color"], "") ?: ""
        val placeholder = Json.str(props["placeholder"], "") ?: ""
        when (val c = node.component) {
            is JTextArea -> {
                c.font = fontFor(c.font, "normal", fontSize)
                if (color.isNotEmpty()) c.foreground = colorOf(color)
            }
            is JTextField -> {
                c.font = fontFor(c.font, "normal", fontSize)
                if (color.isNotEmpty()) c.foreground = colorOf(color)
                c.putClientProperty("birr.placeholder", placeholder)
                c.repaint()
            }
        }
    }

    private fun applyListStyleProps(node: VNode) {
        val props = node.props
        val color = Json.str(props["color"], "") ?: ""
        val fontSize = Json.num(props["fontSize"], -1.0) ?: -1.0
        val list = node.component as? JList<*> ?: return
        if (color.isNotEmpty()) list.foreground = colorOf(color)
        list.font = fontFor(list.font, "normal", fontSize)
        list.cellRenderer = object : DefaultListCellRenderer() {
            override fun getListCellRendererComponent(
                list: JList<*>, value: Any?, index: Int, selected: Boolean, focused: Boolean,
            ): java.awt.Component {
                val comp = super.getListCellRendererComponent(list, value, index, selected, focused)
                (comp as? JLabel)?.let { label ->
                    label.text = value?.toString() ?: ""
                    if (!selected && color.isNotEmpty()) label.foreground = colorOf(color)
                    if (fontSize > 0) label.font = fontFor(label.font, "normal", fontSize)
                    label.border = EmptyBorder(6, 8, 6, 8)
                    label.verticalAlignment = JLabel.TOP
                }
                return comp
            }
        }
    }

    private fun applyImageProps(node: VNode) {
        val props = node.props
        val label = node.component as JLabel
        val src = Json.str(props["src"], "") ?: ""
        val fill = Json.str(props["contentMode"], "fit") == "fill"
        if (src.isEmpty()) {
            label.icon = null
            return
        }
        val cached = imageCache[src]
        if (cached != null) {
            label.icon = scaledIcon(cached, fill, props)
            return
        }
        label.icon = null
        object : SwingWorker<ImageIcon?, Void>() {
            override fun doInBackground(): ImageIcon? = fetchImage(src)
            override fun done() {
                val icon = try {
                    get()
                } catch (e: Exception) {
                    null
                }
                if (icon != null) {
                    imageCache[src] = icon
                    if (Json.str(node.props["src"], "") == src) {
                        label.icon = scaledIcon(icon, fill, node.props)
                        label.revalidate()
                        label.repaint()
                    }
                }
            }
        }.execute()
    }

    private fun fetchImage(src: String): ImageIcon? {
        return try {
            if (src.startsWith("data:")) {
                val comma = src.indexOf(',')
                if (comma < 0) return null
                val bytes = java.util.Base64.getDecoder().decode(src.substring(comma + 1))
                ImageIcon(ImageIO.read(java.io.ByteArrayInputStream(bytes)))
            } else if (src.startsWith("http://") || src.startsWith("https://")) {
                ImageIcon(ImageIO.read(URI.create(src).toURL()))
            } else {
                null
            }
        } catch (e: Exception) {
            null
        }
    }

    private fun scaledIcon(icon: ImageIcon, fill: Boolean, props: Map<String, Any?>): ImageIcon {
        val w = (props["width"] as? Double)?.toInt() ?: icon.iconWidth
        val h = (props["height"] as? Double)?.toInt() ?: icon.iconHeight
        if (w == icon.iconWidth && h == icon.iconHeight) return icon
        val img = icon.image
        val scaled = if (fill) {
            img.getScaledInstance(w, h, java.awt.Image.SCALE_SMOOTH)
        } else {
            val scale = minOf(w.toDouble() / icon.iconWidth, h.toDouble() / icon.iconHeight)
            img.getScaledInstance(
                (icon.iconWidth * scale).toInt().coerceAtLeast(1),
                (icon.iconHeight * scale).toInt().coerceAtLeast(1),
                java.awt.Image.SCALE_SMOOTH,
            )
        }
        return ImageIcon(scaled)
    }

    // ======================== layout ========================

    /**
     * Rebuilds the layout of a container from its children's props. Called
     * after every structural patch and on prop changes — simple,
     * deterministic, and correct for the protocol's column/row + weight +
     * match/wrap model.
     */
    private fun relayout(parent: VNode) {
        if (parent.type == "list") {
            refreshList(parent)
            return
        }
        if (parent.type == "scroll") {
            val scroll = parent.component as JScrollPane
            val first = parent.children.firstOrNull()
            if (first != null && scroll.viewport.view !== first.component) {
                scroll.setViewportView(first.component)
            }
            if (first != null) relayout(first)
            return
        }
        val container = parent.component as? JPanel ?: return
        container.removeAll()
        val direction = Json.str(parent.props["direction"], "column") ?: "column"
        val isRow = direction == "row"
        var index = 0
        for (child in parent.children) {
            val cons = if (isRow) rowConstraints(child, parent, index, parent.children.size)
            else columnConstraints(child, parent, index, parent.children.size)
            container.add(child.component, cons)
            relayout(child)
            index++
        }
        container.revalidate()
        container.repaint()
    }

    /** Lists with text children render in a REAL JList; anything else falls back to a column panel. */
    private fun refreshList(node: VNode) {
        val children = node.children
        val allText = children.all { it.type == "text" }
        if (allText) {
            if (node.component !is JList<*>) {
                replaceComponent(node, JList(DefaultListModel<String>()))
                applyListStyleProps(node)
            }
            val list = node.component as JList<String>
            val model = list.model as DefaultListModel<String>
            model.clear()
            val keys = ArrayList<String>()
            for (child in children) {
                val text = Json.str(child.props["text"], "") ?: ""
                model.addElement(text)
                keys.add(Json.str(child.props["key"], "") ?: Json.str(child.props["testID"], "") ?: text)
            }
            list.putClientProperty("birr.keys", keys)
            list.revalidate()
            list.repaint()
        } else {
            if (node.component !is JPanel) {
                replaceComponent(node, JPanel(GridBagLayout()))
            }
            val container = node.component as JPanel
            container.removeAll()
            var index = 0
            for (child in children) {
                container.add(child.component, columnConstraints(child, node, index, children.size))
                relayout(child)
                index++
            }
            container.revalidate()
            container.repaint()
        }
    }

    private fun columnConstraints(child: VNode, parent: VNode, index: Int, count: Int): GridBagConstraints {
        val cons = GridBagConstraints()
        val gap = ((Json.num(parent.props["gap"], 0.0) ?: 0.0) / 2.0).toInt()
        val margin = (Json.num(child.props["margin"], -1.0) ?: -1.0).toInt().coerceAtLeast(0)
        val pad = if (Json.num(child.props["margin"], -1.0) != null && Json.num(child.props["margin"], -1.0)!! >= 0) margin else 0
        cons.gridx = 0
        cons.gridy = index
        applyWeight(child, cons, row = true)
        cons.insets = Insets(
            pad + if (index == 0) 0 else gap,
            pad + gap,
            pad + if (index == count - 1) 0 else gap,
            pad + gap,
        )
        applyGravity(cons, Json.str(parent.props["gravity"], "start") ?: "start", vertical = false)
        return cons
    }

    private fun rowConstraints(child: VNode, parent: VNode, index: Int, count: Int): GridBagConstraints {
        val cons = GridBagConstraints()
        val gap = ((Json.num(parent.props["gap"], 0.0) ?: 0.0) / 2.0).toInt()
        val marginRaw = Json.num(child.props["margin"], -1.0) ?: -1.0
        val pad = if (marginRaw >= 0) marginRaw.toInt() else 0
        cons.gridx = index
        cons.gridy = 0
        applyWeight(child, cons, row = false)
        cons.insets = Insets(
            pad + gap,
            pad + if (index == 0) 0 else gap,
            pad + gap,
            pad + if (index == count - 1) 0 else gap,
        )
        applyGravity(cons, Json.str(parent.props["gravity"], "start") ?: "start", vertical = true)
        return cons
    }

    private fun applyWeight(child: VNode, cons: GridBagConstraints, row: Boolean) {
        val weightProp = Json.num(child.props["weight"], 0.0) ?: 0.0
        val width = child.props["width"]
        val height = child.props["height"]
        val weightX = if (weightProp > 0 && !row) weightProp else 0.0
        val weightY = if (weightProp > 0 && row) weightProp else 0.0
        val matchX = width == "match"
        val matchY = height == "match"
        cons.weightx = if (matchX) maxOf(weightX, 1.0) else weightX
        cons.weighty = if (matchY) maxOf(weightY, 1.0) else weightY
        cons.fill = when {
            cons.weightx > 0 && cons.weighty > 0 -> GridBagConstraints.BOTH
            cons.weightx > 0 -> GridBagConstraints.HORIZONTAL
            cons.weighty > 0 -> GridBagConstraints.VERTICAL
            else -> GridBagConstraints.NONE
        }
    }

    private fun applyGravity(cons: GridBagConstraints, gravity: String, vertical: Boolean) {
        cons.anchor = when {
            vertical && gravity == "start" -> GridBagConstraints.NORTH
            vertical && gravity == "center" -> GridBagConstraints.CENTER
            vertical && gravity == "end" -> GridBagConstraints.SOUTH
            !vertical && gravity == "start" -> GridBagConstraints.WEST
            !vertical && gravity == "center" -> GridBagConstraints.CENTER
            else -> GridBagConstraints.EAST
        }
    }

    // ======================== events ========================

    private fun wireEvents(node: VNode, testID: String) {
        val c = node.component
        when (node.type) {
            "button" -> {
                var longPressed = false
                val timer = Timer(500) { _: ActionEvent ->
                    longPressed = true
                    eventSink(testID, "longPress", null)
                }
                timer.isRepeats = false
                c.addMouseListener(object : MouseAdapter() {
                    override fun mousePressed(e: MouseEvent) {
                        longPressed = false
                        timer.start()
                    }

                    override fun mouseReleased(e: MouseEvent) {
                        timer.stop()
                        if (!longPressed) eventSink(testID, "press", null)
                    }
                })
            }
            "input" -> {
                val tc = c as JTextComponent
                var lastText: String? = tc.text
                tc.document.addDocumentListener(object : DocumentListener {
                    override fun insertUpdate(e: DocumentEvent) = emitChange()
                    override fun removeUpdate(e: DocumentEvent) = emitChange()
                    override fun changedUpdate(e: DocumentEvent) = emitChange()
                    private fun emitChange() {
                        val text = tc.text
                        if (text != lastText) {
                            lastText = text
                            eventSink(testID, "change", text)
                        }
                    }
                })
                tc.addFocusListener(object : FocusListener {
                    override fun focusGained(e: FocusEvent) = eventSink(testID, "focus", null)
                    override fun focusLost(e: FocusEvent) = eventSink(testID, "blur", null)
                })
                if (tc is JTextField) {
                    tc.addActionListener { eventSink(testID, "submit", tc.text) }
                }
            }
            "list" -> {
                val list = c as? JList<*> ?: return
                list.addMouseListener(object : MouseAdapter() {
                    override fun mouseClicked(e: MouseEvent) {
                        val index = list.locationToIndex(e.point)
                        if (index < 0) return
                        val keys = list.getClientProperty("birr.keys") as? List<*> ?: return
                        if (index < keys.size) {
                            eventSink(testID, "press", keys[index]?.toString())
                        }
                    }
                })
            }
        }
    }

    // ======================== helpers ========================

    /** Swaps a node's live component in place (used by the list fallback). */
    private fun replaceComponent(node: VNode, replacement: JComponent) {
        if (node.component === replacement) return
        val old = node.component
        val swingParent = old.parent
        val gbc = (swingParent?.layout as? GridBagLayout)?.getConstraints(old)
        if (swingParent != null) {
            swingParent.remove(old)
            if (gbc != null && swingParent.layout is GridBagLayout) {
                swingParent.add(replacement, gbc)
            } else {
                swingParent.add(replacement)
            }
            swingParent.revalidate()
            swingParent.repaint()
        } else if (old.parent === rootContainer) {
            rootContainer.remove(old)
            rootContainer.add(replacement, BorderLayout.CENTER)
            rootContainer.revalidate()
            rootContainer.repaint()
        }
        node.component = replacement
        val testID = Json.str(node.props["testID"], "") ?: ""
        if (testID.isNotEmpty()) {
            replacement.putClientProperty("birr.testID", testID)
            replacement.accessibleContext.accessibleName = testID
            wireEvents(node, testID)
        }
    }

    private fun mergeProps(current: Map<String, Any?>, incoming: Map<String, Any?>): Map<String, Any?> {
        val merged = LinkedHashMap(current)
        for ((k, v) in incoming) {
            if (v == null) merged.remove(k) // explicit null clears a prop
            else merged[k] = v
        }
        return merged
    }

    private fun fontFor(base: Font, weight: String, fontSize: Double): Font {
        val style = if (weight == "bold") Font.BOLD else Font.PLAIN
        val size = if (fontSize > 0) fontSize.toInt() else base.size
        return Font(base.family, style, size)
    }

    private fun setAlpha(c: JComponent, alpha: Float) {
        if (alpha < 1.0f) {
            c.putClientProperty("birr.alpha", alpha)
        } else {
            c.putClientProperty("birr.alpha", null)
        }
        c.repaint()
    }

    companion object {
        /** #RGB / #RRGGBB / #AARRGGBB — malformed input yields transparent. */
        fun colorOf(hex: String): Color {
            return try {
                val s = hex.removePrefix("#")
                when (s.length) {
                    3 -> Color(
                        Integer.parseInt(s.substring(0, 1), 16) * 17,
                        Integer.parseInt(s.substring(1, 2), 16) * 17,
                        Integer.parseInt(s.substring(2, 3), 16) * 17,
                    )
                    6 -> Color(
                        Integer.parseInt(s.substring(0, 2), 16),
                        Integer.parseInt(s.substring(2, 4), 16),
                        Integer.parseInt(s.substring(4, 6), 16),
                    )
                    8 -> Color(
                        Integer.parseInt(s.substring(2, 4), 16),
                        Integer.parseInt(s.substring(4, 6), 16),
                        Integer.parseInt(s.substring(6, 8), 16),
                        Integer.parseInt(s.substring(0, 2), 16),
                    )
                    else -> Color(0, 0, 0, 0)
                }
            } catch (e: Exception) {
                Color(0, 0, 0, 0)
            }
        }

        private val imageCache = ConcurrentHashMap<String, ImageIcon>()
    }
}

/** JPanel painting a rounded background/border without any HTML trickery. */
class RoundedPanel : JPanel(GridBagLayout()) {
    var cornerRadius: Float = 0f
    var borderColor: Color = Color(0, 0, 0, 0)
    var borderWidth: Float = 0f

    init {
        isOpaque = false
    }

    override fun paintComponent(g: Graphics) {
        val g2 = g as Graphics2D
        g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON)
        val arc = cornerRadius.coerceAtLeast(0f)
        val shape = RoundRectangle2D.Float(
            0f, 0f, width.toFloat() - 1f, height.toFloat() - 1f, arc * 2f, arc * 2f,
        )
        if (background.alpha != 0) {
            g2.color = background
            g2.fill(shape)
        }
        if (borderWidth > 0f && borderColor.alpha != 0) {
            g2.color = borderColor
            g2.stroke = BasicStroke(borderWidth)
            g2.draw(shape)
        }
    }

    override fun paintChildren(g: Graphics) {
        val g2 = g as Graphics2D
        val alpha = getClientProperty("birr.alpha") as? Float
        if (alpha != null && alpha < 1.0f) {
            g2.composite = AlphaComposite.SrcOver.derive(alpha)
        }
        super.paintChildren(g2)
    }
}

/** JTextField with a real painted placeholder (no HTML, no tricks). */
open class PlaceholderTextField : JTextField() {
    override fun paintComponent(g: Graphics) {
        super.paintComponent(g)
        paintPlaceholder(g)
    }

    protected fun paintPlaceholder(g: Graphics) {
        val placeholder = getClientProperty("birr.placeholder") as? String
        if (!placeholder.isNullOrEmpty() && text.isEmpty()) {
            val g2 = g as Graphics2D
            g2.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON)
            val color = foreground
            g2.color = Color(color.red, color.green, color.blue, 128)
            val insets = insets
            val fm = getFontMetrics(font)
            g2.drawString(placeholder, insets.left + 4, insets.top + fm.ascent + 2)
        }
    }
}

class PlaceholderPasswordField : JPasswordField() {
    override fun paintComponent(g: Graphics) {
        super.paintComponent(g)
        paintPlaceholder(g)
    }

    /** Same honest painted placeholder as PlaceholderTextField (no HTML). */
    private fun paintPlaceholder(g: Graphics) {
        val placeholder = getClientProperty("birr.placeholder") as? String
        if (!placeholder.isNullOrEmpty() && document.length == 0) {
            val g2 = g as Graphics2D
            g2.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON)
            val color = foreground
            g2.color = Color(color.red, color.green, color.blue, 128)
            val insets = insets
            val fm = getFontMetrics(font)
            g2.drawString(placeholder, insets.left + 4, insets.top + fm.ascent + 2)
        }
    }
}

/** Real numeric input filter (digits, sign, decimal point) — no HTML. */
class NumericDocumentFilter : DocumentFilter() {
    private val allowed = "0123456789.-".toSet()

    override fun insertString(fb: FilterBypass, offset: Int, string: String, attr: AttributeSet?) {
        if (string.all { it in allowed }) super.insertString(fb, offset, string, attr)
    }

    override fun replace(fb: FilterBypass, offset: Int, length: Int, text: String, attrs: AttributeSet?) {
        if (text.all { it in allowed }) super.replace(fb, offset, length, text, attrs)
    }
}
