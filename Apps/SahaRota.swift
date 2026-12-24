import SwiftUI
// Halı saha: skor, goller, kaleci değişim sırası
struct Mac: Codable { var a = 0; var b = 0; var bas: Date?; var gecen = 0; var goller: [Gol] = []; var oyuncu = 6; var kaleci = 0; var sure = 8; var sonDeg = 0 }
struct Gol: Codable, Identifiable { var id = UUID(); var biz: Bool; var dk: Int }
@main struct SahaRotaApp: App { var body: some Scene { WindowGroup { NavigationStack { SahaView() } } } }
struct SahaView: View {
    @StateObject var k = Kasa("mac", Mac(), demo: Mac(a: 4, b: 3, bas: Date().addingTimeInterval(-1475), goller: [Gol(biz: true, dk: 3), Gol(biz: false, dk: 9), Gol(biz: true, dk: 12), Gol(biz: true, dk: 17), Gol(biz: false, dk: 19), Gol(biz: false, dk: 21), Gol(biz: true, dk: 24)], kaleci: 2, sonDeg: 1140))
    func sn(_ n: Date) -> Int { k.v.gecen + (k.v.bas.map { Int(n.timeIntervalSince($0)) } ?? 0) }
    func kur() { Haber.sil("kal"); guard k.v.bas != nil else { return }; let kalan = k.v.sonDeg + k.v.sure * 60 - sn(Date()); Haber.kur("kal1", L("Kaleci değişsin", "Swap keeper"), L("Sıradaki: Oyuncu \((k.v.kaleci + 1) % k.v.oyuncu + 1)", "Next: Player \((k.v.kaleci + 1) % k.v.oyuncu + 1)"), TimeInterval(kalan)) }
    func gol(_ biz: Bool) { if biz { k.v.a += 1 } else { k.v.b += 1 }; k.v.goller.append(Gol(biz: biz, dk: sn(Date()) / 60 + 1)); tap(.success) }
    var body: some View {
        TabView {
            TimelineView(.periodic(from: .now, by: 1)) { c in
                let s = sn(c.date), kalan = k.v.sonDeg + k.v.sure * 60 - s
                VStack(spacing: 6) {
                    HStack { Button { oynat() } label: { Label(dk(s), systemImage: k.v.bas == nil ? "play.fill" : "pause.fill").font(.system(.title3, design: .rounded).monospacedDigit().bold()) }.buttonStyle(.plain).foregroundStyle(.green); Spacer() }
                    HStack(spacing: 6) {
                        kutu(L("BİZ", "US"), k.v.a, .green) { gol(true) }
                        kutu(L("RAKİP", "THEM"), k.v.b, .red) { gol(false) }
                    }
                    Button { degis() } label: {
                        HStack { Image(systemName: "hand.raised.fill"); Text(L("Kaleci \(k.v.kaleci + 1)", "Keeper \(k.v.kaleci + 1)")); Spacer(); Text(kalan > 0 ? dk(kalan) : L("DEĞİŞ", "SWAP")).monospacedDigit().foregroundStyle(kalan > 0 ? .yellow : .red) }
                            .font(.system(.footnote, design: .rounded).bold()).padding(.horizontal, 12).frame(minHeight: 34).background(.white.opacity(0.14), in: Capsule())
                    }.buttonStyle(.plain)
                }.padding(.horizontal, 4)
            }
            List {
                Section(L("Goller", "Goals")) { ForEach(k.v.goller.reversed()) { g in HStack { Circle().fill(g.biz ? .green : .red).frame(width: 10); Text(g.biz ? L("Biz", "Us") : L("Rakip", "Them")); Spacer(); Text("\(g.dk)'").bold() } } }
                if !k.v.goller.isEmpty { Button(L("Son golü geri al", "Undo last goal")) { if let g = k.v.goller.popLast() { if g.biz { k.v.a -= 1 } else { k.v.b -= 1 }; tap(.retry) } } }
            }
            Form {
                Stepper(L("\(k.v.oyuncu) oyuncu", "\(k.v.oyuncu) players"), value: $k.v.oyuncu, in: 4...14)
                Stepper(L("Kaleci: \(k.v.sure) dk", "Keeper: \(k.v.sure) min"), value: $k.v.sure, in: 2...20)
                Button(L("Yeni maç", "New match"), role: .destructive) { let o = k.v; k.v = Mac(oyuncu: o.oyuncu, sure: o.sure); Haber.sil("kal"); tap(.stop) }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }
        }.tabViewStyle(.verticalPage).onAppear { Haber.izin() }
    }
    func oynat() { if k.v.bas == nil { k.v.bas = Date(); tap(.start) } else { k.v.gecen = sn(Date()); k.v.bas = nil; tap(.stop) }; kur() }
    func degis() { k.v.kaleci = (k.v.kaleci + 1) % k.v.oyuncu; k.v.sonDeg = sn(Date()); tap(.directionUp); kur() }
    func kutu(_ ad: String, _ n: Int, _ r: Color, _ f: @escaping () -> Void) -> some View {
        Button(action: f) { VStack(spacing: -4) { Text(ad).font(.system(size: 12, weight: .heavy, design: .rounded)).opacity(0.75); Text("\(n)").font(.system(size: 50, weight: .black, design: .rounded)).minimumScaleFactor(0.6) }.frame(maxWidth: .infinity, maxHeight: .infinity).background(r.gradient.opacity(0.85), in: RoundedRectangle(cornerRadius: 18)) }.buttonStyle(.plain)
    }
}
