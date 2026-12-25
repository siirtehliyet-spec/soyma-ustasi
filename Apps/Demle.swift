import SwiftUI
// Demleme rehberi: oran ve adım adım dökme
struct Tarif: Identifiable, Hashable { let id: String; let ad: String; let simge: String; let gr: Double; let oran: Double; let isi: Int; let adim: [Adim]; var renk: Color { id == "cay" ? rgb(0.88, 0.28, 0.16) : rgb(0.78, 0.48, 0.26) } }
let krem = rgb(1, 0.86, 0.66), kahve = rgb(0.78, 0.48, 0.26)
struct Adim: Hashable { let ad: String; let sn: Int; let su: Double }
let tarifler = [
    Tarif(id: "v60", ad: "V60", simge: "cone.fill", gr: 15, oran: 16, isi: 93, adim: [Adim(ad: L("Islat", "Bloom"), sn: 45, su: 0.2), Adim(ad: L("1. döküş", "First pour"), sn: 40, su: 0.6), Adim(ad: L("2. döküş", "Second pour"), sn: 35, su: 1), Adim(ad: L("Süzülsün", "Drawdown"), sn: 45, su: 1)]),
    Tarif(id: "fp", ad: "French Press", simge: "cylinder.fill", gr: 30, oran: 15, isi: 94, adim: [Adim(ad: L("Suyu dök", "Pour water"), sn: 30, su: 1), Adim(ad: L("Beklet", "Steep"), sn: 210, su: 1), Adim(ad: L("Bastır", "Press"), sn: 20, su: 1)]),
    Tarif(id: "tr", ad: L("Türk Kahvesi", "Turkish Coffee"), simge: "cup.and.saucer.fill", gr: 7, oran: 10, isi: 70, adim: [Adim(ad: L("Karıştır", "Stir"), sn: 20, su: 1), Adim(ad: L("Kısık ateş", "Low heat"), sn: 150, su: 1), Adim(ad: L("Köpüğü paylaştır", "Share the foam"), sn: 15, su: 1), Adim(ad: L("Telve çöksün", "Let it settle"), sn: 60, su: 1)]),
    Tarif(id: "cay", ad: L("Demlik Çay", "Turkish Tea"), simge: "mug.fill", gr: 20, oran: 25, isi: 98, adim: [Adim(ad: L("Suyu dök", "Pour water"), sn: 30, su: 1), Adim(ad: L("Kısık ateşte demle", "Steep on low heat"), sn: 840, su: 1)]),
    Tarif(id: "cb", ad: "AeroPress", simge: "arrow.down.to.line", gr: 16, oran: 14, isi: 88, adim: [Adim(ad: L("Dök ve karıştır", "Pour and stir"), sn: 30, su: 1), Adim(ad: L("Beklet", "Steep"), sn: 60, su: 1), Adim(ad: L("Yavaşça bastır", "Press slowly"), sn: 30, su: 1)])]
