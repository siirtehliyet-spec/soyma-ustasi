import SwiftUI
// Vardiya döngüsü: gündüz, akşam, gece, izin
enum Tur: String, Codable, CaseIterable { case gunduz, aksam, gece, izin
    var ad: String { switch self { case .gunduz: L("Gündüz", "Day"); case .aksam: L("Akşam", "Evening"); case .gece: L("Gece", "Night"); case .izin: L("İzin", "Off") } }
    var renk: Color { switch self { case .gunduz: .yellow; case .aksam: .orange; case .gece: .indigo; case .izin: .green } }
    var simge: String { switch self { case .gunduz: "sun.max.fill"; case .aksam: "sunset.fill"; case .gece: "moon.stars.fill"; case .izin: "cup.and.saucer.fill" } }
    var saat: Int { switch self { case .gunduz: 8; case .aksam: 16; case .gece: 0; case .izin: 0 } } }
struct Dongu: Codable { var kalip: [Tur] = [.gunduz, .gunduz, .aksam, .aksam, .gece, .gece, .izin, .izin]; var bas = Calendar.current.startOfDay(for: Date()); var bas1 = 8; var bas2 = 16; var bas3 = 0; var uzun = 8 }
@main struct VardiyaApp: App { var body: some Scene { WindowGroup { NavigationStack { VardiyaView() } } } }
struct VardiyaView: View {
    @StateObject var k = Kasa("dongu", Dongu(), demo: Dongu(bas: Calendar.current.date(byAdding: .day, value: -2, to: Calendar.current.startOfDay(for: Date()))!))
    let cal = Calendar.current; @State var sy = demoSayfa
    func tur(_ d: Date) -> Tur { let n = cal.dateComponents([.day], from: k.v.bas, to: cal.startOfDay(for: d)).day ?? 0, c = max(1, k.v.kalip.count); return k.v.kalip.isEmpty ? .izin : k.v.kalip[((n % c) + c) % c] }
    func basS(_ t: Tur) -> Int { switch t { case .gunduz: k.v.bas1; case .aksam: k.v.bas2; case .gece: k.v.bas3; case .izin: 0 } }
    var sonraki: (Date, Tur)? { for i in 0..<60 { let d = cal.date(byAdding: .day, value: i, to: cal.startOfDay(for: Date()))!, t = tur(d); if t == .izin { continue }; let s = cal.date(byAdding: .hour, value: basS(t), to: d)!; if s > Date() { return (s, t) } }; return nil }
    var izin: Int { for i in 0..<60 where tur(cal.date(byAdding: .day, value: i, to: Date())!) == .izin { return i }; return 0 }
    var body: some View {
        TabView(selection: $sy) {
            TimelineView(.periodic(from: .now, by: 30)) { c in bugun(c.date) }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom)
                .containerBackground(for: .tabView) { Zemin(renk: tur(Date()).renk) }.tag(0)
            List { ForEach(0..<42, id: \.self) { i in let d = cal.date(byAdding: .day, value: i, to: Date())!, t = tur(d); HStack { Text(d.formatted(.dateTime.day().month(.abbreviated).weekday(.abbreviated))).font(.footnote); Spacer(); Text(t.ad).font(.footnote.bold()).foregroundStyle(t.renk) }.listRowBackground(RoundedRectangle(cornerRadius: 12).fill(t.renk.opacity(0.2))) } }.containerBackground(for: .tabView) { Zemin(renk: tur(Date()).renk) }.tag(1)
            List {
                Section(L("Döngü (dokun, değiştir)", "Pattern (tap to change)")) { ForEach(Array(k.v.kalip.enumerated()), id: \.offset) { i, t in Button { let a = Tur.allCases; k.v.kalip[i] = a[(a.firstIndex(of: t)! + 1) % a.count]; tap() } label: { HStack { Text(L("\(i + 1). gün", "Day \(i + 1)")); Spacer(); Label(t.ad, systemImage: t.simge).foregroundStyle(t.renk) } } }.onDelete { k.v.kalip.remove(atOffsets: $0) }; Button(L("Gün ekle", "Add day")) { k.v.kalip.append(.izin) } }
                Button(L("Döngü bugün başlıyor", "Pattern starts today")) { k.v.bas = cal.startOfDay(for: Date()); tap(.success) }
                Ayar(L("Süre \(k.v.uzun) saat", "\(k.v.uzun) h shifts"), value: $k.v.uzun, in: 4...24); Ayar(L("Gündüz \(k.v.bas1):00", "Day \(k.v.bas1):00"), value: $k.v.bas1, in: 0...23); Ayar(L("Akşam \(k.v.bas2):00", "Evening \(k.v.bas2):00"), value: $k.v.bas2, in: 0...23); Ayar(L("Gece \(k.v.bas3):00", "Night \(k.v.bas3):00"), value: $k.v.bas3, in: 0...23)
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.containerBackground(for: .tabView) { Zemin(renk: tur(Date()).renk) }.tag(2)
        }.tabViewStyle(.verticalPage).onAppear { film([(6, { sy = 1 }), (11, { sy = 2 })]) }
    }
    func kisa(_ d: Date, _ n: Date) -> String { let m = max(0, Int(d.timeIntervalSince(n) / 60)); return m >= 1440 ? L("\(m / 1440) gün", "\(m / 1440) d") : m >= 60 ? m >= 180 ? L("\(m / 60) saat", "\(m / 60) h") : L("\(m / 60) sa \(m % 60) dk", "\(m / 60)h \(m % 60)m") : L("\(m) dk", "\(m) min") }
    func bugun(_ n: Date) -> some View {
        let b = tur(n), s = Double(cal.component(.hour, from: n)) + Double(cal.component(.minute, from: n)) / 60
        return VStack(spacing: 6) {
            HStack(spacing: 8) {
                VStack(alignment: .leading, spacing: 0) {
                    Text(L("Bugün", "Today")).font(yz(14, .medium)).foregroundStyle(.white.opacity(0.7))
                    Text(b.ad).font(yz(30)).foregroundStyle(b.renk == .indigo ? rgb(0.65, 0.65, 1) : b.renk).lineLimit(1).minimumScaleFactor(0.6)
                    Text(b == .izin ? L("Keyfine bak", "Enjoy it") : String(format: "%02d:00 – %02d:00", basS(b), (basS(b) + k.v.uzun) % 24)).font(yz(15, .medium)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
                }
                Spacer(minLength: 0)
                ZStack { Kadran(bas: b == .izin ? nil : Double(basS(b)), uzun: Double(k.v.uzun), simdi: s, renk: b.renk); Image(systemName: b.simge).font(yz(20)).foregroundStyle(b.renk) }.frame(width: 68 * olcek, height: 68 * olcek)
            }.frame(maxHeight: .infinity)
            HStack(spacing: 0) { ForEach(0..<7, id: \.self) { i in let d = cal.date(byAdding: .day, value: i, to: n)!, t = tur(d)
                VStack(spacing: 3) { Text(d.formatted(.dateTime.weekday(.narrow))).font(yz(12)).foregroundStyle(i == 0 ? .white : .white.opacity(0.6)); Image(systemName: t.simge).font(yz(11)).foregroundStyle(t == .gece ? .white : .black).frame(width: 23 * olcek, height: 23 * olcek).background(t.renk.gradient, in: Circle()).overlay { if i == 0 { Circle().stroke(.white, lineWidth: 1.5).padding(-2) } } }.frame(maxWidth: .infinity)
            } }
            HStack(spacing: 6) {
                Image(systemName: "calendar").foregroundStyle(.green)
                Text(izin == 0 ? L("Bugün izinlisin", "You are off today") : L("İzne \(izin) gün", izin == 1 ? "1 day to day off" : "\(izin) days to day off")); Spacer(minLength: 0)
                if let x = sonraki { (Text(Image(systemName: "clock")) + Text(" " + kisa(x.0, n))).monospacedDigit().foregroundStyle(.white.opacity(0.7)) }
            }.font(yz(14, .medium)).lineLimit(1).minimumScaleFactor(0.7).padding(.horizontal, 12).frame(height: 36 * olcek).cam(Capsule())
        }
    }
}
/// 24 saatlik küçük kadran: öğle üstte, gece yarısı altta
struct Kadran: View {
    var bas: Double?; var uzun: Double; var simdi: Double; var renk: Color
    var body: some View {
        GeometryReader { g in let k: CGFloat = 7, r = g.size.width / 2 - k / 2, a = (simdi * 15 + 90) * .pi / 180
            ZStack {
                Circle().stroke(.white.opacity(0.18), lineWidth: k).padding(k / 2)
                if let s = bas { Circle().trim(from: 0, to: max(0.02, min(1, uzun / 24 - 0.03))).stroke(renk.gradient, style: StrokeStyle(lineWidth: k, lineCap: .round)).rotationEffect(.degrees((s + 0.36) * 15 + 90)).padding(k / 2) }
                Circle().fill(.white).frame(width: 10, height: 10).overlay(Circle().stroke(.black, lineWidth: 2)).position(x: g.size.width / 2 + cos(a) * r, y: g.size.height / 2 + sin(a) * r)
            }
        }
    }
}
