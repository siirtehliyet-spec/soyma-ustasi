import SwiftUI
// Sunum temposu: her bölüm için bileği dürten sessiz yardımcı
struct Konusma: Codable { var bolum: [Bolum] = [Bolum(ad: L("Giriş", "Intro"), dk: 2), Bolum(ad: L("Ana konu", "Main point"), dk: 6), Bolum(ad: L("Örnek", "Example"), dk: 4), Bolum(ad: L("Kapanış", "Closing"), dk: 2)]; var bas: Date? }
struct Bolum: Codable, Identifiable { var id = UUID(); var ad: String; var dk: Int }
@main struct SahneApp: App { var body: some Scene { WindowGroup { NavigationStack { SahneView() } } } }
struct SahneView: View {
    @StateObject var k = Kasa("konusma", Konusma(), demo: { var x = Konusma(); x.bas = demoSayfa == 0 ? Date().addingTimeInterval(-325) : nil; return x }())
    var top: Int { k.v.bolum.reduce(0) { $0 + $1.dk } }
    var body: some View {
        if let b = k.v.bas { calisan(b) } else {
            List {
                Button(L("Başla · \(top) dk", "Start · \(top) min")) { basla() }.buttonStyle(Dolgun(renk: .yellow)).listRowBackground(Color.clear)
                ForEach($k.v.bolum) { $x in Stepper(value: $x.dk, in: 1...60) { VStack(spacing: 0) { Text(x.ad).font(yz(14)).lineLimit(1).minimumScaleFactor(0.6); Text(L("\(x.dk) dk", "\(x.dk) min")).font(yz(16)).foregroundStyle(.yellow) } } }.onDelete { k.v.bolum.remove(atOffsets: $0) }
                Button(L("Bölüm ekle", "Add section")) { k.v.bolum.append(Bolum(ad: L("Bölüm \(k.v.bolum.count + 1)", "Section \(k.v.bolum.count + 1)"), dk: 3)); tap() }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.baslik(L("Sahne Süresi", "Stage Pace"), .yellow).containerBackground(for: .navigation) { Zemin(renk: .yellow) }.onAppear { Haber.izin(); film([(2, { k.v.bolum[2].dk = 5 }), (4.5, { k.v.bas = Date().addingTimeInterval(-470) })]) }
        }
    }
    func calisan(_ b: Date) -> some View {
        TimelineView(.periodic(from: b, by: 1)) { c in
            let s = Int(c.date.timeIntervalSince(b)), d = durum(s), fazla = s - top * 60
            let renk: Color = fazla > 0 ? .red : d.kalan < 30 ? .orange : .yellow
            ZStack {
                ParcaHalka(b: k.v.bolum.map(\.dk), i: d.i, oran: 1 - d.oran, renk: renk, kalin: 11 * olcek)
                VStack(spacing: 0) {
                    Text(fazla > 0 ? L("Süre doldu", "Over time") : d.ad).font(yz(17)).foregroundStyle(renk).lineLimit(1).minimumScaleFactor(0.6).frame(maxWidth: 104 * olcek)
                    Text(fazla > 0 ? "+" + dk(fazla) : dk(d.kalan)).font(yz(48, .medium)).monospacedDigit().contentTransition(.numericText(countsDown: true))
                    Text(L("Toplam ", "Total ") + dk(top * 60 - s)).font(yz(14, .medium)).monospacedDigit().foregroundStyle(.white.opacity(0.7))
                }
            }.frame(maxWidth: .infinity, maxHeight: .infinity).containerBackground(for: .navigation) { Zemin(renk: renk) }
        }.padding(.bottom, 8).ignoresSafeArea(.container, edges: .bottom)
            .toolbar { ToolbarItem(placement: .topBarLeading) { Button { k.v.bas = nil; Haber.sil("bol"); tap(.stop) } label: { Image(systemName: "xmark") }.accessibilityLabel(L("Bitir", "End")) } }
    }
    func durum(_ s: Int) -> (i: Int, ad: String, kalan: Int, oran: Double) { var t = 0; for (i, x) in k.v.bolum.enumerated() { let e = t + x.dk * 60; if s < e { return (i, x.ad, e - s, Double(e - s) / Double(x.dk * 60)) }; t = e }; return (k.v.bolum.count, "", 0, 1) }
    func basla() { k.v.bas = Date(); tap(.start); var t = 0; for (i, x) in k.v.bolum.enumerated() { t += x.dk * 60; let son = i == k.v.bolum.count - 1; if x.dk > 1 { Haber.kur("bol\(i)y", x.ad, L("30 saniye kaldı", "30 seconds left"), Double(t - 30)) }; Haber.kur("bol\(i)", son ? L("Süre doldu", "Time is up") : k.v.bolum[i + 1].ad, son ? L("Toparla", "Wrap up") : L("Sıradaki bölüme geç", "Move to the next section"), Double(t)) } }
}
