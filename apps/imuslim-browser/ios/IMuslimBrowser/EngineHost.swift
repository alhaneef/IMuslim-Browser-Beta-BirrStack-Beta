// BismiLLAH Ar-Rahman Ar-Roheem.
// EngineHost.swift — BirrBrowserEngine hosted in JavaScriptCore (a real JS
// VM — NOT a WebView) with native URLSession network (platform audited TLS).

import Foundation
import JavaScriptCore

final class EngineHost: NSObject {
    private let renderer: Renderer
    private let context: JSContext

    init(renderer: Renderer) throws {
        self.renderer = renderer
        self.context = JSContext()!
        super.init()
        installHostBindings()
        try loadEngine()
    }

    private func installHostBindings() {
        let host = self
        context.globalObject.setValue(host, forProperty: "birrNativeIos")
        context.evaluateScript("""
        var birrHost = {
          httpFetch: function(url, optionsJson) {
            return new Promise(function(resolve, reject) {
              birrNativeIos.httpFetch(url, optionsJson || '{}', function(status, headersJson, bodyText, err) {
                if (err) { reject(new Error(err)); } else { resolve({ status: status, headers: JSON.parse(headersJson || '{}'), body: bodyText }); }
              });
            });
          },
          now: function() { return birrNativeIos.now(); },
          log: function(s) { birrNativeIos.log(String(s)); },
          storageGet: function(k) { return birrNativeIos.storageGet(String(k)); },
          storageSet: function(k, v) { birrNativeIos.storageSet(String(k), String(v)); },
          storageDelete: function(k) { birrNativeIos.storageDelete(String(k)); },
          storageKeys: function(p) { return JSON.parse(birrNativeIos.storageKeys(String(p || ''))); },
          patch: function(json) { birrNativeIos.patch(String(json)); }
        };
        """)
    }

    private func loadEngine() throws {
        guard let engine = bundleText("birr-engine.js") else {
            throw NSError(domain: "EngineHost", code: 1,
                userInfo: [NSLocalizedDescriptionKey: "birr-engine.js missing from Resources — integrity failure, no substitute will be invented"])
        }
        context.evaluateScript(engine)
        let app = bundleText("imuslim-app.js")
        if let app = app { context.evaluateScript(app) }
        context.evaluateScript("if (typeof BirrApp !== 'undefined') { BirrApp.mount(birrHost); } else { birrHost.patch(JSON.stringify([{op:'setRoot', node:{type:'text', props:{text:'IMuslim Browser — engine loaded, app bundle pending (CI builds imuslim-app.js)'}}}])) }")
    }

    func navigate(_ url: String) {
        context.evaluateScript("if (typeof BirrApp !== 'undefined') { BirrApp.navigate('\(url.replacingOccurrences(of: "'", with: "\\'"))'); }")
    }

    private func bundleText(_ name: String) -> String? {
        guard let url = Bundle.main.url(forResource: (name as NSString).deletingPathExtension,
                                        withExtension: (name as NSString).pathExtension) else { return nil }
        return try? String(contentsOf: url, encoding: .utf8)
    }

    // MARK: Native bindings (called from JS)
    @objc func httpFetch(_ url: String, _ options: String, _ callback: JSValue) {
        guard let reqUrl = URL(string: url) else { callback.call(withArguments: [0, "{}", "", "bad URL"]); return }
        var request = URLRequest(url: reqUrl)
        if let opts = try? JSONSerialization.jsonObject(with: Data(options.utf8)) as? [String: Any],
           let method = opts["method"] as? String { request.httpMethod = method.uppercased() }
        let task = URLSession.shared.dataTask(with: request) { data, response, error in
            if let error = error { callback.call(withArguments: [0, "{}", "", error.localizedDescription]); return }
            let status = (response as? HTTPURLResponse)?.statusCode ?? 0
            let headers = ((response as? HTTPURLResponse)?.allHeaderFields ?? [:]).map { "\($0.key): \($0.value)" }.joined(separator: "\n")
            let body = String(data: data ?? Data(), encoding: .utf8) ?? ""
            DispatchQueue.main.async { callback.call(withArguments: [status, headers, body, ""]) }
        }
        task.resume()
    }
    @objc func now() -> Double { Date().timeIntervalSince1970 * 1000 }
    @objc func log(_ s: String) { NSLog("BirrEngine: %@", s) }
    @objc func patch(_ json: String) { renderer.applyPatches(json) }
    @objc func storageGet(_ k: String) -> String? { UserDefaults.standard.string(forKey: "birr." + k) }
    @objc func storageSet(_ k: String, _ v: String) { UserDefaults.standard.set(v, forKey: "birr." + k) }
    @objc func storageDelete(_ k: String) { UserDefaults.standard.removeObject(forKey: "birr." + k) }
    @objc func storageKeys(_ p: String) -> String {
        // UserDefaults has no stringDictionaryRepresentation; dictionaryRepresentation()
        // returns [String: Any] — filter String-keyed entries under the birr. prefix.
        let prefix = "birr." + p
        let keys = UserDefaults.standard.dictionaryRepresentation().keys
            .filter { $0.hasPrefix(prefix) }
            .map { String($0.dropFirst(prefix.count)) }
            .sorted()
        return (try? JSONSerialization.data(withJSONObject: keys)).flatMap { String(data: $0, encoding: .utf8) } ?? "[]"
    }
}
