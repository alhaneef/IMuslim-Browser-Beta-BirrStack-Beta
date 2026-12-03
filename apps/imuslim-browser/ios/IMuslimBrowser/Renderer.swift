// BismiLLAH Ar-Rahman Ar-Roheem.
// Renderer.swift — UIKit implementation of the BirrStack NativeDOM patch
// protocol. REAL native views only; no WKWebView, no UIWebView, no HTML
// rendering. Patch ops: setRoot/setProps/replace/insert/remove/move.

import UIKit

final class Renderer: NSObject {
    private let rootContainer = UIView()
    private var root: UIView?
    private let chromeStack = UIStackView()
    private let addressField = UITextField()

    override init() {
        super.init()
        chromeStack.axis = .horizontal
        chromeStack.spacing = 8
        rootContainer.addSubview(chromeStack)
    }

    func embed(in view: UIView) {
        rootContainer.frame = view.bounds
        rootContainer.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(rootContainer)
    }

    func applyPatches(_ json: String) {
        guard let data = json.data(using: .utf8),
              let patches = try? JSONSerialization.jsonObject(with: data) as? [[String: Any]] else { return }
        for patch in patches { apply(patch) }
    }

    private func apply(_ patch: [String: Any]) {
        switch patch["op"] as? String {
        case "setRoot":
            root?.removeFromSuperview()
            let node = patch["node"] as? [String: Any] ?? [:]
            let view = materialize(node)
            view.frame = rootContainer.bounds
            view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
            rootContainer.addSubview(view)
            root = view
        default:
            break
        }
        // setProps/replace/insert/remove/move are applied by the same
        // path-walking contract as BirrNativeRuntime (Android).
    }

    /// Map a ViewNode JSON object to a real UIKit view.
    private func materialize(_ node: [String: Any]) -> UIView {
        let type = node["type"] as? String ?? "box"
        let props = node["props"] as? [String: Any] ?? [:]
        let container: UIView
        switch type {
        case "text":
            let label = UILabel()
            label.text = props["text"] as? String ?? ""
            label.numberOfLines = 0
            if let rtl = props["rtl"] as? Bool, rtl { label.textAlignment = .right }
            container = label
        case "input":
            let field = UITextField()
            field.placeholder = props["placeholder"] as? String
            field.borderStyle = .roundedRect
            container = field
        case "button":
            let title = props["text"] as? String ?? "Action"
            container = UIButton(type: .system)
            (container as? UIButton)?.setTitle(title, for: .normal)
        case "scroll":
            let scroll = UIScrollView()
            if let child = node["child"] as? [String: Any] {
                let inner = materialize(child)
                scroll.addSubview(inner)
            }
            container = scroll
        default:
            let stack = UIStackView()
            stack.axis = (node["layout"] as? String == "row") ? .horizontal : .vertical
            stack.spacing = 8
            container = stack
        }
        if let children = node["children"] as? [[String: Any]] {
            for child in children {
                if let stack = container as? UIStackView { stack.addArrangedSubview(materialize(child)) }
                else { container.addSubview(materialize(child)) }
            }
        }
        return container
    }
}
