import UIKit

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    private weak var windowScene: UIWindowScene?
    private var captureShield: UIWindow?

    func scene(
        _ scene: UIScene,
        willConnectTo session: UISceneSession,
        options connectionOptions: UIScene.ConnectionOptions
    ) {
        guard let windowScene = scene as? UIWindowScene else { return }
        self.windowScene = windowScene
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(updateCaptureShield),
            name: UIScreen.capturedDidChangeNotification,
            object: nil
        )
        updateCaptureShield()
    }

    func sceneDidBecomeActive(_ scene: UIScene) {
        updateCaptureShield()
    }

    func sceneDidDisconnect(_ scene: UIScene) {
        NotificationCenter.default.removeObserver(self, name: UIScreen.capturedDidChangeNotification, object: nil)
        captureShield = nil
        windowScene = nil
    }

    @objc private func updateCaptureShield() {
        guard let windowScene = windowScene else { return }

        if windowScene.screen.isCaptured {
            if captureShield == nil {
                let shield = UIWindow(windowScene: windowScene)
                shield.windowLevel = .alert + 1
                let controller = UIViewController()
                controller.view.backgroundColor = .black
                shield.rootViewController = controller
                captureShield = shield
            }
            captureShield?.isHidden = false
        } else {
            captureShield?.isHidden = true
        }
    }
}
