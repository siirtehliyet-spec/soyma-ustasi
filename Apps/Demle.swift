import SwiftUI
// Demleme rehberi: oran ve adım adım dökme
struct Tarif: Identifiable, Hashable { let id: String; let ad: String; let simge: String; let gr: Double; let oran: Double; let isi: Int; let adim: [Adim]; var renk: Color { id == "cay" ? rgb(0.66, 0.16, 0.05) : rgb(0.43, 0.23, 0.11) } }
let krem = rgb(1, 0.86, 0.66)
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
    var body: some View { NavigationStack(path: $yol) { List { ForEach(tarifler) { t in NavigationLink(value: t) { HStack { Image(systemName: t.simge).font(.system(size: 17, weight: .bold)).foregroundStyle(krem).frame(width: 34, height: 34).background(t.renk, in: Circle()); VStack(alignment: .leading) { Text(t.ad).font(yz(17, .semibold, .serif)).lineLimit(1).minimumScaleFactor(0.7); Text("1:\(Int(t.oran)) · \(t.isi)°C · \(dk(t.adim.reduce(0) { $0 + $1.sn }))").font(.caption2).foregroundStyle(.secondary) } } } }; NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() } }.navigationTitle(L("Demle", "Brew Steps")).containerBackground(rgb(0.30, 0.17, 0.08).gradient, for: .navigation).navigationDestination(for: Tarif.self) { DemleEkran(t: $0, gr: $0.gr) } }.onAppear { Haber.izin() } }
}
struct DemleEkran: View {
    let t: Tarif; @State var gr: Double; @State var bas: Date? = isDemo && demoSayfa == 0 ? Date().addingTimeInterval(-62) : nil; @FocusState var f: Bool; @Environment(\.isLuminanceReduced) var kisik
    var su: Double { gr * t.oran }
    func hal(_ s: Int) -> (Int, Int)? { var x = 0; for (i, a) in t.adim.enumerated() { if s < x + a.sn { return (i, x + a.sn - s) }; x += a.sn }; return nil }
    /// O anda kaptaki su payı: döküş adımlarında yavaşça artar
    func pay(_ s: Double) -> Double { var x = 0.0, once = 0.0; for a in t.adim { let n = Double(a.sn); if s < x + n { return once + (a.su - once) * max(0, (s - x) / n) }; x += n; once = a.su }; return 1 }
    var body: some View {
        Group { if let b = bas {
            TimelineView(.periodic(from: b, by: 1)) { c in
                let s = Int(c.date.timeIntervalSince(b)), h = hal(s)
                adimlar(h, pay(Double(s))).frame(maxWidth: .infinity, maxHeight: .infinity).onChange(of: h?.0 ?? 99) { _, _ in tap(.notification) }
            }.containerBackground(for: .navigation) { TimelineView(.animation(minimumInterval: 1 / 15, paused: kisik)) { c in Surahi(pay: pay(c.date.timeIntervalSince(b)), zaman: c.date.timeIntervalSinceReferenceDate, renk: t.renk, cizgi: cizgiler) } }
        } else {
            VStack(spacing: 4) {
                Text(L("\(Int(gr)) g", "\(Int(gr)) g")).font(yz(56, .bold, .serif)).foregroundStyle(krem).minimumScaleFactor(0.6).lineLimit(1).focusable().focused($f).digitalCrownRotation($gr, from: 5, through: 80, by: 1, sensitivity: .low, isHapticFeedbackEnabled: true)
                HStack(spacing: 12) { Label("\(Int(su.rounded())) g", systemImage: "drop.fill"); Label("\(t.isi)°", systemImage: "thermometer.medium") }.font(yz(17, .semibold)).labelStyle(.titleAndIcon)
                Spacer(minLength: 0); Button(L("Başla", "Start")) { basla() }.buttonStyle(Dolgun(renk: krem, yazi: rgb(0.25, 0.12, 0.04)))
            }.padding(.horizontal, 12).padding(.bottom, 8).onAppear { f = true }
                .containerBackground(for: .navigation) { Surahi(pay: 0.12 + min(1, gr / 80) * 0.6, zaman: 0, renk: t.renk, cizgi: []) }
        } }.navigationTitle(t.ad).onDisappear { Haber.sil("dem") }
    }
    var cizgiler: [(Double, String)] { var l: [(Double, String)] = []; for a in t.adim where l.last?.0 != a.su { l.append((a.su, "\(Int((su * a.su).rounded()))")) }; return l }
    @ViewBuilder func adimlar(_ h: (Int, Int)?, _ p: Double) -> some View {
        if let (i, kalan) = h { let a = t.adim[i], once = i > 0 ? t.adim[i - 1].su : 0
            VStack(spacing: 0) {
                Text(a.ad).font(yz(19 * olcek, .semibold, .serif)).lineLimit(1).minimumScaleFactor(0.6)
                Text(dk(kalan)).font(yz(66 * olcek, .bold, .default, .compressed)).monospacedDigit().foregroundStyle(krem).frame(height: 60 * olcek)
                if a.su > once { Label("\(Int((su * p).rounded())) / \(Int((su * a.su).rounded())) g", systemImage: "drop.fill").font(yz(17 * olcek, .bold)).monospacedDigit() }
                Spacer(minLength: 0)
                Text(i + 1 < t.adim.count ? L("Sırada: \(t.adim[i + 1].ad)", "Next: \(t.adim[i + 1].ad)") : L("Son adım", "Last step")).font(yz(14 * olcek, .medium)).foregroundStyle(.white.opacity(0.85)).lineLimit(1).minimumScaleFactor(0.7)
            }.padding(.leading, 22 * olcek).shadow(color: .black.opacity(0.45), radius: 3)
        } else { VStack(spacing: 8) { Image(systemName: "cup.and.saucer.fill").font(.system(size: 46)).foregroundStyle(krem); Text(L("Afiyet olsun", "Enjoy")).font(yz(23, .semibold, .serif)); Button(L("Tekrar", "Again")) { bas = nil }.buttonStyle(Kucuk()).frame(width: 110) } }
    }
    func basla() { bas = Date(); tap(.start); var x = 0; for (i, a) in t.adim.enumerated() { x += a.sn; let sn = i == t.adim.count - 1; Haber.kur("dem\(i)", sn ? L("Hazır", "Ready") : t.adim[i + 1].ad, sn ? L("Afiyet olsun", "Enjoy") : "\(Int((gr * t.oran * t.adim[i + 1].su).rounded())) g", Double(x)) } }
}
/// Ekranın kendisi ölçekli sürahi: sıvı yükselir, çizgiler hedef gramları gösterir
struct Surahi: View {
    var pay: Double; var zaman: Double; var renk: Color; var cizgi: [(Double, String)]
    var body: some View {
        Canvas { c, b in
            let w = b.width, h = b.height, alt = h * 0.97, boy = h * 0.70
            func y(_ p: Double) -> CGFloat { alt - boy * CGFloat(min(1, max(0, p))) }
            c.fill(Path(CGRect(origin: .zero, size: b)), with: .linearGradient(Gradient(colors: [rgb(0.10, 0.07, 0.06), rgb(0.17, 0.11, 0.08)]), startPoint: .zero, endPoint: CGPoint(x: 0, y: h)))
            func dalga(_ kay: CGFloat, _ faz: Double) -> Path {
                var p = Path(); let s = y(pay) + kay; p.move(to: CGPoint(x: 0, y: h)); var x: CGFloat = 0
                while x <= w + 4 { p.addLine(to: CGPoint(x: x, y: s + CGFloat(sin(Double(x / w) * 7 + zaman * 1.6 + faz)) * 3.5)); x += 4 }
                p.addLine(to: CGPoint(x: w + 4, y: h)); p.closeSubpath(); return p
            }
            c.fill(dalga(-5, 1.8), with: .color(krem.opacity(0.55)))
            c.fill(dalga(0, 0), with: .linearGradient(Gradient(colors: [renk, renk.opacity(0.75)]), startPoint: CGPoint(x: 0, y: y(pay)), endPoint: CGPoint(x: 0, y: h)))
            if !cizgi.isEmpty { for j in 1...10 { var p = Path(); let q = y(Double(j) / 10); p.move(to: CGPoint(x: 0, y: q)); p.addLine(to: CGPoint(x: 7, y: q)); c.stroke(p, with: .color(.white.opacity(0.3)), lineWidth: 1.5) } }
            for (s, ad) in cizgi { var p = Path(); let q = y(s); p.move(to: CGPoint(x: 0, y: q)); p.addLine(to: CGPoint(x: 15, y: q)); c.stroke(p, with: .color(krem), lineWidth: 2.5); c.draw(Text(ad).font(yz(11 * olcek, .bold)).foregroundColor(krem), at: CGPoint(x: 18, y: q), anchor: .leading) }
        }
    }
}
