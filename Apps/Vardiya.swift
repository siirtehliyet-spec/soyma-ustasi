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
            TimelineView(.periodic(from: .now, by: 30)) { c in bugun(c.date) }.padding(.horizontal, 6).padding(.bottom, 8).ignoresSafeArea(.container, edges: .bottom)
                .containerBackground(for: .tabView) { RadialGradient(colors: [tur(Date()).renk.opacity(0.42), .black], center: .topLeading, startRadius: 10, endRadius: 260) }.tag(0)
            List { ForEach(0..<42, id: \.self) { i in let d = cal.date(byAdding: .day, value: i, to: Date())!, t = tur(d); HStack { Text(d.formatted(.dateTime.day().month(.abbreviated).weekday(.abbreviated))).font(.footnote); Spacer(); Text(t.ad).font(.footnote.bold()).foregroundStyle(t.renk) }.listRowBackground(RoundedRectangle(cornerRadius: 12).fill(t.renk.opacity(0.2))) } }.tag(1)
            List {
                Section(L("Döngü (dokun, değiştir)", "Pattern (tap to change)")) { ForEach(Array(k.v.kalip.enumerated()), id: \.offset) { i, t in Button { let a = Tur.allCases; k.v.kalip[i] = a[(a.firstIndex(of: t)! + 1) % a.count]; tap() } label: { HStack { Text(L("\(i + 1). gün", "Day \(i + 1)")); Spacer(); Label(t.ad, systemImage: t.simge).foregroundStyle(t.renk) } } }.onDelete { k.v.kalip.remove(atOffsets: $0) }; Button(L("Gün ekle", "Add day")) { k.v.kalip.append(.izin) } }
                Button(L("Döngü bugün başlıyor", "Pattern starts today")) { k.v.bas = cal.startOfDay(for: Date()); tap(.success) }
                Stepper(L("Süre \(k.v.uzun) saat", "\(k.v.uzun) h shifts"), value: $k.v.uzun, in: 4...24); Stepper(L("Gündüz \(k.v.bas1):00", "Day \(k.v.bas1):00"), value: $k.v.bas1, in: 0...23); Stepper(L("Akşam \(k.v.bas2):00", "Evening \(k.v.bas2):00"), value: $k.v.bas2, in: 0...23); Stepper(L("Gece \(k.v.bas3):00", "Night \(k.v.bas3):00"), value: $k.v.bas3, in: 0...23)
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.tag(2)
        }.tabViewStyle(.verticalPage)
    }
    func kisa(_ d: Date, _ n: Date) -> String { let m = max(0, Int(d.timeIntervalSince(n) / 60)); return m >= 1440 ? L("\(m / 1440) gün", "\(m / 1440) d") : m >= 60 ? L("\(m / 60) sa \(m % 60) dk", "\(m / 60)h \(m % 60)m") : L("\(m) dk", "\(m) min") }
    func bugun(_ n: Date) -> some View {
        let b = tur(n), s = Double(cal.component(.hour, from: n)) + Double(cal.component(.minute, from: n)) / 60
        return GeometryReader { g in
            let w = g.size.width, cap = min(w * 0.68, g.size.height * 0.74)
            VStack(spacing: 0) {
                HStack(spacing: 4) {
                    ZStack {
                        Kadran(bas: b == .izin ? nil : Double(basS(b)), uzun: Double(k.v.uzun), simdi: s, renk: b.renk)
                        VStack(spacing: 0) {
                            Image(systemName: b.simge).font(.system(size: cap * 0.15)).foregroundStyle(b.renk)
                            Text(b.ad).font(yz(cap * 0.17, .heavy, .default, .condensed)).lineLimit(1).minimumScaleFactor(0.6)
                            if b != .izin { Text(String(format: "%02d–%02d", basS(b), (basS(b) + k.v.uzun) % 24)).font(yz(cap * 0.12, .semibold)).foregroundStyle(.white.opacity(0.75)) }
                        }.frame(width: cap * 0.56)
                    }.frame(width: cap, height: cap)
                    VStack(spacing: -2) {
                        if izin == 0 { Image(systemName: "cup.and.saucer.fill").font(.system(size: w * 0.13)); Text(L("izinli", "day off")).font(yz(w * 0.065, .semibold)).padding(.top, 6) }
                        else { Text(L("izne", "off in")).font(yz(w * 0.065, .semibold)).foregroundStyle(.white.opacity(0.75)); Text("\(izin)").font(yz(w * 0.27, .black, .default, .compressed)); Text(L("gün", izin == 1 ? "day" : "days")).font(yz(w * 0.065, .semibold)).foregroundStyle(.white.opacity(0.75)) }
                    }.foregroundStyle(rgb(0.45, 0.95, 0.55)).frame(maxWidth: .infinity)
                }
                Spacer(minLength: 2)
                HStack(spacing: 3) { ForEach(0..<7, id: \.self) { i in let d = cal.date(byAdding: .day, value: i, to: n)!, t = tur(d)
                    VStack(spacing: 1) { Text(d.formatted(.dateTime.weekday(.narrow))).font(yz(w * 0.055, .bold)).foregroundStyle(.white.opacity(i == 0 ? 1 : 0.6)); Image(systemName: t.simge).font(.system(size: w * 0.06)).foregroundStyle(t == .gece ? .white : .black).frame(maxWidth: .infinity).frame(height: w * 0.115).background(t.renk, in: RoundedRectangle(cornerRadius: 7)).overlay { if i == 0 { RoundedRectangle(cornerRadius: 7).stroke(.white, lineWidth: 1.5) } } }
                } }.padding(.horizontal, 6)
                if let x = sonraki { Text(L("\(x.1.ad) \(kisa(x.0, n)) sonra", "\(x.1.ad) in \(kisa(x.0, n))")).font(yz(w * 0.065, .medium)).foregroundStyle(.white.opacity(0.85)).lineLimit(1).minimumScaleFactor(0.7).padding(.top, 3) }
            }
        }
    }
}
/// 24 saatlik kadran: öğle üstte, gece yarısı altta
struct Kadran: View {
    var bas: Double?; var uzun: Double; var simdi: Double; var renk: Color
    var body: some View {
        Canvas { c, b in
            let r = min(b.width, b.height) / 2, m = CGPoint(x: b.width / 2, y: b.height / 2), k = r * 0.2
            func der(_ s: Double) -> Double { s * 15 + 90 }
            func yay(_ x: Double, _ y: Double) -> Path { var p = Path(); p.addArc(center: m, radius: r - k / 2, startAngle: .degrees(der(x)), endAngle: .degrees(der(y)), clockwise: false); return p }
            c.stroke(yay(6, 20), with: .color(.white.opacity(0.17)), lineWidth: k); c.stroke(yay(20, 30), with: .color(rgb(0.25, 0.25, 0.55).opacity(0.65)), lineWidth: k)
            if let s = bas { c.stroke(yay(s + 0.35, s + max(1, uzun) - 0.35), with: .color(renk), style: StrokeStyle(lineWidth: k, lineCap: .round)) }
            for s in 0..<24 { let a = der(Double(s)) * .pi / 180, buyuk = s % 6 == 0, q = r - k - 3, u: CGFloat = buyuk ? 6 : 3; var p = Path(); p.move(to: CGPoint(x: m.x + cos(a) * q, y: m.y + sin(a) * q)); p.addLine(to: CGPoint(x: m.x + cos(a) * (q - u), y: m.y + sin(a) * (q - u))); c.stroke(p, with: .color(.white.opacity(buyuk ? 0.9 : 0.35)), lineWidth: 1.5) }
            let a = der(simdi) * .pi / 180, n = CGPoint(x: m.x + cos(a) * (r - k / 2), y: m.y + sin(a) * (r - k / 2)), q = k * 0.42
            c.fill(Path(ellipseIn: CGRect(x: n.x - q - 2, y: n.y - q - 2, width: q * 2 + 4, height: q * 2 + 4)), with: .color(.black)); c.fill(Path(ellipseIn: CGRect(x: n.x - q, y: n.y - q, width: q * 2, height: q * 2)), with: .color(.white))
        }
    }
}
