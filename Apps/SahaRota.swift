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
                .containerBackground(for: .tabView) { SkorZemin() }.tag(0)
            List {
                Section(L("Goller", "Goals")) { ForEach(k.v.goller.reversed()) { g in HStack { Circle().fill(g.biz ? .green : .blue).frame(width: 10); Text(g.biz ? L("Biz", "Us") : L("Rakip", "Them")); Spacer(); Text("\(g.dk)'").bold() } } }
                if !k.v.goller.isEmpty { Button(L("Son golü geri al", "Undo last goal")) { if let g = k.v.goller.popLast() { if g.biz { k.v.a -= 1 } else { k.v.b -= 1 }; tap(.retry) } } }
            }.containerBackground(for: .tabView) { Zemin(renk: .green) }.tag(1)
            Form {
                Ayar(L("\(k.v.oyuncu) oyuncu", "\(k.v.oyuncu) players"), value: $k.v.oyuncu, in: 4...14)
                Ayar(L("Kaleci: \(k.v.sure) dk", "Keeper: \(k.v.sure) min"), value: $k.v.sure, in: 2...20)
                Button(L("Yeni maç", "New match"), role: .destructive) { let o = k.v; k.v = Mac(oyuncu: o.oyuncu, sure: o.sure); Haber.sil("kal"); tap(.stop) }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.containerBackground(for: .tabView) { Zemin(renk: .green) }.tag(2)
        }.tabViewStyle(.verticalPage).onAppear { Haber.izin(); film([(2.5, { gol(true) }), (5, { gol(false) }), (7.5, { degis() }), (10, { gol(true) }), (12, { k.v.goller = [3, -9, 12, 17, -19, 21, -22, 23, -24, 25].map { Gol(biz: $0 > 0, dk: abs($0)) } }), (12.5, { sy = 1 }), (16, { sy = 2 })]) }
    }
    func oynat() { if k.v.bas == nil { k.v.bas = Date(); tap(.start) } else { k.v.gecen = sn(Date()); k.v.bas = nil; tap(.stop) }; kur() }
    func degis() { k.v.kaleci = (k.v.kaleci + 1) % k.v.oyuncu; k.v.sonDeg = sn(Date()); tap(.directionUp); kur() }
    func mac(_ s: Int) -> some View {
        let toplam = k.v.sure * 60, kalan = k.v.sonDeg + toplam - s
        return VStack(spacing: 4) {
            HStack(spacing: 0) {
                skor(L("Biz", "Us"), k.v.a) { gol(true) }
                skor(L("Rakip", "Them"), k.v.b) { gol(false) }
            }.frame(maxHeight: .infinity)
            HStack(spacing: 8) {
                Button { oynat() } label: { Image(systemName: k.v.bas == nil ? "play.fill" : "pause.fill") }.buttonStyle(Yuvarlak(cap: 46)).accessibilityLabel(L("Süre", "Clock"))
                Button { degis() } label: { kaleci(kalan, toplam) }.buttonStyle(Bas())
            }
        }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom)
            .toolbar { ToolbarItem(placement: .topBarLeading) { Text(dk(s)).font(yz(19, .semibold)).monospacedDigit().foregroundStyle(.white.opacity(k.v.bas == nil ? 0.6 : 1)).fixedSize() } }
    }
    func skor(_ ad: String, _ n: Int, _ f: @escaping () -> Void) -> some View {
        Button(action: f) {
            VStack(spacing: -4) {
                Text(ad).font(yz(16, .medium)).foregroundStyle(.white.opacity(0.8))
                Text("\(n)").font(yz(80, .semibold)).foregroundStyle(.white).monospacedDigit().lineLimit(1).minimumScaleFactor(0.5).contentTransition(.numericText())
            }.frame(maxWidth: .infinity, maxHeight: .infinity)
        }.buttonStyle(Bas()).accessibilityHint(L("Gol ekler", "Adds a goal"))
    }
    func kaleci(_ kalan: Int, _ toplam: Int) -> some View {
        let gec = kalan <= 0
        return HStack(spacing: 8) {
            ZStack { Halka(oran: gec ? 1 : Double(kalan) / Double(max(1, toplam)), renk: gec ? .red : .yellow, kalin: 3.5); Image(systemName: "hand.raised.fill").font(yz(11)) }.frame(width: 30 * olcek, height: 30 * olcek)
            VStack(alignment: .leading, spacing: -2) {
                Text(L("Kaleci \(k.v.kaleci + 1)", "Keeper \(k.v.kaleci + 1)")).font(yz(14)).lineLimit(1).minimumScaleFactor(0.7)
                Text(gec ? L("Değiştir", "Swap now") : dk(kalan)).font(yz(13, .medium)).monospacedDigit().foregroundStyle(gec ? .red : .yellow)
            }
            Spacer(minLength: 0)
        }.foregroundStyle(.white).padding(.horizontal, 8).frame(height: 46 * olcek).cam(Capsule())
    }
}
/// İki takım, iki renk
struct SkorZemin: View {
    var body: some View {
        ZStack { Color.black
            HStack(spacing: 0) { LinearGradient(colors: [rgb(0.10, 0.62, 0.32), rgb(0.03, 0.22, 0.12)], startPoint: .top, endPoint: .bottom); LinearGradient(colors: [rgb(0.20, 0.30, 0.62), rgb(0.06, 0.09, 0.22)], startPoint: .top, endPoint: .bottom) }
            LinearGradient(colors: [.clear, .black.opacity(0.55)], startPoint: .center, endPoint: .bottom) }
    }
}
