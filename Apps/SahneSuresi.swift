import SwiftUI
// Sunum temposu: her bölüm için bileği dürten sessiz yardımcı
struct Konusma: Codable { var bolum: [Bolum] = [Bolum(ad: L("Giriş", "Intro"), dk: 2), Bolum(ad: L("Ana konu", "Main point"), dk: 6), Bolum(ad: L("Örnek", "Example"), dk: 4), Bolum(ad: L("Kapanış", "Closing"), dk: 2)]; var bas: Date? }
struct Bolum: Codable, Identifiable { var id = UUID(); var ad: String; var dk: Int }
@main struct SahneApp: App { var body: some Scene { WindowGroup { NavigationStack { SahneView() } } } }
struct SahneView: View {
    @StateObject var k = Kasa("konusma", Konusma(), demo: { var x = Konusma(); x.bas = Date().addingTimeInterval(-325); return x }())
    var top: Int { k.v.bolum.reduce(0) { $0 + $1.dk } }
    var body: some View {
        if let b = k.v.bas { calisan(b) } else {
            List {
                Button(L("Başla · \(top) dk", "Start · \(top) min")) { basla() }.buttonStyle(Dolgun(renk: .yellow)).listRowBackground(Color.clear)
                ForEach($k.v.bolum) { $x in Stepper(value: $x.dk, in: 1...60) { VStack { Text(x.ad).font(.footnote.bold()); Text(L("\(x.dk) dk", "\(x.dk) min")).foregroundStyle(.yellow) } } }.onDelete { k.v.bolum.remove(atOffsets: $0) }
                Button(L("Bölüm ekle", "Add section")) { k.v.bolum.append(Bolum(ad: L("Bölüm \(k.v.bolum.count + 1)", "Section \(k.v.bolum.count + 1)"), dk: 3)); tap() }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.navigationTitle(L("Sahne Süresi", "Stage Pace")).onAppear { Haber.izin() }
        }
    }
    func calisan(_ b: Date) -> some View {
        TimelineView(.periodic(from: b, by: 1)) { c in
            let s = Int(c.date.timeIntervalSince(b)), d = durum(s), fazla = s - top * 60
            VStack(spacing: 4) {
                ZStack {
                    Halka(oran: d.oran, renk: fazla > 0 ? .red : d.kalan < 30 ? .orange : .yellow, kalin: 12)
                    VStack(spacing: 0) { Text(fazla > 0 ? L("SÜRE DOLDU", "OVER TIME") : d.ad).font(.system(size: 14, weight: .bold, design: .rounded)).lineLimit(1).minimumScaleFactor(0.6).frame(maxWidth: 88); Text(fazla > 0 ? "+" + dk(fazla) : dk(d.kalan)).font(.system(size: 36, weight: .black, design: .rounded).monospacedDigit()) }
                }
                HStack(spacing: 5) { ForEach(Array(k.v.bolum.enumerated()), id: \.element.id) { i, _ in Capsule().fill(i < d.i ? .yellow : i == d.i ? .white : .white.opacity(0.25)).frame(height: 6) } }.padding(.horizontal, 10)
                HStack { Text(L("Toplam ", "Total ") + dk(top * 60 - s)).font(.system(.footnote, design: .rounded).bold()).monospacedDigit().foregroundStyle(.secondary).frame(maxWidth: .infinity); Button(L("Bitir", "End")) { k.v.bas = nil; Haber.sil("bol"); tap(.stop) }.buttonStyle(Kucuk()) }
            }
        }.padding(.horizontal, 10).padding(.bottom, 8).ignoresSafeArea(.container, edges: .bottom)
    }
    func durum(_ s: Int) -> (i: Int, ad: String, kalan: Int, oran: Double) { var t = 0; for (i, x) in k.v.bolum.enumerated() { let e = t + x.dk * 60; if s < e { return (i, x.ad, e - s, Double(e - s) / Double(x.dk * 60)) }; t = e }; return (k.v.bolum.count, "", 0, 1) }
    func basla() { k.v.bas = Date(); tap(.start); var t = 0; for (i, x) in k.v.bolum.enumerated() { t += x.dk * 60; let son = i == k.v.bolum.count - 1; if x.dk > 1 { Haber.kur("bol\(i)y", x.ad, L("30 saniye kaldı", "30 seconds left"), Double(t - 30)) }; Haber.kur("bol\(i)", son ? L("Süre doldu", "Time is up") : k.v.bolum[i + 1].ad, son ? L("Toparla", "Wrap up") : L("Sıradaki bölüme geç", "Move to the next section"), Double(t)) } }
}
