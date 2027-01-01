import UIKit
import Capacitor
import WatchConnectivity

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?
    func application(_ application: UIApplication, didFinishLaunchingWithOptions o: [UIApplication.LaunchOptionsKey: Any]?) -> Bool { SaatKopru.tek.basla(); return true }
    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool { ApplicationDelegateProxy.shared.application(app, open: url, options: options) }
    func application(_ a: UIApplication, continue u: NSUserActivity, restorationHandler r: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool { ApplicationDelegateProxy.shared.application(a, continue: u, restorationHandler: r) }
    // Telefon bildirimi
    func application(_ a: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken t: Data) { NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: t) }
    func application(_ a: UIApplication, didFailToRegisterForRemoteNotificationsWithError e: Error) { NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: e) }
    func applicationDidBecomeActive(_ a: UIApplication) { a.applicationIconBadgeNumber = 0; SaatKopru.tek.gonder() }
}

/// Sayfayı açan ekran; saat köprüsünü tanıtır
class AnaEkran: CAPBridgeViewController {
    override open func capacitorDidLoad() { bridge?.registerPluginInstance(SaatPlugin()) }
}

/// Sayfadan gelen ders özeti (ad, saat, kalan hak) Apple Watch'a geçer. Sağlık verisi yoktur.
@objc(SaatPlugin)
class SaatPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "SaatPlugin", jsName = "Saat"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "gonder", returnType: CAPPluginReturnPromise)]
    @objc func gonder(_ call: CAPPluginCall) { SaatKopru.tek.yaz(call.getString("veri") ?? ""); call.resolve(["saat": SaatKopru.tek.varMi]) }
}

final class SaatKopru: NSObject, WCSessionDelegate {
    static let tek = SaatKopru(); private var son = ""
    var varMi: Bool { WCSession.isSupported() && WCSession.default.activationState == .activated && WCSession.default.isWatchAppInstalled }
    func basla() { guard WCSession.isSupported() else { return }; WCSession.default.delegate = self; WCSession.default.activate() }
    func yaz(_ v: String) { son = v; gonder() }
    /// Gönderilemezse (saat uygulaması yeni kuruluyor, oturum hazır değil) birkaç kez yeniden dener
    func gonder(_ kalan: Int = 6) {
        guard WCSession.isSupported(), !son.isEmpty else { return }
        let s = WCSession.default; var oldu = false
        if s.activationState == .activated { do { try s.updateApplicationContext(["veri": son, "z": Date().timeIntervalSince1970]); oldu = true } catch { NSLog("Pilatesim saat: %@", error.localizedDescription) } } else { s.activate() }
        if !oldu, kalan > 0 { DispatchQueue.main.asyncAfter(deadline: .now() + 5) { self.gonder(kalan - 1) } }
    }
    func session(_ s: WCSession, activationDidCompleteWith a: WCSessionActivationState, error: Error?) { DispatchQueue.main.async { self.gonder() } }
    func sessionWatchStateDidChange(_ s: WCSession) { DispatchQueue.main.async { self.gonder() } }
    func session(_ s: WCSession, didReceiveMessage m: [String: Any], replyHandler r: @escaping ([String: Any]) -> Void) { DispatchQueue.main.async { r(["veri": self.son]) } }
    func sessionDidBecomeInactive(_ s: WCSession) {}
    func sessionDidDeactivate(_ s: WCSession) { s.activate() }
}
