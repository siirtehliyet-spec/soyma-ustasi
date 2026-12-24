import SwiftUI
// Demleme rehberi: oran ve adım adım dökme
struct Tarif: Identifiable, Hashable { let id: String; let ad: String; let simge: String; let gr: Double; let oran: Double; let isi: Int; let adim: [Adim] }
struct Adim: Hashable { let ad: String; let sn: Int; let su: Double }
let tarifler = [
    Tarif(id: "v60", ad: "V60", simge: "cone.fill", gr: 15, oran: 16, isi: 93, adim: [Adim(ad: L("Islat", "Bloom"), sn: 45, su: 0.2), Adim(ad: L("1. döküş", "First pour"), sn: 40, su: 0.6), Adim(ad: L("2. döküş", "Second pour"), sn: 35, su: 1), Adim(ad: L("Süzülsün", "Drawdown"), sn: 45, su: 1)]),
    Tarif(id: "fp", ad: "French Press", simge: "cylinder.fill", gr: 30, oran: 15, isi: 94, adim: [Adim(ad: L("Suyu dök", "Pour water"), sn: 30, su: 1), Adim(ad: L("Beklet", "Steep"), sn: 210, su: 1), Adim(ad: L("Bastır", "Press"), sn: 20, su: 1)]),
    Tarif(id: "tr", ad: L("Türk Kahvesi", "Turkish Coffee"), simge: "cup.and.saucer.fill", gr: 7, oran: 10, isi: 70, adim: [Adim(ad: L("Karıştır", "Stir"), sn: 20, su: 1), Adim(ad: L("Kısık ateş", "Low heat"), sn: 150, su: 1), Adim(ad: L("Köpüğü paylaştır", "Share the foam"), sn: 15, su: 1), Adim(ad: L("Telve çöksün", "Let it settle"), sn: 60, su: 1)]),
    Tarif(id: "cay", ad: L("Demlik Çay", "Turkish Tea"), simge: "mug.fill", gr: 20, oran: 25, isi: 98, adim: [Adim(ad: L("Suyu dök", "Pour water"), sn: 30, su: 1), Adim(ad: L("Kısık ateşte demle", "Steep on low heat"), sn: 840, su: 1)]),
    Tarif(id: "cb", ad: "AeroPress", simge: "arrow.down.to.line", gr: 16, oran: 14, isi: 88, adim: [Adim(ad: L("Dök ve karıştır", "Pour and stir"), sn: 30, su: 1), Adim(ad: L("Beklet", "Steep"), sn: 60, su: 1), Adim(ad: L("Yavaşça bastır", "Press slowly"), sn: 30, su: 1)])]
@main struct DemleApp: App { var body: some Scene { WindowGroup { DemleListe() } } }
struct DemleListe: View {
    @State var yol: [Tarif] = isDemo ? [tarifler[0]] : []
    var body: some View { NavigationStack(path: $yol) { List { ForEach(tarifler) { t in NavigationLink(value: t) { HStack { Image(systemName: t.simge).foregroundStyle(.brown).frame(width: 28); VStack(alignment: .leading) { Text(t.ad).font(.system(.headline, design: .rounded)); Text("1:\(Int(t.oran)) · \(t.isi)°C · \(dk(t.adim.reduce(0) { $0 + $1.sn }))").font(.caption2).foregroundStyle(.secondary) } } } }; NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() } }.navigationTitle(L("Demle", "Brew Steps")).navigationDestination(for: Tarif.self) { DemleEkran(t: $0, gr: $0.gr) } }.onAppear { Haber.izin() } }
}
struct DemleEkran: View {
    let t: Tarif; @State var gr: Double; @State var bas: Date? = isDemo ? Date().addingTimeInterval(-62) : nil; @State var son = -1; @FocusState var f: Bool
    let krem = Color(red: 0.96, green: 0.80, blue: 0.58)
    func hal(_ s: Int) -> (Int, Int)? { var x = 0; for (i, a) in t.adim.enumerated() { if s < x + a.sn { return (i, x + a.sn - s) }; x += a.sn }; return nil }
    var body: some View {
        Group { if let b = bas { TimelineView(.periodic(from: b, by: 1)) { c in
            let s = Int(c.date.timeIntervalSince(b)), h = hal(s)
            VStack(spacing: 4) {
                if let (i, kalan) = h { let a = t.adim[i]
                    ZStack { Halka(oran: Double(kalan) / Double(a.sn), renk: krem, kalin: 11); VStack(spacing: -1) { Text(a.ad).font(.system(size: 15, weight: .bold, design: .rounded)).lineLimit(1).minimumScaleFactor(0.6).padding(.horizontal, 18); Text(dk(kalan)).font(.system(size: 40, weight: .black, design: .rounded).monospacedDigit()); Label("\(Int((gr * t.oran * a.su).rounded())) g", systemImage: "drop.fill").font(.system(.footnote, design: .rounded).bold()).foregroundStyle(.cyan) } }
                    Text(i + 1 < t.adim.count ? L("Sırada: \(t.adim[i + 1].ad)", "Next: \(t.adim[i + 1].ad)") : L("Son adım", "Last step")).font(.caption2).foregroundStyle(.secondary)
                } else { Image(systemName: "checkmark.circle.fill").font(.system(size: 50)).foregroundStyle(krem); Text(L("Afiyet olsun", "Enjoy")).font(.system(.title3, design: .rounded).bold()); Button(L("Tekrar", "Again")) { bas = nil } }
            }.onChange(of: h?.0 ?? 99) { _, _ in tap(.notification) } }
        } else {
            VStack(spacing: 6) {
                Text("\(Int(gr)) g").font(.system(size: 46, weight: .black, design: .rounded)).foregroundStyle(krem).focusable().focused($f).digitalCrownRotation($gr, from: 5, through: 80, by: 1, sensitivity: .low, isHapticFeedbackEnabled: true)
                HStack { Label("\(Int((gr * t.oran).rounded())) g", systemImage: "drop.fill").foregroundStyle(.cyan); Text("\(t.isi)°C").foregroundStyle(.orange) }.font(.system(.body, design: .rounded).bold())
                Button(L("Başla", "Start")) { basla() }.buttonStyle(Dolgun(renk: krem))
            }.onAppear { f = true } } }.navigationTitle(t.ad).onDisappear { Haber.sil("dem") }
    }
    func basla() { bas = Date(); tap(.start); var x = 0; for (i, a) in t.adim.enumerated() { x += a.sn; let sn = i == t.adim.count - 1; Haber.kur("dem\(i)", sn ? L("Hazır", "Ready") : t.adim[i + 1].ad, sn ? L("Afiyet olsun", "Enjoy") : "\(Int((gr * t.oran * t.adim[i + 1].su).rounded())) g", Double(x)) } }
}
