import SwiftUI
// Titreşimli metronom: sessiz tempo
struct Tempo: Codable { var bpm = 100.0; var vurus = 4; var liste: [Parca] = [] }
struct Parca: Codable, Identifiable { var id = UUID(); var ad: String; var bpm: Double; var vurus: Int }
@main struct TempoApp: App { var body: some Scene { WindowGroup { NavigationStack { TempoView() } } } }
final class Motor: ObservableObject {
    @Published var acik = false; @Published var i = 0; @Published var sayi = 0; var son = Date(); private var t: Timer?; private var sonraki = Date()
    func ac(_ bpm: @escaping () -> Double, _ v: @escaping () -> Int) { acik = true; i = -1; sonraki = Date(); dongu(bpm, v) }
    private func dongu(_ bpm: @escaping () -> Double, _ v: @escaping () -> Int) {
        guard acik else { return }; i = (i + 1) % max(1, v()); tap(i == 0 ? .start : .click); son = Date(); sayi += 1; sonraki = sonraki.addingTimeInterval(60 / bpm()); if sonraki < Date() { sonraki = Date().addingTimeInterval(60 / bpm()) }
        t = Timer.scheduledTimer(withTimeInterval: sonraki.timeIntervalSinceNow, repeats: false) { [weak self] _ in self?.dongu(bpm, v) }
    }
    func kapat() { acik = false; t?.invalidate(); i = 0 }
}
struct TempoView: View {
    @StateObject var k = Kasa("tempo", Tempo(), demo: Tempo(bpm: 124, vurus: 4, liste: [Parca(ad: "Intro", bpm: 92, vurus: 4), Parca(ad: "Waltz", bpm: 132, vurus: 3)])); @StateObject var m = Motor(); @State var dok: [Date] = []; @State var ad = ""; @FocusState var f: Bool; @State var sy = demoSayfa; @Environment(\.isLuminanceReduced) var kisik
    var tempoAd: String { switch k.v.bpm { case ..<60: "Largo"; case ..<76: "Adagio"; case ..<108: "Andante"; case ..<120: "Moderato"; case ..<156: "Allegro"; default: "Presto" } }
    var body: some View {
        TabView(selection: $sy) {
            GeometryReader { g in
                let w = g.size.width
                ZStack {
                    TimelineView(.animation(minimumInterval: 1 / 30, paused: !m.acik || kisik)) { c in
                        let gec = m.acik ? min(1, c.date.timeIntervalSince(m.son) / (60 / k.v.bpm)) : 0.27
                        Sarkac(faz: cos(.pi * (Double(m.acik ? m.sayi : 1) + gec)), n: k.v.vurus, i: m.acik ? m.i : isDemo ? 1 : -1)
                    }
                    VStack(spacing: -w * 0.02) {
                        Text("\(Int(k.v.bpm))").font(yz(w * 0.42, .heavy, .default, .compressed)).monospacedDigit().focusable().focused($f).digitalCrownRotation($k.v.bpm, from: 30, through: 240, by: 1, sensitivity: .medium, isHapticFeedbackEnabled: !m.acik)
                        Text(tempoAd).font(yz(w * 0.095, .medium, .serif)).italic().foregroundStyle(rgb(1, 0.72, 0.66))
                    }.offset(y: w * 0.03)
                    VStack { Spacer(); HStack { Button { dokun() } label: { Image(systemName: "hand.tap.fill") }.buttonStyle(Yuvarlak(cap: w * 0.23)).accessibilityLabel(L("Dokun", "Tap")); Spacer(); Button { m.acik ? m.kapat() : m.ac({ k.v.bpm }, { k.v.vurus }) } label: { Image(systemName: m.acik ? "stop.fill" : "play.fill") }.buttonStyle(Yuvarlak(renk: .white, yazi: rgb(0.7, 0.05, 0.08), cap: w * 0.23)) } }
                }
            }.padding(.horizontal, 8).padding(.bottom, 8).ignoresSafeArea(.container, edges: .bottom).onAppear { f = true }
                .containerBackground(for: .tabView) { LinearGradient(colors: [rgb(0.72, 0.07, 0.12), rgb(0.22, 0.01, 0.05)], startPoint: .top, endPoint: .bottom) }.tag(0)
            List {
                Picker(L("Vuruş", "Beats"), selection: $k.v.vurus) { ForEach(1...8, id: \.self) { Text("\($0)") } }
                Section(L("Parçalar", "Songs")) { ForEach(k.v.liste) { p in Button { k.v.bpm = p.bpm; k.v.vurus = p.vurus; tap(.success) } label: { HStack { Text(p.ad); Spacer(); Text("\(Int(p.bpm))").bold().foregroundStyle(.red) } } }.onDelete { k.v.liste.remove(atOffsets: $0) }; TextField(L("Bu tempoyu kaydet", "Save this tempo"), text: $ad).onSubmit { if !ad.isEmpty { k.v.liste.append(Parca(ad: ad, bpm: k.v.bpm, vurus: k.v.vurus)); ad = "" } } }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.containerBackground(rgb(0.3, 0.02, 0.06).gradient, for: .tabView).tag(1)
        }.tabViewStyle(.verticalPage)
    }
    func dokun() { let n = Date(); dok = dok.filter { n.timeIntervalSince($0) < 3 } + [n]; tap(); if dok.count > 2 { k.v.bpm = min(240, max(30, (60 * Double(dok.count - 1) / n.timeIntervalSince(dok[0])).rounded())) } }
}
/// Metronom kolu: yay üzerinde sağa sola gider, vuruşlar yayın üstünde dizilir
struct Sarkac: View {
    var faz: Double; var n: Int; var i: Int
    var body: some View {
        Canvas { c, b in
            let w = b.width, r = w * 0.62, mrk = CGPoint(x: w / 2, y: r + w * 0.07), ac = 42.0
            func nokta(_ a: Double, _ q: CGFloat) -> CGPoint { let x = a * .pi / 180; return CGPoint(x: mrk.x + sin(x) * q, y: mrk.y - cos(x) * q) }
            for j in 0...28 { let a = -ac + Double(j) * ac / 14; var p = Path(); p.move(to: nokta(a, r)); p.addLine(to: nokta(a, r - (j % 7 == 0 ? w * 0.05 : w * 0.028))); c.stroke(p, with: .color(.white.opacity(j % 7 == 0 ? 0.7 : 0.3)), lineWidth: 1.6) }
            let a = faz * (ac - 6), uc = nokta(a, r - w * 0.1), dip = nokta(a, r * 0.45)
            var kol = Path(); kol.move(to: dip); kol.addLine(to: nokta(a, r)); c.stroke(kol, with: .linearGradient(Gradient(colors: [.white.opacity(0), .white]), startPoint: dip, endPoint: uc), style: StrokeStyle(lineWidth: 3.5, lineCap: .round))
            c.fill(Path(ellipseIn: CGRect(x: uc.x - w * 0.05, y: uc.y - w * 0.05, width: w * 0.1, height: w * 0.1)), with: .color(.white))
            let ara = w * 0.075, bas = w / 2 - ara * CGFloat(n - 1) / 2, y = b.height - w * 0.1
            for j in 0..<n { let q = j == i ? w * 0.026 : w * 0.017; c.fill(Path(ellipseIn: CGRect(x: bas + CGFloat(j) * ara * 0.8 + ara * CGFloat(n - 1) * 0.1 - q, y: y - q, width: q * 2, height: q * 2)), with: .color(j == i ? .white : .white.opacity(0.35))) }
        }
    }
}
