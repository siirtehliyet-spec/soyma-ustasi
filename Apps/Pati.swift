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
                PatiSekli(d: d, gezi: geziKim == d.id ? gezi : nil) { bas($0, &d) }.padding(.horizontal, 2).padding(.bottom, 6).ignoresSafeArea(.container, edges: .bottom)
                    .containerBackground(for: .tabView) { LinearGradient(colors: [rgb(0.05, 0.36, 0.38), rgb(0.01, 0.10, 0.13)], startPoint: .top, endPoint: .bottom) }.tag(d.id.uuidString)
            }
            List {
                Section(L("Son kayıtlar", "Recent")) { ForEach(k.v.flatMap { d in d.kayit.map { (d.ad, $0) } }.sorted { $0.1.t > $1.1.t }.prefix(20), id: \.1.id) { x in HStack { Image(systemName: x.1.i.simge).foregroundStyle(x.1.i.renk); Text(x.0).font(.footnote); Spacer(); Text(x.1.dk > 0 ? L("\(x.1.dk) dk", "\(x.1.dk) min") : x.1.t.formatted(date: .omitted, time: .shortened)).font(.caption2) }.swipeActions { Button(role: .destructive) { for j in k.v.indices { k.v[j].kayit.removeAll { $0.id == x.1.id } } } label: { Image(systemName: "trash") } } } }
                TextField(L("Yeni dost ekle", "Add a pet"), text: $yeni).onSubmit { if !yeni.isEmpty { k.v.append(Dost(ad: yeni)); yeni = "" } }
                if let s = k.v.last, k.v.count > 1 { Button(L("\(s.ad) sil", "Remove \(s.ad)"), role: .destructive) { k.v.removeLast() } }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.containerBackground(rgb(0.03, 0.24, 0.27).gradient, for: .tabView).tag("liste")
        }.tabViewStyle(.verticalPage).onAppear { if sy.isEmpty, let i = k.v.first?.id { sy = i.uuidString } }
    }
    func bas(_ i: Is, _ d: inout Dost) {
        if i == .gezi {
            if let g = gezi, geziKim == d.id { d.kayit.append(Kayit(i: .gezi, dk: max(1, Int(Date().timeIntervalSince(g) / 60)))); gezi = nil; geziKim = nil; tap(.stop) } else if gezi == nil { gezi = Date(); geziKim = d.id; tap(.start) } else { tap(.failure) }
            return
        }
        d.kayit.append(Kayit(i: i)); tap(.success)
    }
}
/// Dört parmak dört iş; parmaklar gün içinde doldukça renklenir
struct PatiSekli: View {
    var d: Dost; var gezi: Date?; var f: (Is) -> Void
    let yer: [(CGFloat, CGFloat, Double)] = [(0.125, 0.33, -16), (0.375, 0.165, -5), (0.625, 0.165, 5), (0.875, 0.33, 16)]
    func n(_ i: Is) -> [Kayit] { d.kayit.filter { $0.i == i && Calendar.current.isDateInToday($0.t) } }
    var body: some View {
        GeometryReader { g in
            let w = min(g.size.width, g.size.height / 0.86)
            ZStack {
                ForEach(Array(Is.allCases.enumerated()), id: \.offset) { j, i in parmak(i, w).rotationEffect(.degrees(yer[j].2)).position(x: w * yer[j].0, y: w * yer[j].1) }
                Yastik().fill(LinearGradient(colors: [rgb(1, 0.87, 0.70), rgb(0.93, 0.68, 0.44)], startPoint: .top, endPoint: .bottom)).frame(width: w * 0.68, height: w * 0.45).position(x: w / 2, y: w * 0.615)
                VStack(spacing: 0) {
                    Text(d.ad).font(yz(w * 0.105, .heavy)).lineLimit(1).minimumScaleFactor(0.5)
                    if let b = gezi { Text(b, style: .timer).font(yz(w * 0.1, .bold)).monospacedDigit().multilineTextAlignment(.center) }
                    else if let s = d.kayit.filter({ Calendar.current.isDateInToday($0.t) }).max(by: { $0.t < $1.t }) { Text("\(s.i.ad) \(s.t.formatted(date: .omitted, time: .shortened))").font(yz(w * 0.07, .semibold)).lineLimit(1).minimumScaleFactor(0.6).opacity(0.75) }
                    else { Text(L("Bugün kayıt yok", "Nothing yet today")).font(yz(w * 0.06, .semibold)).lineLimit(1).minimumScaleFactor(0.6).opacity(0.75) }
                }.foregroundStyle(rgb(0.26, 0.13, 0.05)).frame(width: w * 0.5).position(x: w / 2, y: w * 0.63)
            }.frame(width: w, height: w * 0.86).frame(maxWidth: .infinity, maxHeight: .infinity)
        }
    }
    func parmak(_ i: Is, _ w: CGFloat) -> some View {
        let a = n(i).count, h = max(1, d.hedef[i.rawValue] ?? 1), oran = min(1, CGFloat(a) / CGFloat(h)), en = w * 0.235, boy = w * 0.32
        return Button { f(i) } label: {
            ZStack(alignment: .bottom) {
                Ellipse().fill(rgb(0.03, 0.2, 0.22)); Rectangle().fill(i.renk.gradient).frame(height: boy * oran)
                VStack(spacing: 1) { Image(systemName: i == .gezi && gezi != nil ? "stop.fill" : i.simge).font(.system(size: w * 0.105, weight: .bold)); Text("\(a)/\(h)").font(yz(w * 0.07, .heavy)) }.foregroundStyle(.white).shadow(color: .black.opacity(0.55), radius: 2).frame(width: en, height: boy)
            }.frame(width: en, height: boy).clipShape(Ellipse()).overlay(Ellipse().stroke(i.renk, lineWidth: 2.5))
        }.buttonStyle(Bas()).accessibilityLabel("\(i.ad) \(a)/\(h)")
    }
}
struct Yastik: Shape {
    func path(in r: CGRect) -> Path {
        func p(_ x: CGFloat, _ y: CGFloat) -> CGPoint { CGPoint(x: r.minX + r.width * x, y: r.minY + r.height * y) }
        var s = Path(); s.move(to: p(0.5, 0))
        s.addCurve(to: p(0.93, 0.5), control1: p(0.74, 0), control2: p(0.78, 0.3)); s.addCurve(to: p(0.76, 1), control1: p(1.07, 0.7), control2: p(0.98, 1.02))
        s.addCurve(to: p(0.24, 1), control1: p(0.62, 0.98), control2: p(0.38, 0.98)); s.addCurve(to: p(0.07, 0.5), control1: p(0.02, 1.02), control2: p(-0.07, 0.7)); s.addCurve(to: p(0.5, 0), control1: p(0.22, 0.3), control2: p(0.26, 0)); s.closeSubpath(); return s
    }
}
