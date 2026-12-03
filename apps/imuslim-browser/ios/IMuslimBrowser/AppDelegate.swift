// BismiLLAH Ar-Rahman Ar-Roheem.
import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        let renderer = Renderer()
        do {
            let host = try EngineHost(renderer: renderer)
            let window = UIWindow(frame: UIScreen.main.bounds)
            let vc = UIViewController()
            vc.view.backgroundColor = .systemBackground
            renderer.embed(in: vc.view)
            window.rootViewController = vc
            self.window = window
            window.makeKeyAndVisible()
            _ = host // engine lives for the session
        } catch {
            let window = UIWindow(frame: UIScreen.main.bounds)
            let vc = UIViewController()
            let label = UILabel()
            label.text = "Bismillah: engine assets failed integrity — \(error.localizedDescription)"
            label.numberOfLines = 0
            vc.view = label
            window.rootViewController = vc
            self.window = window
            window.makeKeyAndVisible()
        }
        return true
    }
}
