/**
 * Main.kt — entry point and native browser chrome of the IMuslim Browser
 * desktop shell (Edition A).
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * Boot order (every step honest, no mock fallback):
 *   1. integrity gate: re-hash every staged resource against
 *      resources/integrity-manifest.json; on ANY mismatch show the honest
 *      failure window and do not start the engine;
 *   2. load libbirrquickjs (upstream QuickJS + JNI host); failure is another
 *      honest failure window — never a WebView substitute;
 *   3. create the Swing renderer (the BirrStack patch-protocol target) and
 *      the QuickJsHost, then evaluate: glue, birr-engine.js, imuslim-app.js;
 *   4. mount: BirrApp.mount(birrHost) — its first patch builds the real UI;
 *      a missing app bundle is shown as the honest missing-bundle screen
 *      (the CI BirrStack compiler produces imuslim-app.js; nothing here
 *      invents one);
 *   5. address bar -> BirrApp.navigate(url); UI events -> BirrApp.onEvent;
 *      window close -> engine shutdown.
 *
 * Rendering is 100% Swing (JPanel/JLabel/JTextField/JButton/JScrollPane/JList).
 * There is no JEditorPane, no HTML, no WebView of any brand anywhere.
 */
package com.imuslim.browser.desktop

import java.awt.BorderLayout
import java.awt.Color
import java.awt.Dimension
import java.awt.Font
import java.awt.event.KeyEvent
import java.awt.event.WindowAdapter
import java.awt.event.WindowEvent
import javax.swing.BorderFactory
import javax.swing.BoxLayout
import javax.swing.JButton
import javax.swing.JComponent
import javax.swing.JFrame
import javax.swing.JLabel
import javax.swing.JPanel
import javax.swing.JScrollPane
import javax.swing.JTextArea
import javax.swing.JTextField
import javax.swing.UIManager
import javax.swing.SwingUtilities
import javax.swing.WindowConstants
import kotlin.system.exitProcess

fun main() {
    try {
        UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName())
    } catch (_: Exception) {
        // Default L&F is honest and native enough; never fatal.
    }
    SwingUtilities.invokeLater { BrowserWindow().boot() }
}

private class BrowserWindow {

    private lateinit var host: QuickJsHost
    private val rendererHost: JPanel = JPanel(BorderLayout())
    private val cardPanel: JPanel = JPanel(java.awt.CardLayout())
    private val addressField: JTextField = JTextField()
    private val frame: JFrame = JFrame("IMuslim Browser")

    fun boot() {
        frame.defaultCloseOperation = WindowConstants.DO_NOTHING_ON_CLOSE
        frame.addWindowListener(object : WindowAdapter() {
            override fun windowClosing(e: WindowEvent?) {
                if (::host.isInitialized) host.requestShutdown()
                frame.dispose()
                exitProcess(0)
            }
        })

        // ---- browser chrome: address bar (real native Swing) ----
        val goButton = JButton("Go")
        goButton.mnemonic = KeyEvent.VK_ENTER
        goButton.addActionListener { navigateFromAddressBar() }
        addressField.toolTipText = "Enter an https:// address and press Enter"
        addressField.addActionListener { navigateFromAddressBar() }
        val toolbar = JPanel(BorderLayout(6, 0))
        toolbar.border = BorderFactory.createEmptyBorder(6, 8, 6, 8)
        toolbar.add(addressField, BorderLayout.CENTER)
        toolbar.add(goButton, BorderLayout.EAST)

        rendererHost.background = Color.WHITE
        cardPanel.add(rendererHost, "renderer")
        cardPanel.add(buildFailurePane("Starting..."), "failure")

        frame.layout = BorderLayout()
        frame.add(toolbar, BorderLayout.NORTH)
        frame.add(cardPanel, BorderLayout.CENTER)
        frame.size = Dimension(1120, 760)
        frame.setLocationRelativeTo(null)

        // ---- 1. integrity gate (staged engine bundle + real corpora) ----
        val integrityFailure = Integrity.verify()
        if (integrityFailure != null) {
            showFailure(
                "Integrity gate failed",
                listOf(
                    "The staged runtime assets do not match resources/integrity-manifest.json.",
                    "IMuslim Browser refuses to run on tampered or missing assets. Details:",
                    integrityFailure,
                ),
            )
            frame.isVisible = true
            return
        }

        // ---- 2. native QuickJS library ----
        try {
            NativeLibLoader.load()
        } catch (e: Throwable) {
            showFailure(
                "Native engine host unavailable",
                listOf(
                    "libbirrquickjs (upstream QuickJS + JNI host) could not be loaded.",
                    "IMuslim Browser renders with Swing and scripts with QuickJS only —",
                    "there is no WebView fallback by law (Edition A). Details:",
                    e.message ?: e.javaClass.name,
                ),
            )
            frame.isVisible = true
            return
        }

        // ---- 3. bundles (engine + app) straight from the verified resources ----
        val engineBundle = Integrity.readResource("/birr-engine.js")
        if (engineBundle == null) {
            showFailure(
                "Engine bundle missing",
                listOf("resources/birr-engine.js is not present in this build."),
            )
            frame.isVisible = true
            return
        }
        val appBundle = Integrity.readResource("/imuslim-app.js")

        val scripts = mutableListOf<Pair<String, String>>(
            QuickJsHost.GLUE,
            "birr-engine.js" to engineBundle,
        )
        if (appBundle != null) {
            scripts.add("imuslim-app.js" to appBundle)
        }

        host = QuickJsHost(
            patchSink = { json -> renderer.applyPatches(json) },
            hostEventSink = { name, payload -> onHostEvent(name, payload) },
            logSink = { message -> println("[birr] $message") },
        )
        host.start(memoryLimitMb = 256, scripts = scripts)
        if (host.bootError != null) {
            showFailure("Engine boot failed", listOf(host.bootError ?: "unknown boot error"))
            frame.isVisible = true
            return
        }

        // The renderer sink delivers patches; show the real UI card now.
        showRendererCard()
        frame.isVisible = true

        // ---- 4. mount ----
        if (appBundle != null) {
            host.enqueueMount()
        } else {
            showFailure(
                "App bundle not staged",
                listOf(
                    "resources/imuslim-app.js is absent: the IMuslim app bundle is",
                    "produced by the BirrStack compiler in CI and staged with",
                    "scripts/build-desktop-assets.sh. Nothing is invented here, by law.",
                    "The engine and the corpora are loaded and verified; the browser",
                    "surface will mount as soon as a build carries the app bundle.",
                ),
            )
        }
    }