@main struct DemleApp: App { var body: some Scene { WindowGroup { DemleListe() } } }
struct DemleListe: View {
    @State var yol: [Tarif] = isDemo && demoSayfa < 2 ? [tarifler[0]] : []
    var body: some View { NavigationStack(path: $yol) { List { ForEach(tarifler) { t in NavigationLink(value: t) { HStack { Image(systemName: t.simge).font(yz(16)).foregroundStyle(.white).frame(width: 34 * olcek, height: 34 * olcek).background(t.renk.gradient, in: Circle()); VStack(alignment: .leading) { Text(t.ad).font(yz(17)).lineLimit(1).minimumScaleFactor(0.7); Text("1:\(Int(t.oran)) · \(t.isi)°C · \(dk(t.adim.reduce(0) { $0 + $1.sn }))").font(.caption2).foregroundStyle(.secondary) } } } }; NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() } }.baslik(L("Demle", "Brew Steps"), krem).containerBackground(for: .navigation) { Zemin(renk: kahve) }.navigationDestination(for: Tarif.self) { DemleEkran(t: $0, gr: $0.gr) } }.onAppear { Haber.izin() } }
}
struct DemleEkran: View {
    let t: Tarif; @State var gr: Double; @State var bas: Date? = isDemo && demoSayfa == 0 ? Date().addingTimeInterval(-62) : nil; @FocusState var f: Bool
    var su: Double { gr * t.oran }
    func hal(_ s: Int) -> (Int, Int)? { var x = 0; for (i, a) in t.adim.enumerated() { if s < x + a.sn { return (i, x + a.sn - s) }; x += a.sn }; return nil }
    /// O anda kaptaki su payı: döküş adımlarında yavaşça artar
    func pay(_ s: Double) -> Double { var x = 0.0, once = 0.0; for a in t.adim { let n = Double(a.sn); if s < x + n { return once + (a.su - once) * max(0, (s - x) / n) }; x += n; once = a.su }; return 1 }
    var body: some View {
        Group { if let b = bas {
            TimelineView(.periodic(from: b, by: 1)) { c in
                let s = Int(c.date.timeIntervalSince(b)), h = hal(s)
                adimlar(h, pay(Double(s))).frame(maxWidth: .infinity, maxHeight: .infinity).onChange(of: h?.0 ?? 99) { _, _ in tap(.notification) }
            }.padding(.bottom, 8).ignoresSafeArea(.container, edges: .bottom)
        } else {
            VStack(spacing: 2) {
                Spacer(minLength: 0)
                Text("\(Int(gr)) g").font(yz(54, .semibold)).monospacedDigit().minimumScaleFactor(0.6).lineLimit(1).contentTransition(.numericText()).focusable().focused($f).digitalCrownRotation($gr, from: 5, through: 80, by: 1, sensitivity: .low, isHapticFeedbackEnabled: true)
                HStack(spacing: 12) { HStack(spacing: 4) { Image(systemName: "drop.fill").foregroundStyle(.cyan); Text("\(Int(su.rounded())) g") }; HStack(spacing: 3) { Image(systemName: "thermometer.medium").foregroundStyle(.orange); Text("\(t.isi)°C") } }.font(yz(16, .medium))
                Spacer(minLength: 0); Button(L("Başla", "Start")) { basla() }.buttonStyle(Dolgun(renk: t.renk, yazi: .white))
            }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom).onAppear { f = true; film([(2, { gr = 16 }), (2.6, { gr = 17 }), (3.2, { gr = 18 }), (5, { bas = Date().addingTimeInterval(-39) })]) }
        } }.baslik(t.ad, krem).containerBackground(for: .navigation) { Zemin(renk: t.renk) }.onDisappear { Haber.sil("dem") }
    }
    /// Dış halka süre, iç halka dökülen su
    @ViewBuilder func adimlar(_ h: (Int, Int)?, _ p: Double) -> some View {
        if let (i, kalan) = h { let a = t.adim[i], once = i > 0 ? t.adim[i - 1].su : 0
            ZStack {
                Halka(oran: Double(kalan) / Double(a.sn), renk: t.renk, kalin: 10 * olcek)
                Halka(oran: p, renk: .cyan, kalin: 6 * olcek).padding(13 * olcek)
                VStack(spacing: -1) {
                    Text(a.ad).font(yz(14)).foregroundStyle(krem).lineLimit(1).minimumScaleFactor(0.6).frame(maxWidth: 88 * olcek)
                    Text(dk(kalan)).font(yz(40, .medium)).monospacedDigit().contentTransition(.numericText(countsDown: true))
                    if a.su > once { Text("\(Int((su * p).rounded())) / \(Int((su * a.su).rounded())) g").font(yz(14)).monospacedDigit().foregroundStyle(.cyan) }
                    else { Text(i + 1 < t.adim.count ? "→ " + t.adim[i + 1].ad : L("Son adım", "Last step")).font(yz(12, .medium)).foregroundStyle(.white.opacity(0.7)).lineLimit(1).minimumScaleFactor(0.6).frame(maxWidth: 88 * olcek) }
                }
            }
        } else { VStack(spacing: 8) { Image(systemName: "checkmark.circle.fill").font(yz(48)).foregroundStyle(t.renk); Text(L("Afiyet olsun", "Enjoy")).font(yz(21)); Button(L("Tekrar", "Again")) { bas = nil }.buttonStyle(Kucuk()).frame(width: 120) } }
    }
    func basla() { bas = Date(); tap(.start); var x = 0; for (i, a) in t.adim.enumerated() { x += a.sn; let sn = i == t.adim.count - 1; Haber.kur("dem\(i)", sn ? L("Hazır", "Ready") : t.adim[i + 1].ad, sn ? L("Afiyet olsun", "Enjoy") : "\(Int((gr * t.oran * t.adim[i + 1].su).rounded())) g", Double(x)) } }
}
