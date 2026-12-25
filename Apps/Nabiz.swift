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
            ZStack(alignment: .bottom) {
                TimelineView(.animation(minimumInterval: 1 / 30, paused: !m.acik || kisik)) { c in
                    let gec = m.acik ? min(1, c.date.timeIntervalSince(m.son) / (60 / k.v.bpm)) : 0.27
                    Yay(faz: cos(.pi * (Double(m.acik ? m.sayi : 1) + gec)))
                }.frame(maxHeight: .infinity)
                VStack(spacing: -4) {
                    Text("\(Int(k.v.bpm))").font(yz(70, .semibold)).monospacedDigit().focusable().focused($f).digitalCrownRotation($k.v.bpm, from: 30, through: 240, by: 1, sensitivity: .medium, isHapticFeedbackEnabled: !m.acik)
                    Text(tempoAd).font(yz(17, .medium)).foregroundStyle(.white.opacity(0.75))
                }.frame(maxHeight: .infinity)
                HStack(spacing: 0) {
                    Button { dokun() } label: { Image(systemName: "hand.tap.fill") }.buttonStyle(Yuvarlak(cap: 46)).accessibilityLabel(L("Dokun", "Tap")); Spacer(minLength: 2)
                    HStack(spacing: 5) { ForEach(0..<k.v.vurus, id: \.self) { j in let a = (m.acik ? m.i : isDemo ? 1 : -1) == j; Capsule().fill(a ? .white : .white.opacity(0.3)).frame(width: a ? 13 : 6, height: 6) } }.animation(.snappy(duration: 0.12), value: m.i); Spacer(minLength: 2)
                    Button { m.acik ? m.kapat() : m.ac({ k.v.bpm }, { k.v.vurus }) } label: { Image(systemName: m.acik ? "stop.fill" : "play.fill") }.buttonStyle(Yuvarlak(renk: .red, cap: 46))
                }
            }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom).onAppear { f = true; film([(2, { m.ac({ k.v.bpm }, { k.v.vurus }) }), (13, { sy = 1 })]); for j in 0..<16 { film([(7 + Double(j) * 0.18, { k.v.bpm += 1 })]) } }
                .containerBackground(for: .tabView) { Zemin(renk: .red) }.tag(0)
            List {
                Picker(L("Vuruş", "Beats"), selection: $k.v.vurus) { ForEach(1...8, id: \.self) { Text("\($0)") } }
                Section(L("Parçalar", "Songs")) { ForEach(k.v.liste) { p in Button { k.v.bpm = p.bpm; k.v.vurus = p.vurus; tap(.success) } label: { HStack { Text(p.ad); Spacer(); Text("\(Int(p.bpm))").bold().foregroundStyle(.red) } } }.onDelete { k.v.liste.remove(atOffsets: $0) }; TextField(L("Bu tempoyu kaydet", "Save this tempo"), text: $ad).onSubmit { if !ad.isEmpty { k.v.liste.append(Parca(ad: ad, bpm: k.v.bpm, vurus: k.v.vurus)); ad = "" } } }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.containerBackground(for: .tabView) { Zemin(renk: .red) }.tag(1)
        }.tabViewStyle(.verticalPage)
    }
    func dokun() { let n = Date(); dok = dok.filter { n.timeIntervalSince($0) < 3 } + [n]; tap(); if dok.count > 2 { k.v.bpm = min(240, max(30, (60 * Double(dok.count - 1) / n.timeIntervalSince(dok[0])).rounded())) } }
}
/// Vuruşla birlikte yay üzerinde sağa sola giden nokta
struct Yay: View {
    var faz: Double
    var body: some View {
        Canvas { c, b in
            let w = b.width, r = w * 0.62, m = CGPoint(x: w / 2, y: r + 10), ac = 46.0
            func n(_ a: Double) -> CGPoint { let x = a * .pi / 180; return CGPoint(x: m.x + sin(x) * r, y: m.y - cos(x) * r) }
            func yay(_ x: Double, _ y: Double) -> Path { var p = Path(); p.addArc(center: m, radius: r, startAngle: .degrees(x - 90), endAngle: .degrees(y - 90), clockwise: false); return p }
            c.stroke(yay(-ac, ac), with: .color(.white.opacity(0.18)), style: StrokeStyle(lineWidth: 9, lineCap: .round))
            let a = faz * ac, q = n(a); c.stroke(yay(min(0, a), max(0, a)), with: .color(.red), style: StrokeStyle(lineWidth: 9, lineCap: .round))
            c.fill(Path(ellipseIn: CGRect(x: q.x - 9, y: q.y - 9, width: 18, height: 18)), with: .color(.white))
        }
    }
}
