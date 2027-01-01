import SwiftUI
import WatchKit
import WatchConnectivity
import UserNotifications

// ---- Telefondan gelen özet ----
struct Ders: Codable, Identifiable, Hashable { var id: String; var ad: String; var t: String; var s: String; var e: String; var k: String; var n: Int?; var cap: Int?; var kisi: [String]?; var dk: Int?
    static let f: DateFormatter = { let f = DateFormatter(); f.locale = Locale(identifier: "en_US_POSIX"); f.dateFormat = "yyyy-MM-dd HH:mm"; f.timeZone = TimeZone(identifier: "Europe/Istanbul"); return f }()
    var an: Date { Ders.f.date(from: t + " " + s) ?? .distantPast }
    var bitis: Date { an.addingTimeInterval(Double(dk ?? 50) * 60) }
    var renk: Color { switch k { case "mat": return .seftali; case "ozel": return .nane; case "esneme": return .gok; default: return .lila } }
}
struct Paket: Codable, Hashable { var ad: String; var kalan: Int; var toplam: Int; var son: String }
struct Ozet: Codable { var rol: String; var studyo: String; var ders: [Ders]; var paket: [Paket] }

extension Color {
    static let lila = Color(red: 0.70, green: 0.65, blue: 1), seftali = Color(red: 1, green: 0.66, blue: 0.51), nane = Color(red: 0.50, green: 0.88, blue: 0.70), gok = Color(red: 0.53, green: 0.76, blue: 1), pembe = Color(red: 1, green: 0.58, blue: 0.70)
}
let gt = Locale(identifier: "tr_TR")
let ol: CGFloat = min(1.08, WKInterfaceDevice.current().screenBounds.width / 198)
func yz(_ b: CGFloat, _ k: Font.Weight = .semibold) -> Font { .system(size: b * ol, weight: k, design: .rounded) }
func gunAdi(_ d: Date) -> String {
    var c = Calendar(identifier: .gregorian); c.timeZone = TimeZone(identifier: "Europe/Istanbul")!
    if c.isDateInToday(d) { return "Bugün" }; if c.isDateInTomorrow(d) { return "Yarın" }
    let f = DateFormatter(); f.locale = gt; f.timeZone = c.timeZone; f.dateFormat = "d MMM EEEE"; return f.string(from: d)
}
func kisaTarih(_ s: String) -> String { let a = DateFormatter(); a.locale = Locale(identifier: "en_US_POSIX"); a.dateFormat = "yyyy-MM-dd"; guard let d = a.date(from: s) else { return s }; let b = DateFormatter(); b.locale = gt; b.dateFormat = "d MMM"; return b.string(from: d) }
let ARG = ProcessInfo.processInfo.arguments
let demo = ARG.contains("-demo"), demoHoca = ARG.contains("-hoca")
let demoSayfa: Int = { if let i = ARG.firstIndex(of: "-sayfa"), i + 1 < ARG.count { return Int(ARG[i + 1]) ?? 0 }; return 0 }()

final class Veri: NSObject, ObservableObject, WCSessionDelegate {
    static let tek = Veri()
    @Published var o: Ozet?
    override init() {
        super.init()
        if demo { o = Veri.ornek(); return }
        if let d = UserDefaults.standard.data(forKey: "ozet") { o = try? JSONDecoder().decode(Ozet.self, from: d) }
        if WCSession.isSupported() { WCSession.default.delegate = self; WCSession.default.activate() }
    }
    func al(_ m: [String: Any]) {
        guard let s = m["veri"] as? String, let d = s.data(using: .utf8), let x = try? JSONDecoder().decode(Ozet.self, from: d) else { return }
        DispatchQueue.main.async { self.o = x; UserDefaults.standard.set(d, forKey: "ozet"); self.titret() }
    }
    func iste() { let s = WCSession.default; if !demo, s.activationState == .activated, s.isReachable { s.sendMessage(["iste": 1], replyHandler: { self.al($0) }, errorHandler: nil) } }
    func session(_ s: WCSession, activationDidCompleteWith a: WCSessionActivationState, error: Error?) { al(s.receivedApplicationContext); iste() }
    func session(_ s: WCSession, didReceiveApplicationContext c: [String: Any]) { al(c) }
    func sessionReachabilityDidChange(_ s: WCSession) { iste() }
    /// Üyenin dersinden 15 dakika önce bilek titreşir
    func titret() {
        let m = UNUserNotificationCenter.current(); m.removeAllPendingNotificationRequests()
        guard let o, o.rol == "uye", !ARG.contains("-izinsiz") else { return }
        let L = o.ders.filter { $0.an.timeIntervalSinceNow > 16 * 60 }.prefix(20); guard !L.isEmpty else { return }
        m.requestAuthorization(options: [.alert, .sound]) { ok, _ in guard ok else { return }
            for d in L { let c = UNMutableNotificationContent(); c.title = "Dersine 15 dakika kaldı"; c.body = "\(d.ad), saat \(d.s)"; c.sound = .default
                m.add(UNNotificationRequest(identifier: d.id, content: c, trigger: UNTimeIntervalNotificationTrigger(timeInterval: d.an.timeIntervalSinceNow - 900, repeats: false))) } }
    }
    static func ornek() -> Ozet {
        let g = DateFormatter(); g.locale = Locale(identifier: "en_US_POSIX"); g.dateFormat = "yyyy-MM-dd"; g.timeZone = TimeZone(identifier: "Europe/Istanbul"); let t = { (n: Double) in g.string(from: Date().addingTimeInterval(n * 86400)) }
        if demoHoca { return Ozet(rol: "hoca", studyo: "Denge Pilates", ders: [Ders(id: "1", ad: "Reformer Başlangıç", t: t(0), s: "23:10", e: "Ayşe", k: "reformer", n: 5, cap: 6, kisi: ["Elif Yılmaz", "Merve Aksoy", "Zeynep Kara", "Seda Polat", "Nur Toprak"]), Ders(id: "2", ad: "Özel Ders", t: t(0), s: "23:40", e: "Ayşe", k: "ozel", n: 1, cap: 1, kisi: ["Derya Uçar"]), Ders(id: "3", ad: "Mat Pilates", t: t(1), s: "10:00", e: "Ayşe", k: "mat", n: 7, cap: 12, kisi: [])], paket: []) }
        return Ozet(rol: "uye", studyo: "Denge Pilates", ders: [Ders(id: "1", ad: "Reformer Başlangıç", t: t(1), s: "18:30", e: "Ayşe", k: "reformer"), Ders(id: "2", ad: "Mat Pilates", t: t(3), s: "10:00", e: "Deniz", k: "mat"), Ders(id: "3", ad: "Esneme ve Nefes", t: t(5), s: "16:00", e: "Deniz", k: "esneme")], paket: [Paket(ad: "Reformer 8 ders", kalan: 5, toplam: 8, son: t(29))])
    }
}

