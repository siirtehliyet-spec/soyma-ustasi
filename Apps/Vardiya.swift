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
    let cal = Calendar.current
    func tur(_ d: Date) -> Tur { let n = cal.dateComponents([.day], from: k.v.bas, to: cal.startOfDay(for: d)).day ?? 0, c = max(1, k.v.kalip.count); return k.v.kalip.isEmpty ? .izin : k.v.kalip[((n % c) + c) % c] }
    func basS(_ t: Tur) -> Int { switch t { case .gunduz: k.v.bas1; case .aksam: k.v.bas2; case .gece: k.v.bas3; case .izin: 0 } }
    var sonraki: (Date, Tur)? { for i in 0..<60 { let d = cal.date(byAdding: .day, value: i, to: cal.startOfDay(for: Date()))!, t = tur(d); if t == .izin { continue }; let s = cal.date(byAdding: .hour, value: basS(t), to: d)!; if s > Date() { return (s, t) } }; return nil }
    var izin: Int { for i in 0..<60 where tur(cal.date(byAdding: .day, value: i, to: Date())!) == .izin { return i }; return 0 }
    var body: some View {
        TabView {
            TimelineView(.periodic(from: .now, by: 30)) { _ in
                let b = tur(Date())
                VStack(alignment: .leading, spacing: 7) {
                    HStack { VStack(alignment: .leading, spacing: -2) { Text(L("BUGÜN", "TODAY")).font(.system(size: 12, weight: .heavy, design: .rounded)).opacity(0.75); Text(b.ad).font(.system(size: 30, weight: .black, design: .rounded)); if b != .izin { Text(String(format: "%02d:00 – %02d:00", basS(b), (basS(b) + k.v.uzun) % 24)).font(.system(.footnote, design: .rounded).bold()) } }; Spacer(); Image(systemName: b.simge).font(.system(size: 34)) }
                        .padding(12).frame(maxWidth: .infinity).foregroundStyle(b == .gece ? .white : .black).background(b.renk.gradient, in: RoundedRectangle(cornerRadius: 20))
                    if let s = sonraki { HStack { Text(L("Sıradaki", "Next")).foregroundStyle(.secondary); Text(s.1.ad).bold(); Spacer(); Text(s.0, style: .relative).foregroundStyle(s.1.renk).lineLimit(1).minimumScaleFactor(0.6) }.font(.system(.footnote, design: .rounded)) }
                    HStack(spacing: 4) { ForEach(0..<7, id: \.self) { i in let d = cal.date(byAdding: .day, value: i, to: Date())!, t = tur(d); VStack(spacing: 3) { Text(d.formatted(.dateTime.weekday(.narrow))).font(.system(size: 11, weight: .bold)); RoundedRectangle(cornerRadius: 5).fill(t.renk).frame(height: 22) }.opacity(i == 0 ? 1 : 0.85) } }
                    Text(izin == 0 ? L("Bugün izinlisin", "You are off today") : L("İzne \(izin) gün", "\(izin) days to day off")).font(.caption2).foregroundStyle(.green)
                }.padding(.horizontal, 4)
            }
            List { ForEach(0..<42, id: \.self) { i in let d = cal.date(byAdding: .day, value: i, to: Date())!, t = tur(d); HStack { Text(d.formatted(.dateTime.day().month(.abbreviated).weekday(.abbreviated))).font(.footnote); Spacer(); Text(t.ad).font(.footnote.bold()).foregroundStyle(t.renk) } } }
            List {
                Section(L("Döngü (dokun, değiştir)", "Pattern (tap to change)")) { ForEach(Array(k.v.kalip.enumerated()), id: \.offset) { i, t in Button { let a = Tur.allCases; k.v.kalip[i] = a[(a.firstIndex(of: t)! + 1) % a.count]; tap() } label: { HStack { Text(L("\(i + 1). gün", "Day \(i + 1)")); Spacer(); Label(t.ad, systemImage: t.simge).foregroundStyle(t.renk) } } }.onDelete { k.v.kalip.remove(atOffsets: $0) }; Button(L("Gün ekle", "Add day")) { k.v.kalip.append(.izin) } }
                Button(L("Döngü bugün başlıyor", "Pattern starts today")) { k.v.bas = cal.startOfDay(for: Date()); tap(.success) }
                Stepper(L("Süre \(k.v.uzun) saat", "\(k.v.uzun) h shifts"), value: $k.v.uzun, in: 4...24); Stepper(L("Gündüz \(k.v.bas1):00", "Day \(k.v.bas1):00"), value: $k.v.bas1, in: 0...23); Stepper(L("Akşam \(k.v.bas2):00", "Evening \(k.v.bas2):00"), value: $k.v.bas2, in: 0...23); Stepper(L("Gece \(k.v.bas3):00", "Night \(k.v.bas3):00"), value: $k.v.bas3, in: 0...23)
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }
        }.tabViewStyle(.verticalPage)
    }
}