    // ---- renderer (created lazily once the engine host exists) ----

    private val renderer: SwingRenderer by lazy {
        SwingRenderer(rendererHost) { target, type, value ->
            host.postUiEvent(target, type, value)
        }
    }

    private fun showRendererCard() {
        (cardPanel.layout as java.awt.CardLayout).show(cardPanel, "renderer")
    }

    // ---- honest failure screens ----

    private fun failurePane(title: String, lines: List<String>): JComponent {
        val pane = JPanel()
        pane.layout = BoxLayout(pane, BoxLayout.Y_AXIS)
        pane.background = Color.WHITE
        pane.border = BorderFactory.createEmptyBorder(24, 24, 24, 24)

        val title1 = JLabel(title)
        title1.font = Font(Font.DIALOG, Font.BOLD, 20)
        title1.alignmentX = JComponent.LEFT_ALIGNMENT
        pane.add(title1)
        pane.add(javax.swing.Box.createVerticalStrut(12))
        for (line in lines) {
            val label = JTextArea(line)
            label.isEditable = false
            label.isFocusable = false
            label.lineWrap = true
            label.wrapStyleWord = true
            label.isOpaque = false
            label.font = Font(Font.DIALOG, Font.PLAIN, 13)
            label.alignmentX = JComponent.LEFT_ALIGNMENT
            pane.add(label)
        }
        return pane
    }

    private fun buildFailurePane(title: String): JComponent = failurePane(title, listOf(""))

    private fun showFailure(title: String, lines: List<String>) {
        val pane = failurePane(title, lines)
        cardPanel.add(pane, "failure")
        (cardPanel.layout as java.awt.CardLayout).show(cardPanel, "failure")
        frame.title = "IMuslim Browser — $title"
        addressField.isEnabled = false
    }

    // ---- navigation + host events ----

    private fun navigateFromAddressBar() {
        if (!::host.isInitialized || !mounted) return
        var url = addressField.text.trim()
        if (url.isEmpty()) return
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            url = "https://$url"
        }
        host.enqueueNavigate(url)
    }

    @Volatile
    private var mounted = false

    private fun onHostEvent(name: String, payloadJson: String?) {
        when (name) {
            "imuslim.mounted" -> {
                mounted = true
                showRendererCard()
                frame.title = "IMuslim Browser"
                println("[birr] app mounted (BirrApp.mount(birrHost))")
            }
            "imuslim.mount-failed" -> {
                val reason = payloadJson ?: "{}"
                showFailure(
                    "App bundle failed to mount",
                    listOf(
                        "BirrApp.mount(birrHost) did not complete. Payload:",
                        reason,
                        "The app bundle is compiled by BirrStack in CI; failures are",
                        "reported honestly here and never masked with substitute UI.",
                    ),
                )
            }
            else -> println("[birr] host event: $name ${payloadJson ?: ""}")
        }
    }
}

/*
 * BismiLLAH Ar-Rahman Ar-Raheem —
 * SubhaanALLAH wa bihamdih, SubhaanALLAHil-'Azeem, AlhamduLiLLAH,
 * Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH.
 * Astaghfirullaaha wa atoobu ilayh.
 */