@main struct SaatApp: App {
    @StateObject var v = Veri.tek; @Environment(\.scenePhase) var faz
    var body: some Scene { WindowGroup { Kok().environmentObject(v).environment(\.locale, gt).onChange(of: faz) { _, y in if y == .active { v.iste() } } } }
}

struct Kok: View {
    @EnvironmentObject var v: Veri
    var body: some View { TimelineView(.periodic(from: .now, by: 30)) { z in
        if let o = v.o { if o.rol == "hoca" { Hoca(o: o, simdi: z.date) } else { Uye(o: o, simdi: z.date) } } else { Bos(i: "iphone", b: "Telefonda aç", m: "Pilatesim'i telefonunda aç, derslerin buraya gelsin.") }
    } }
}
struct Bos: View { var i: String, b: String, m: String
    var body: some View { VStack(spacing: 8 * ol) { Image(systemName: i).font(.system(size: 34 * ol)).foregroundStyle(Color.lila); Text(b).font(yz(19, .bold)); Text(m).font(yz(14, .medium)).foregroundStyle(.secondary).multilineTextAlignment(.center) }.padding(.horizontal, 6) }
}
struct Zemin: View { var r: Color; var body: some View { LinearGradient(stops: [.init(color: r.opacity(0.42), location: 0), .init(color: r.opacity(0.12), location: 0.45), .init(color: .clear, location: 1)], startPoint: .top, endPoint: .bottom).background(.black).ignoresSafeArea() } }

