import SwiftUI
// Evcil hayvan günlüğü: mama, su, yürüyüş, ilaç
enum Is: String, Codable, CaseIterable { case mama, su, gezi, bakim
    var ad: String { switch self { case .mama: L("Mama", "Food"); case .su: L("Su", "Water"); case .gezi: L("Gezi", "Walk"); case .bakim: L("Bakım", "Care") } }
    var simge: String { switch self { case .mama: "fork.knife"; case .su: "drop.fill"; case .gezi: "figure.walk"; case .bakim: "cross.case.fill" } }
    var renk: Color { switch self { case .mama: .orange; case .su: .cyan; case .gezi: .green; case .bakim: .pink } } }
struct Kayit: Codable, Identifiable { var id = UUID(); var i: Is; var t = Date(); var dk = 0 }
struct Dost: Codable, Identifiable { var id = UUID(); var ad: String; var hedef: [String: Int] = ["mama": 2, "su": 2, "gezi": 3, "bakim": 1]; var kayit: [Kayit] = [] }
@main struct PatiApp: App { var body: some Scene { WindowGroup { NavigationStack { PatiView() } } } }
struct PatiView: View {
    @StateObject var k = Kasa("dost", [Dost(ad: L("Dostum", "Buddy"))], demo: [Dost(ad: "Karamel", kayit: [Kayit(i: .mama, t: Date().addingTimeInterval(-9000)), Kayit(i: .su, t: Date().addingTimeInterval(-3000)), Kayit(i: .gezi, t: Date().addingTimeInterval(-7200), dk: 25), Kayit(i: .gezi, t: Date().addingTimeInterval(-1500), dk: 18)]), Dost(ad: "Boncuk")]); @State var gezi: Date?; @State var yeni = ""; @State var geziKim: UUID?; @State var sy = isDemo && demoSayfa == 1 ? "liste" : ""
    var body: some View {
        TabView(selection: $sy) {
            ForEach($k.v) { $d in
                PatiKart(d: d, gezi: geziKim == d.id ? gezi : nil) { bas($0, &d) }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom)
                    .containerBackground(for: .tabView) { Zemin(renk: .teal) }.tag(d.id.uuidString)
            }
            List {
                Section(L("Son kayıtlar", "Recent")) { ForEach(k.v.flatMap { d in d.kayit.map { (d.ad, $0) } }.sorted { $0.1.t > $1.1.t }.prefix(20), id: \.1.id) { x in HStack { Image(systemName: x.1.i.simge).foregroundStyle(x.1.i.renk); Text(x.0).font(.footnote); Spacer(); Text(x.1.dk > 0 ? L("\(x.1.dk) dk", "\(x.1.dk) min") : x.1.t.formatted(date: .omitted, time: .shortened)).font(.caption2) }.swipeActions { Button(role: .destructive) { for j in k.v.indices { k.v[j].kayit.removeAll { $0.id == x.1.id } } } label: { Image(systemName: "trash") } } } }
                TextField(L("Yeni dost ekle", "Add a pet"), text: $yeni).onSubmit { if !yeni.isEmpty { k.v.append(Dost(ad: yeni)); yeni = "" } }
                if let s = k.v.last, k.v.count > 1 { Button(L("\(s.ad) sil", "Remove \(s.ad)"), role: .destructive) { k.v.removeLast() } }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.containerBackground(for: .tabView) { Zemin(renk: .teal) }.tag("liste")
        }.tabViewStyle(.verticalPage).onAppear { if sy.isEmpty, let i = k.v.first?.id { sy = i.uuidString }; film([(2.5, { bas(.mama, &k.v[0]) }), (4.5, { bas(.su, &k.v[0]) }), (6.5, { bas(.gezi, &k.v[0]) }), (10.5, { bas(.gezi, &k.v[0]) }), (12, { bas(.bakim, &k.v[0]) }), (14.5, { sy = "liste" })]) }
    }
    func bas(_ i: Is, _ d: inout Dost) {
        if i == .gezi {
            if let g = gezi, geziKim == d.id { d.kayit.append(Kayit(i: .gezi, dk: max(1, Int(Date().timeIntervalSince(g) / 60)))); gezi = nil; geziKim = nil; tap(.stop) } else if gezi == nil { gezi = Date(); geziKim = d.id; tap(.start) } else { tap(.failure) }
            return
        }
        d.kayit.append(Kayit(i: i)); tap(.success)
    }
}
/// Dört iş, dört halka; her parça günün bir öğünü
struct PatiKart: View {
    var d: Dost; var gezi: Date?; var f: (Is) -> Void
    func n(_ i: Is) -> [Kayit] { d.kayit.filter { $0.i == i && Calendar.current.isDateInToday($0.t) } }
    var body: some View {
        Grid(horizontalSpacing: 6, verticalSpacing: 6) { GridRow { kart(.mama); kart(.su) }; GridRow { kart(.gezi); kart(.bakim) } }
            .toolbar { ToolbarItem(placement: .topBarLeading) { HStack(spacing: 4) { Image(systemName: "pawprint.fill").foregroundStyle(.teal); Text(d.ad) }.font(yz(17)).lineLimit(1).fixedSize() } }
    }
    func kart(_ i: Is) -> some View {
        let l = n(i), h = max(1, d.hedef[i.rawValue] ?? 1), yur = i == .gezi && gezi != nil
        return Button { f(i) } label: {
            VStack(spacing: 2) {
                ZStack { ParcaHalka(b: Array(repeating: 1, count: h), i: min(h, l.count), oran: 0, renk: i.renk, kalin: 5.5 * olcek); Image(systemName: yur ? "stop.fill" : i.simge).font(yz(17)).foregroundStyle(i.renk) }.frame(width: 46 * olcek, height: 46 * olcek)
                if yur, let g = gezi { Text(g, style: .timer).font(yz(13)).monospacedDigit().foregroundStyle(i.renk).multilineTextAlignment(.center) }
                else { Text(i.ad).font(yz(14)).lineLimit(1).minimumScaleFactor(0.7) }
            }.frame(maxWidth: .infinity, maxHeight: .infinity).background(.white.opacity(0.11), in: RoundedRectangle(cornerRadius: 20, style: .continuous))
        }.buttonStyle(Bas()).accessibilityLabel("\(i.ad) \(l.count)/\(h)")
    }
}
