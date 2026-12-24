import SwiftUI
import WatchKit
import UserNotifications

/// Türkçe telefonda Türkçe, diğerlerinde İngilizce
let isTR = Locale.preferredLanguages.first?.hasPrefix("tr") ?? false
func L(_ tr: String, _ en: String) -> String { isTR ? tr : en }

func tap(_ t: WKHapticType = .click) { WKInterfaceDevice.current().play(t) }

/// Ekran görüntüsü alınırken örnek veri açılır (-demo)
let isDemo = ProcessInfo.processInfo.arguments.contains("-demo")

/// Yalnızca saatte saklanan veri; hiçbir yere gönderilmez
final class Kasa<T: Codable>: ObservableObject {
    private let key: String
    @Published var v: T { didSet { if !isDemo, let d = try? JSONEncoder().encode(v) { UserDefaults.standard.set(d, forKey: key) } } }
    init(_ key: String, _ ilk: T, demo: T? = nil) {
        self.key = key
        if isDemo, let demo { v = demo; return }
        if let d = UserDefaults.standard.data(forKey: key), let x = try? JSONDecoder().decode(T.self, from: d) { v = x } else { v = ilk }
    }
}

/// Yerel bildirim: ekran kapalıyken de bilek titreşir
enum Haber {
    static func izin() { guard !isDemo else { return }; UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { _, _ in } }
    static func kur(_ id: String, _ baslik: String, _ metin: String, _ sn: TimeInterval) {
        guard sn > 0.5, !isDemo else { return }
        let c = UNMutableNotificationContent(); c.title = baslik; c.body = metin; c.sound = .default
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: id, content: c, trigger: UNTimeIntervalNotificationTrigger(timeInterval: sn, repeats: false)))
    }
    static func sil(_ onek: String) {
        UNUserNotificationCenter.current().getPendingNotificationRequests { r in
            UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: r.map(\.identifier).filter { $0.hasPrefix(onek) })
        }
    }
}

func dk(_ s: Int) -> String { String(format: "%d:%02d", max(0, s) / 60, max(0, s) % 60) }

struct Halka: View {
    var oran: Double; var renk: Color; var kalin: CGFloat = 9
    var body: some View {
        ZStack {
            Circle().stroke(renk.opacity(0.22), lineWidth: kalin)
            Circle().trim(from: 0, to: max(0.001, min(1, oran))).stroke(renk, style: StrokeStyle(lineWidth: kalin, lineCap: .round)).rotationEffect(.degrees(-90))
        }
    }
}

struct Dolgun: ButtonStyle {
    var renk: Color; var yazi: Color = .black
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.font(.system(.headline, design: .rounded)).foregroundStyle(yazi)
            .frame(maxWidth: .infinity, minHeight: 40).background(renk, in: Capsule()).opacity(configuration.isPressed ? 0.7 : 1)
    }
}

struct Kucuk: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.font(.system(.footnote, design: .rounded).bold()).frame(maxWidth: .infinity, minHeight: 32)
            .background(.white.opacity(configuration.isPressed ? 0.32 : 0.17), in: Capsule())
    }
}

struct Gizlilik: View {
    var body: some View {
        ScrollView {
            Text(L("Bu uygulama hiçbir bilgi toplamaz. Kayıtların yalnızca bu saatte durur; uygulamayı silince silinir.", "This app collects no data. Your records stay only on this watch and are erased when you delete the app.")).font(.footnote).padding(.horizontal)
        }.navigationTitle(L("Gizlilik", "Privacy"))
    }
}
