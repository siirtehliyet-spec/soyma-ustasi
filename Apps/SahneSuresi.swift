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
                ForEach($k.v.bolum) { $x in Stepper(value: $x.dk, in: 1...60) { VStack(spacing: 0) { Text(x.ad).font(yz(14, .semibold, .serif)).lineLimit(1).minimumScaleFactor(0.6); Text(L("\(x.dk) dk", "\(x.dk) min")).font(yz(17, .bold)).foregroundStyle(.yellow) } } }.onDelete { k.v.bolum.remove(atOffsets: $0) }
                Button(L("Bölüm ekle", "Add section")) { k.v.bolum.append(Bolum(ad: L("Bölüm \(k.v.bolum.count + 1)", "Section \(k.v.bolum.count + 1)"), dk: 3)); tap() }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.navigationTitle(L("Sahne Süresi", "Stage Pace")).containerBackground(for: .navigation) { Isik(renk: .yellow) }.onAppear { Haber.izin() }
        }
    }
    func calisan(_ b: Date) -> some View {
        TimelineView(.periodic(from: b, by: 1)) { c in
            let s = Int(c.date.timeIntervalSince(b)), d = durum(s), fazla = s - top * 60
            let renk: Color = fazla > 0 ? .red : d.kalan < 30 ? .orange : rgb(1, 0.83, 0.25)
            GeometryReader { g in
                let r = min(g.size.width, g.size.height)
                ZStack {
                    Bolumler(b: k.v.bolum.map(\.dk), i: d.i, oran: 1 - d.oran, renk: renk, kalin: r * 0.075)
                    VStack(spacing: -r * 0.01) {
                        Text(fazla > 0 ? L("Süre doldu", "Over time") : d.ad).font(yz(r * 0.12, .semibold, .serif)).lineLimit(1).minimumScaleFactor(0.5).frame(maxWidth: r * 0.62)
                        Text(fazla > 0 ? "+" + dk(fazla) : dk(d.kalan)).font(yz(r * 0.32, .bold, .default, .compressed)).monospacedDigit().foregroundStyle(renk)
                        Text(L("toplam ", "total ") + dk(top * 60 - s)).font(yz(r * 0.085, .medium)).monospacedDigit().foregroundStyle(.white.opacity(0.7))
                    }
                }.frame(width: r, height: r).frame(maxWidth: .infinity, maxHeight: .infinity)
            }.containerBackground(for: .navigation) { Isik(renk: renk) }
        }.padding(.bottom, 6).ignoresSafeArea(.container, edges: .bottom)
            .toolbar { ToolbarItem(placement: .topBarLeading) { Button { k.v.bas = nil; Haber.sil("bol"); tap(.stop) } label: { Image(systemName: "xmark") }.accessibilityLabel(L("Bitir", "End")) } }
    }
    func durum(_ s: Int) -> (i: Int, ad: String, kalan: Int, oran: Double) { var t = 0; for (i, x) in k.v.bolum.enumerated() { let e = t + x.dk * 60; if s < e { return (i, x.ad, e - s, Double(e - s) / Double(x.dk * 60)) }; t = e }; return (k.v.bolum.count, "", 0, 1) }
    func basla() { k.v.bas = Date(); tap(.start); var t = 0; for (i, x) in k.v.bolum.enumerated() { t += x.dk * 60; let son = i == k.v.bolum.count - 1; if x.dk > 1 { Haber.kur("bol\(i)y", x.ad, L("30 saniye kaldı", "30 seconds left"), Double(t - 30)) }; Haber.kur("bol\(i)", son ? L("Süre doldu", "Time is up") : k.v.bolum[i + 1].ad, son ? L("Toparla", "Wrap up") : L("Sıradaki bölüme geç", "Move to the next section"), Double(t)) } }
}
/// Her bölüm, süresi kadar uzun bir yay
struct Bolumler: View {
    var b: [Int]; var i: Int; var oran: Double; var renk: Color; var kalin: CGFloat
    var body: some View {
        let t = Double(max(1, b.reduce(0, +)))
        ZStack { ForEach(b.indices, id: \.self) { j in
            let bas = Double(b[..<j].reduce(0, +)) / t, son = bas + Double(b[j]) / t, ar = 0.024
            let x = bas + ar / 2, y = max(bas + ar / 2 + 0.004, son - ar / 2)
            yay(x, y).foregroundStyle(j < i ? renk.opacity(0.55) : .white.opacity(j == i ? 0.3 : 0.17))
            if j == i { yay(x, x + (y - x) * max(0.03, oran)).foregroundStyle(renk) }
        } }.padding(kalin / 2)
    }
    func yay(_ x: Double, _ y: Double) -> some View { Circle().trim(from: x, to: y).stroke(style: StrokeStyle(lineWidth: kalin, lineCap: .round)).rotationEffect(.degrees(-90)) }
}
/// Sahne ışığı
struct Isik: View {
    var renk: Color
    var body: some View {
        GeometryReader { g in let w = g.size.width, h = g.size.height
            ZStack {
                Color.black
                Path { p in p.move(to: CGPoint(x: w * 0.42, y: 0)); p.addLine(to: CGPoint(x: w * 0.58, y: 0)); p.addLine(to: CGPoint(x: w * 1.08, y: h)); p.addLine(to: CGPoint(x: -w * 0.08, y: h)); p.closeSubpath() }
                    .fill(LinearGradient(colors: [renk.opacity(0.42), renk.opacity(0.05)], startPoint: .top, endPoint: .bottom)).blur(radius: 9)
                Ellipse().fill(renk.opacity(0.2)).frame(width: w * 0.95, height: h * 0.14).blur(radius: 8).position(x: w / 2, y: h * 0.96)
            }
        }
    }
}
