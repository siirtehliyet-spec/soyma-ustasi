import SwiftUI
// Halı saha: skor, goller, kaleci değişim sırası
struct Mac: Codable { var a = 0; var b = 0; var bas: Date?; var gecen = 0; var goller: [Gol] = []; var oyuncu = 6; var kaleci = 0; var sure = 8; var sonDeg = 0 }
struct Gol: Codable, Identifiable { var id = UUID(); var biz: Bool; var dk: Int }
@main struct SahaRotaApp: App { var body: some Scene { WindowGroup { NavigationStack { SahaView() } } } }
struct SahaView: View {
    @StateObject var k = Kasa("mac", Mac(), demo: Mac(a: 4, b: 3, bas: Date().addingTimeInterval(-1475), goller: [Gol(biz: true, dk: 3), Gol(biz: false, dk: 9), Gol(biz: true, dk: 12), Gol(biz: true, dk: 17), Gol(biz: false, dk: 19), Gol(biz: false, dk: 21), Gol(biz: true, dk: 24)], kaleci: 2, sonDeg: 1140))
    @State var sy = demoSayfa
    func sn(_ n: Date) -> Int { k.v.gecen + (k.v.bas.map { Int(n.timeIntervalSince($0)) } ?? 0) }
    func kur() { Haber.sil("kal"); guard k.v.bas != nil else { return }; let kalan = k.v.sonDeg + k.v.sure * 60 - sn(Date()); Haber.kur("kal1", L("Kaleci değişsin", "Swap keeper"), L("Sıradaki: Oyuncu \((k.v.kaleci + 1) % k.v.oyuncu + 1)", "Next: Player \((k.v.kaleci + 1) % k.v.oyuncu + 1)"), TimeInterval(kalan)) }
    func gol(_ biz: Bool) { if biz { k.v.a += 1 } else { k.v.b += 1 }; k.v.goller.append(Gol(biz: biz, dk: sn(Date()) / 60 + 1)); tap(.success) }
    var body: some View {
        TabView(selection: $sy) {
            TimelineView(.periodic(from: .now, by: 1)) { c in mac(sn(c.date)) }
                .containerBackground(for: .tabView) { Saha() }.tag(0)
            List {
                Section(L("Goller", "Goals")) { ForEach(k.v.goller.reversed()) { g in HStack { Circle().fill(g.biz ? .green : .red).frame(width: 10); Text(g.biz ? L("Biz", "Us") : L("Rakip", "Them")); Spacer(); Text("\(g.dk)'").bold() } } }
                if !k.v.goller.isEmpty { Button(L("Son golü geri al", "Undo last goal")) { if let g = k.v.goller.popLast() { if g.biz { k.v.a -= 1 } else { k.v.b -= 1 }; tap(.retry) } } }
            }.containerBackground(rgb(0.02, 0.24, 0.13).gradient, for: .tabView).tag(1)
            Form {
                Ayar(L("\(k.v.oyuncu) oyuncu", "\(k.v.oyuncu) players"), value: $k.v.oyuncu, in: 4...14)
                Ayar(L("Kaleci: \(k.v.sure) dk", "Keeper: \(k.v.sure) min"), value: $k.v.sure, in: 2...20)
                Button(L("Yeni maç", "New match"), role: .destructive) { let o = k.v; k.v = Mac(oyuncu: o.oyuncu, sure: o.sure); Haber.sil("kal"); tap(.stop) }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.containerBackground(rgb(0.02, 0.24, 0.13).gradient, for: .tabView).tag(2)
        }.tabViewStyle(.verticalPage).onAppear { Haber.izin() }
    }
    func oynat() { if k.v.bas == nil { k.v.bas = Date(); tap(.start) } else { k.v.gecen = sn(Date()); k.v.bas = nil; tap(.stop) }; kur() }
    func degis() { k.v.kaleci = (k.v.kaleci + 1) % k.v.oyuncu; k.v.sonDeg = sn(Date()); tap(.directionUp); kur() }
    func mac(_ s: Int) -> some View {
        let toplam = k.v.sure * 60, kalan = k.v.sonDeg + toplam - s
        return GeometryReader { g in
            let w = g.size.width, orta = w * 0.31
            VStack(spacing: 6) {
                ZStack {
                    HStack(spacing: orta) {
                        skor(L("BİZ", "US"), k.v.a, w) { gol(true) }
                        skor(L("RAKİP", "THEM"), k.v.b, w) { gol(false) }
                    }
                    Button { oynat() } label: {
                        VStack(spacing: 1) {
                            Image(systemName: k.v.bas == nil ? "play.fill" : "pause.fill").font(yz(orta * 0.2)).foregroundStyle(rgb(0.75, 1, 0.45))
                            Text(dk(s)).font(yz(orta * 0.27, .heavy, .default, .compressed)).monospacedDigit().foregroundStyle(.white)
                        }.frame(width: orta, height: orta).background(rgb(0.01, 0.12, 0.07), in: Circle()).overlay(Circle().stroke(.white.opacity(0.75), lineWidth: 2))
                    }.buttonStyle(Bas())
                }.frame(maxHeight: .infinity)
                Button { degis() } label: { kaleci(kalan, toplam) }.buttonStyle(Bas())
            }
        }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom)
    }
    func skor(_ ad: String, _ n: Int, _ w: CGFloat, _ f: @escaping () -> Void) -> some View {
        Button(action: f) {
            VStack(spacing: -w * 0.03) {
                Text(ad).font(yz(w * 0.07, .heavy, .default, .condensed)).foregroundStyle(.white.opacity(0.85)).lineLimit(1).minimumScaleFactor(0.7)
                Text("\(n)").font(yz(w * 0.42, .black, .default, .compressed)).foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.5).contentTransition(.numericText())
            }.frame(maxWidth: .infinity, maxHeight: .infinity)
        }.buttonStyle(Bas())
    }
    func kaleci(_ kalan: Int, _ toplam: Int) -> some View {
        let gec = kalan <= 0, oran = gec ? 1 : 1 - Double(kalan) / Double(max(1, toplam)), sari = rgb(1, 0.84, 0.2)
        return HStack(spacing: 6) {
            Image(systemName: "hand.raised.fill"); Text(L("Kaleci \(k.v.kaleci + 1)", "Keeper \(k.v.kaleci + 1)")).lineLimit(1).minimumScaleFactor(0.7)
            Spacer(minLength: 2); Text(gec ? L("DEĞİŞ", "SWAP") : dk(kalan)).monospacedDigit().foregroundStyle(gec ? .white : sari)
        }.font(yz(15.5 * olcek, .bold, .default, .condensed)).foregroundStyle(.white).padding(.horizontal, 14 * olcek).frame(height: 38 * olcek)
            .background { GeometryReader { g in ZStack(alignment: .leading) { Color.black.opacity(0.55); (gec ? Color.red : sari.opacity(0.35)).frame(width: g.size.width * oran) } } }.clipShape(Capsule())
    }
}
/// Kuş bakışı saha: biçilmiş çim şeritleri, orta çizgi ve ceza sahaları
struct Saha: View {
    var body: some View {
        Canvas { c, b in
            let w = b.width, h = b.height, n = 8
            for i in 0..<n {
                let sol = i < n / 2, tek = i % 2 == 0
                let r = sol ? (tek ? rgb(0.07, 0.50, 0.23) : rgb(0.06, 0.44, 0.20)) : (tek ? rgb(0.05, 0.27, 0.19) : rgb(0.04, 0.23, 0.17))
                c.fill(Path(CGRect(x: w / CGFloat(n) * CGFloat(i), y: 0, width: w / CGFloat(n) + 1, height: h)), with: .color(r))
            }
            var y = Path(); y.move(to: CGPoint(x: w / 2, y: 0)); y.addLine(to: CGPoint(x: w / 2, y: h))
            y.addRect(CGRect(x: -4, y: h * 0.26, width: w * 0.13, height: h * 0.42)); y.addRect(CGRect(x: w * 0.87 + 4, y: h * 0.26, width: w * 0.13, height: h * 0.42))
            c.stroke(y, with: .color(.white.opacity(0.28)), lineWidth: 2)
        }
    }
}
