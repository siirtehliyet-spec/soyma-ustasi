import SwiftUI
// Örgü ve tığ: sıra sayar, desen tekrarını ve ilmek hatırlatmasını takip eder
struct Orgu: Codable, Identifiable { var id = UUID(); var ad: String; var sira = 0; var hedef = 120; var tekrar = 8; var not: [Int: String] = [:] }
@main struct IlmekApp: App { var body: some Scene { WindowGroup { IlmekListe() } } }
struct IlmekListe: View {
    @StateObject var k = Kasa("orgu", [Orgu(ad: L("Atkı", "Scarf"))], demo: [Orgu(ad: L("Mavi Kazak", "Blue Sweater"), sira: 46, hedef: 120, tekrar: 8, not: [6: L("2 azalt", "K2tog"), 8: L("Saç örgüsü", "Cable")]), Orgu(ad: L("Bebek Battaniyesi", "Baby Blanket"), sira: 112, hedef: 200, tekrar: 12)])
    @State var yeni = ""; @State var yol: [UUID] = []
    var body: some View {
        NavigationStack(path: $yol) {
            List { ForEach(k.v) { o in NavigationLink(value: o.id) { VStack(alignment: .leading, spacing: 4) { Text(o.ad).font(.system(.headline, design: .rounded)); ProgressView(value: min(1, Double(o.sira) / Double(max(1, o.hedef)))).tint(.pink); Text(L("\(o.sira) / \(o.hedef) sıra", "\(o.sira) / \(o.hedef) rows")).font(.caption2).foregroundStyle(.secondary) } } }.onDelete { k.v.remove(atOffsets: $0) }
                TextField(L("Yeni örgü", "New project"), text: $yeni).onSubmit { if !yeni.isEmpty { k.v.append(Orgu(ad: yeni)); yeni = "" } }; NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.navigationTitle(L("İlmek", "Stitch Row")).navigationDestination(for: UUID.self) { id in if let i = k.v.firstIndex(where: { $0.id == id }) { IlmekEkran(o: $k.v[i]) } }
        }.onAppear { if isDemo, yol.isEmpty { yol = [k.v[0].id] } }
    }
}
struct IlmekEkran: View {
    @Binding var o: Orgu; var ds: Int { o.sira == 0 ? 0 : (o.sira - 1) % max(1, o.tekrar) + 1 }
    var body: some View {
        TabView {
            VStack(spacing: 5) {
                Button { o.sira += 1; tap(o.not[ds] != nil ? .notification : ds == o.tekrar ? .success : .click) } label: {
                    ZStack { RoundedRectangle(cornerRadius: 24).fill(LinearGradient(colors: [.pink, .purple], startPoint: .topLeading, endPoint: .bottomTrailing)); VStack(spacing: -4) { Text(L("SIRA", "ROW")).font(.system(size: 13, weight: .heavy, design: .rounded)).opacity(0.8); Text("\(o.sira)").font(.system(size: 54, weight: .black, design: .rounded)).minimumScaleFactor(0.5); if let n = o.not[ds] { Text(n).font(.system(size: 14, weight: .bold, design: .rounded)).padding(.horizontal, 10).background(.yellow, in: Capsule()).foregroundStyle(.black) } } }
                }.buttonStyle(.plain)
                HStack(spacing: 4) { ForEach(1...max(1, min(16, o.tekrar)), id: \.self) { i in RoundedRectangle(cornerRadius: 3).fill(o.not[i] != nil ? .yellow.opacity(i <= ds ? 1 : 0.4) : .pink.opacity(i <= ds ? 1 : 0.28)).frame(height: 9) } }
                HStack { Button { if o.sira > 0 { o.sira -= 1; tap(.retry) } } label: { Image(systemName: "arrow.uturn.backward") }.buttonStyle(Kucuk()).frame(width: 52); Text(L("Desen \(ds)/\(o.tekrar)", "Pattern \(ds)/\(o.tekrar)")).font(.system(.footnote, design: .rounded).bold()).frame(maxWidth: .infinity) }
            }.padding(.horizontal, 8).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom)
            Form { Stepper(L("Desen: \(o.tekrar) sıra", "Pattern: \(o.tekrar) rows"), value: $o.tekrar, in: 1...60); Stepper(L("Hedef: \(o.hedef)", "Target: \(o.hedef)"), value: $o.hedef, in: 10...2000, step: 10); Section(L("Sıra notları", "Row notes")) { ForEach(1...max(1, o.tekrar), id: \.self) { i in TextField(L("\(i). sıra", "Row \(i)"), text: Binding(get: { o.not[i] ?? "" }, set: { o.not[i] = $0.isEmpty ? nil : $0 })) } } }
        }.tabViewStyle(.verticalPage).navigationTitle(o.ad)
    }
}
