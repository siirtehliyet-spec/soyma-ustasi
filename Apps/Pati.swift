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
    @StateObject var k = Kasa("dost", [Dost(ad: L("Dostum", "Buddy"))], demo: [Dost(ad: "Karamel", kayit: [Kayit(i: .mama, t: Date().addingTimeInterval(-9000)), Kayit(i: .su, t: Date().addingTimeInterval(-3000)), Kayit(i: .gezi, t: Date().addingTimeInterval(-7200), dk: 25), Kayit(i: .gezi, t: Date().addingTimeInterval(-1500), dk: 18)]), Dost(ad: "Boncuk")]); @State var gezi: Date?; @State var yeni = ""
    var body: some View {
        TabView {
            ForEach($k.v) { $d in
                VStack(spacing: 6) {
                    HStack { Image(systemName: "pawprint.fill").foregroundStyle(.teal); Text(d.ad).font(.system(.headline, design: .rounded)); Spacer() }.padding(.leading, 6)
                    LazyVGrid(columns: [GridItem(spacing: 6), GridItem(spacing: 6)], spacing: 6) { ForEach(Is.allCases, id: \.self) { i in
                        let n = d.kayit.filter { $0.i == i && Calendar.current.isDateInToday($0.t) }, h = d.hedef[i.rawValue] ?? 1
                        Button { bas(i, &d) } label: { VStack(spacing: 1) { Image(systemName: i == .gezi && gezi != nil ? "stop.fill" : i.simge).font(.system(size: 19, weight: .bold)); Text(i.ad).font(.system(size: 13, weight: .bold, design: .rounded)); HStack(spacing: 3) { ForEach(0..<h, id: \.self) { j in Circle().fill(j < n.count ? i.renk : .white.opacity(0.25)).frame(width: 7) } }; Text(n.last.map { $0.t.formatted(date: .omitted, time: .shortened) } ?? "–").font(.system(size: 10)).foregroundStyle(.secondary) }.frame(maxWidth: .infinity, minHeight: 66).background(i.renk.opacity(n.count >= h ? 0.42 : 0.18), in: RoundedRectangle(cornerRadius: 16)) }.buttonStyle(.plain)
                    } }
                }.padding(.horizontal, 3)
            }
            List {
                Section(L("Son kayıtlar", "Recent")) { ForEach(k.v.flatMap { d in d.kayit.map { (d.ad, $0) } }.sorted { $0.1.t > $1.1.t }.prefix(20), id: \.1.id) { x in HStack { Image(systemName: x.1.i.simge).foregroundStyle(x.1.i.renk); Text(x.0).font(.footnote); Spacer(); Text(x.1.dk > 0 ? L("\(x.1.dk) dk", "\(x.1.dk) min") : x.1.t.formatted(date: .omitted, time: .shortened)).font(.caption2) } } }
                TextField(L("Yeni dost ekle", "Add a pet"), text: $yeni).onSubmit { if !yeni.isEmpty { k.v.append(Dost(ad: yeni)); yeni = "" } }
                if let s = k.v.last, k.v.count > 1 { Button(L("\(s.ad) sil", "Remove \(s.ad)"), role: .destructive) { k.v.removeLast() } }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }
        }.tabViewStyle(.verticalPage)
    }
    func bas(_ i: Is, _ d: inout Dost) { if i == .gezi { if let g = gezi { d.kayit.append(Kayit(i: .gezi, dk: max(1, Int(Date().timeIntervalSince(g) / 60)))); gezi = nil; tap(.stop) } else { gezi = Date(); tap(.start) }; return }; d.kayit.append(Kayit(i: i)); tap(.success) }
}