// ---- Üye ----
struct Uye: View {
    let o: Ozet
    let simdi: Date
    @State private var s: Int
    init(o: Ozet, simdi: Date) { self.o = o; self.simdi = simdi; _s = State(initialValue: demoSayfa) }
    var body: some View {
        let L = o.ders.filter { $0.bitis > simdi }.sorted { $0.an < $1.an }
        TabView(selection: $s) {
            Siradaki(d: L.first, simdi: simdi, studyo: o.studyo).tag(0)
            Haklar(p: o.paket).tag(1)
            Liste(L: L).tag(2)
        }.tabViewStyle(.verticalPage)
    }
}
struct Siradaki: View {
    let d: Ders?
    let simdi: Date
    let studyo: String
    var body: some View { ZStack { Zemin(r: d?.renk ?? .lila)
        if let d { VStack(alignment: .leading, spacing: 1) {
            Text(gunAdi(d.an)).font(yz(16)).foregroundStyle(d.renk)
            Text(d.s).font(.system(size: 54 * ol, weight: .bold, design: .rounded)).monospacedDigit().minimumScaleFactor(0.8).lineLimit(1)
            Text(d.ad).font(yz(18, .bold)).lineLimit(2).minimumScaleFactor(0.8).fixedSize(horizontal: false, vertical: true)
            Text(d.e.isEmpty ? studyo : d.e).font(yz(15, .medium)).foregroundStyle(.secondary)
            Spacer(minLength: 4)
            Text(kala(d)).font(yz(15)).padding(.horizontal, 12).padding(.vertical, 6).background(d.renk.opacity(0.24), in: Capsule()).foregroundStyle(d.renk)
        }.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading).padding(.horizontal, 10) }
        else { Bos(i: "calendar.badge.plus", b: "Dersin yok", m: "Telefondan yerini ayırt.") }
    } }
    func kala(_ d: Ders) -> String { let m = Int(d.an.timeIntervalSince(simdi) / 60); return m <= 0 ? "Ders başladı" : m < 60 ? "\(m) dakika kaldı" : m < 1440 ? "\(m / 60) saat kaldı" : "\(m / 1440) gün kaldı" }
}
struct Haklar: View { var p: [Paket]
    var body: some View { ZStack { Zemin(r: .seftali)
        if let x = p.first { VStack(spacing: 4) {
            ZStack { Circle().stroke(Color.seftali.opacity(0.22), lineWidth: 12 * ol); Circle().trim(from: 0, to: max(0.001, Double(x.kalan) / Double(max(1, x.toplam)))).stroke(Color.seftali.gradient, style: StrokeStyle(lineWidth: 12 * ol, lineCap: .round)).rotationEffect(.degrees(-90))
                VStack(spacing: -4) { Text("\(x.kalan)").font(.system(size: 44 * ol, weight: .bold, design: .rounded)); Text("ders").font(yz(14, .medium)).foregroundStyle(.secondary) } }.frame(width: 104 * ol, height: 104 * ol).padding(6)
            Text(x.ad).font(yz(16, .bold)).lineLimit(1).minimumScaleFactor(0.7); Text("Son gün \(kisaTarih(x.son))").font(yz(14, .medium)).foregroundStyle(.secondary)
        } } else { Bos(i: "ticket", b: "Ders hakkın yok", m: "Telefondan paketini yenile.") }
    } }
}
struct Liste: View { var L: [Ders]
    var body: some View { ZStack { Zemin(r: .gok); ScrollView { VStack(alignment: .leading, spacing: 7) {
        Text("Randevular").font(yz(19, .bold)).padding(.leading, 4)
        ForEach(L) { d in HStack(spacing: 9) { RoundedRectangle(cornerRadius: 3).fill(d.renk).frame(width: 5)
            VStack(alignment: .leading, spacing: 0) { Text("\(gunAdi(d.an)) \(d.s)").font(yz(14)).foregroundStyle(d.renk).lineLimit(1).minimumScaleFactor(0.7); Text(d.ad).font(yz(16)).lineLimit(2) }; Spacer(minLength: 0) }.padding(10).background(.white.opacity(0.09), in: RoundedRectangle(cornerRadius: 14)) }
        if L.isEmpty { Text("Yaklaşan dersin yok.").font(yz(15, .medium)).foregroundStyle(.secondary).padding(4) }
    }.padding(.horizontal, 6) } } }
}

// ---- Eğitmen ----
struct Hoca: View { var o: Ozet, simdi: Date
    var body: some View { let L = o.ders.filter { $0.bitis > simdi }.sorted { $0.an < $1.an }
        NavigationStack { ZStack { Zemin(r: .lila); ScrollView { VStack(alignment: .leading, spacing: 7) {
            Text("Derslerim").font(yz(19, .bold)).padding(.leading, 4)
            ForEach(L) { d in NavigationLink(value: d) { HStack(spacing: 9) { RoundedRectangle(cornerRadius: 3).fill(d.renk).frame(width: 5)
                VStack(alignment: .leading, spacing: 0) { Text("\(gunAdi(d.an)) \(d.s)").font(yz(14)).foregroundStyle(d.renk).lineLimit(1).minimumScaleFactor(0.7); Text(d.ad).font(yz(16)).lineLimit(2).multilineTextAlignment(.leading) }; Spacer(minLength: 2)
                Text("\(d.n ?? 0)/\(d.cap ?? 0)").font(yz(16, .bold)).monospacedDigit() }.padding(10).background(.white.opacity(0.09), in: RoundedRectangle(cornerRadius: 14)) }.buttonStyle(.plain) }
            if L.isEmpty { Text("Yaklaşan ders yok.").font(yz(15, .medium)).foregroundStyle(.secondary).padding(4) }
        }.padding(.horizontal, 6) } }.navigationDestination(for: Ders.self) { Kisiler(d: $0) } } }
}
struct Kisiler: View { var d: Ders
    var body: some View { ScrollView { VStack(alignment: .leading, spacing: 6) { Text(d.ad).font(yz(17, .bold)); Text("\(gunAdi(d.an)) \(d.s) · \(d.n ?? 0)/\(d.cap ?? 0) kişi").font(yz(14, .medium)).foregroundStyle(d.renk)
        ForEach(Array((d.kisi ?? []).enumerated()), id: \.offset) { Text($0.element).font(yz(16)).frame(maxWidth: .infinity, alignment: .leading).padding(10).background(.white.opacity(0.09), in: RoundedRectangle(cornerRadius: 12)) }
        if (d.kisi ?? []).isEmpty { Text("Kayıtlı üye yok.").font(yz(15, .medium)).foregroundStyle(.secondary) } }.padding(.horizontal, 6) } }
}
