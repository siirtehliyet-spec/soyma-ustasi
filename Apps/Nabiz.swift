import SwiftUI
// Titreşimli metronom: sessiz tempo
struct Tempo: Codable { var bpm = 100.0; var vurus = 4; var liste: [Parca] = [] }
struct Parca: Codable, Identifiable { var id = UUID(); var ad: String; var bpm: Double; var vurus: Int }
@main struct TempoApp: App { var body: some Scene { WindowGroup { NavigationStack { TempoView() } } } }
final class Motor: ObservableObject {
    @Published var acik = false; @Published var i = 0; private var t: Timer?; private var sonraki = Date()
    func ac(_ bpm: @escaping () -> Double, _ v: @escaping () -> Int) { acik = true; i = -1; sonraki = Date(); dongu(bpm, v) }
    private func dongu(_ bpm: @escaping () -> Double, _ v: @escaping () -> Int) {
        guard acik else { return }; i = (i + 1) % max(1, v()); tap(i == 0 ? .start : .click); sonraki = sonraki.addingTimeInterval(60 / bpm()); if sonraki < Date() { sonraki = Date().addingTimeInterval(60 / bpm()) }
        t = Timer.scheduledTimer(withTimeInterval: sonraki.timeIntervalSinceNow, repeats: false) { [weak self] _ in self?.dongu(bpm, v) }
    }
    func kapat() { acik = false; t?.invalidate(); i = 0 }
}
struct TempoView: View {
    @StateObject var k = Kasa("tempo", Tempo(), demo: Tempo(bpm: 124, vurus: 4, liste: [Parca(ad: "Intro", bpm: 92, vurus: 4), Parca(ad: "Waltz", bpm: 132, vurus: 3)])); @StateObject var m = Motor(); @State var dok: [Date] = []; @State var ad = ""; @FocusState var f: Bool
    var tempoAd: String { switch k.v.bpm { case ..<60: "Largo"; case ..<76: "Adagio"; case ..<108: "Andante"; case ..<120: "Moderato"; case ..<156: "Allegro"; default: "Presto" } }
    var body: some View {
        TabView {
            VStack(spacing: 6) {
                HStack(spacing: 8) { ForEach(0..<k.v.vurus, id: \.self) { j in Circle().fill((m.acik ? m.i : isDemo ? 1 : -1) == j ? (j == 0 ? .red : .white) : .white.opacity(0.25)).frame(width: j == 0 ? 15 : 12) } }.frame(height: 16)
                Text("\(Int(k.v.bpm))").font(.system(size: 62, weight: .black, design: .rounded).monospacedDigit()).focusable().focused($f).digitalCrownRotation($k.v.bpm, from: 30, through: 240, by: 1, sensitivity: .medium, isHapticFeedbackEnabled: !m.acik).frame(height: 58)
                Text("\(tempoAd) · BPM").font(.system(.caption, design: .rounded)).foregroundStyle(.red)
                HStack { Button(L("Dokun", "Tap")) { dokun() }.buttonStyle(Dolgun(renk: .white.opacity(0.2), yazi: .white)); Button { m.acik ? m.kapat() : m.ac({ k.v.bpm }, { k.v.vurus }) } label: { Image(systemName: m.acik ? "stop.fill" : "play.fill") }.buttonStyle(Dolgun(renk: .red, yazi: .white)) }
            }.padding(.horizontal, 4).onAppear { f = true }
            List {
                Picker(L("Vuruş", "Beats"), selection: $k.v.vurus) { ForEach(1...8, id: \.self) { Text("\($0)") } }
                Section(L("Parçalar", "Songs")) { ForEach(k.v.liste) { p in Button { k.v.bpm = p.bpm; k.v.vurus = p.vurus; tap(.success) } label: { HStack { Text(p.ad); Spacer(); Text("\(Int(p.bpm))").bold().foregroundStyle(.red) } } }.onDelete { k.v.liste.remove(atOffsets: $0) }; TextField(L("Bu tempoyu kaydet", "Save this tempo"), text: $ad).onSubmit { if !ad.isEmpty { k.v.liste.append(Parca(ad: ad, bpm: k.v.bpm, vurus: k.v.vurus)); ad = "" } } }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }
        }.tabViewStyle(.verticalPage)
    }
    func dokun() { let n = Date(); dok = dok.filter { n.timeIntervalSince($0) < 3 } + [n]; tap(); if dok.count > 2 { k.v.bpm = min(240, max(30, (60 * Double(dok.count - 1) / n.timeIntervalSince(dok[0])).rounded())) } }
}
