import SwiftUI
import WatchKit
import UserNotifications

/// Türkçe telefonda Türkçe, diğerlerinde İngilizce
let isTR = Locale.preferredLanguages.first?.hasPrefix("tr") ?? false
func L(_ tr: String, _ en: String) -> String { isTR ? tr : en }

func tap(_ t: WKHapticType = .click) { WKInterfaceDevice.current().play(t) }

/// Ekran görüntüsü alınırken örnek veri açılır (-demo)
let isDemo = ProcessInfo.processInfo.arguments.contains("-demo")

/// Ekran görüntüsü için açılacak sayfa (-sayfa 1)
let demoSayfa: Int = { let a = ProcessInfo.processInfo.arguments; if let i = a.firstIndex(of: "-sayfa"), i + 1 < a.count { return Int(a[i + 1]) ?? 0 }; return 0 }()

func yz(_ b: CGFloat, _ k: Font.Weight = .semibold) -> Font { .system(size: b * olcek, weight: k, design: .rounded) }
/// Küçük saatlerde yazıları orantılı küçültür (205 pt genişlik = 1)
let olcek: CGFloat = min(1.05, WKInterfaceDevice.current().screenBounds.width / 205)
func rgb(_ r: Double, _ g: Double, _ b: Double) -> Color { Color(red: r, green: g, blue: b) }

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

/// Apple'ın halka dili: ince iz, yuvarlak uç, renk geçişi
struct Halka: View {
    var oran: Double; var renk: Color; var kalin: CGFloat = 10
    var body: some View {
        ZStack {
            Circle().stroke(renk.opacity(0.2), lineWidth: kalin)
            Circle().trim(from: 0, to: max(0.001, min(1, oran))).stroke(renk.gradient, style: StrokeStyle(lineWidth: kalin, lineCap: .round)).rotationEffect(.degrees(-90))
        }.padding(kalin / 2)
    }
}
/// Eşit ya da oranlı parçalara bölünmüş halka
struct ParcaHalka: View {
    var b: [Int]; var i: Int; var oran: Double; var renk: Color; var kalin: CGFloat = 10
    var body: some View {
        let t = Double(max(1, b.reduce(0, +)))
        ZStack { ForEach(b.indices, id: \.self) { j in
            let bas = Double(b[..<j].reduce(0, +)) / t, son = bas + Double(b[j]) / t, ar = b.count > 1 ? 0.05 : 0
            let x = bas + ar / 2, y = max(x + 0.002, son - ar / 2)
            yay(x, y).foregroundStyle(j < i ? AnyShapeStyle(renk) : AnyShapeStyle(renk.opacity(0.22)))
            if j == i, oran > 0.01 { yay(x, x + (y - x) * min(1, oran)).foregroundStyle(renk) }
        } }.padding(kalin / 2)
    }
    func yay(_ x: Double, _ y: Double) -> some View { Circle().trim(from: x, to: y).stroke(style: StrokeStyle(lineWidth: kalin, lineCap: .round)).rotationEffect(.degrees(-90)) }
}
/// watchOS zemini: yukarıdan süzülen tek renk
struct Zemin: View { var renk: Color; var body: some View { LinearGradient(stops: [.init(color: renk.opacity(0.4), location: 0), .init(color: renk.opacity(0.13), location: 0.42), .init(color: renk.opacity(0.03), location: 1)], startPoint: .top, endPoint: .bottom).background(.black) } }
extension View { func baslik(_ s: String, _ r: Color) -> some View { navigationTitle { Text(s).foregroundStyle(r) } } }
/// Liquid Glass; eski sürümlerde yarı saydam yüzey
extension View {
    @ViewBuilder func cam<S: Shape>(_ s: S, _ renk: Color? = nil) -> some View {
        if #available(watchOS 26.0, *) { glassEffect(renk.map { Glass.regular.tint($0).interactive() } ?? Glass.regular.interactive(), in: s) } else { background(renk ?? .white.opacity(0.18), in: s) }
    }
}

/// Köşe düğmesi
struct Yuvarlak: ButtonStyle {
    var renk: Color? = nil; var yazi: Color = .white; var cap: CGFloat = 44
    func makeBody(configuration: Configuration) -> some View { configuration.label.font(yz(18, .semibold)).foregroundStyle(yazi).frame(width: cap * olcek, height: cap * olcek).cam(Circle(), renk).opacity(configuration.isPressed ? 0.7 : 1) }
}
struct Bas: ButtonStyle { func makeBody(configuration: Configuration) -> some View { configuration.label.contentShape(Rectangle()).scaleEffect(configuration.isPressed ? 0.96 : 1).animation(.spring(duration: 0.2), value: configuration.isPressed) } }
struct Dolgun: ButtonStyle {
    var renk: Color; var yazi: Color = .black
    func makeBody(configuration: Configuration) -> some View { configuration.label.font(yz(17, .semibold)).foregroundStyle(yazi).lineLimit(1).minimumScaleFactor(0.7).frame(maxWidth: .infinity).frame(height: 44 * olcek).cam(Capsule(), renk).opacity(configuration.isPressed ? 0.75 : 1) }
}
struct Kucuk: ButtonStyle { func makeBody(configuration: Configuration) -> some View { configuration.label.font(yz(15)).frame(maxWidth: .infinity).frame(height: 38 * olcek).cam(Capsule()).opacity(configuration.isPressed ? 0.7 : 1) } }
/// Okunaklı boyda artı-eksi ayarı
struct Ayar: View {
    var t: String; @Binding var v: Int; var a: ClosedRange<Int>; var s: Int
    init(_ t: String, value: Binding<Int>, in a: ClosedRange<Int>, step: Int = 1) { self.t = t; _v = value; self.a = a; s = step }
    var body: some View { Stepper(value: $v, in: a, step: s) { Text(t).font(yz(16)).multilineTextAlignment(.center).lineLimit(2).minimumScaleFactor(0.7) } }
}

struct Gizlilik: View {
    var body: some View {
        ScrollView {
            Text(L("Bu uygulama hiçbir bilgi toplamaz. Kayıtların yalnızca bu saatte durur; uygulamayı silince silinir.", "This app collects no data. Your records stay only on this watch and are erased when you delete the app.")).font(.footnote).padding(.horizontal)
        }.navigationTitle(L("Gizlilik", "Privacy"))
    }
}

/// Tanıtım çekimi: yalnız geliştirme derlemesinde, -film ile adımlar kendiliğinden oynar
func film(_ a: [(Double, () -> Void)]) {
    #if DEBUG
    guard isDemo, ProcessInfo.processInfo.arguments.contains("-film") else { return }
    for (t, f) in a { DispatchQueue.main.asyncAfter(deadline: .now() + t) { withAnimation(.snappy(duration: 0.35)) { f() } } }
    #endif
}
