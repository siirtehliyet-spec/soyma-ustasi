import SwiftUI
// Örgü ve tığ: sıra sayar, desen tekrarını ve ilmek hatırlatmasını takip eder
struct Orgu: Codable, Identifiable { var id = UUID(); var ad: String; var sira = 0; var hedef = 120; var tekrar = 8; var renk = 0; var not: [Int: String] = [:] }
@main struct IlmekApp: App { var body: some Scene { WindowGroup { IlmekListe() } } }
struct IlmekListe: View {
    @StateObject var k = Kasa("orgu", [Orgu(ad: L("Atkı", "Scarf"))], demo: [Orgu(ad: L("Mavi Kazak", "Blue Sweater"), sira: 46, hedef: 120, tekrar: 8, renk: 1, not: [6: L("2 azalt", "K2tog"), 8: L("Saç örgüsü", "Cable")]), Orgu(ad: L("Bebek Battaniyesi", "Baby Blanket"), sira: 112, hedef: 200, tekrar: 12, renk: 2)])
    @State var yeni = ""; @State var yol: [UUID] = []
    var body: some View {
        NavigationStack(path: $yol) {
            List { ForEach(k.v) { o in NavigationLink(value: o.id) { VStack(alignment: .leading, spacing: 4) { Text(o.ad).font(yz(17)); ProgressView(value: min(1, Double(o.sira) / Double(max(1, o.hedef)))).tint(iplik[o.renk % iplik.count]); Text(L("\(o.sira) / \(o.hedef) sıra", "\(o.sira) / \(o.hedef) rows")).font(.caption2).foregroundStyle(.secondary) } } }.onDelete { k.v.remove(atOffsets: $0) }
                TextField(L("Yeni örgü", "New project"), text: $yeni).onSubmit { if !yeni.isEmpty { k.v.append(Orgu(ad: yeni, renk: k.v.count % iplik.count)); yeni = "" } }; NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.baslik(L("İlmek", "Stitch Row"), iplik[0]).containerBackground(for: .navigation) { Zemin(renk: iplik[0]) }.navigationDestination(for: UUID.self) { id in if let i = k.v.firstIndex(where: { $0.id == id }) { IlmekEkran(o: $k.v[i]) } }
        }.onAppear { if isDemo, yol.isEmpty, demoSayfa == 0 { yol = [k.v[0].id]; film([(10.5, { yol = [] }), (14, { yol = [k.v[1].id] })]); for j in 0..<5 { film([(2 + Double(j) * 1.4, { k.v[0].sira += 1 })]) } } }
    }
}
let iplik: [Color] = [rgb(0.90, 0.30, 0.42), rgb(0.30, 0.55, 0.95), rgb(0.95, 0.70, 0.30), rgb(0.30, 0.68, 0.50), rgb(0.66, 0.48, 0.90)]
struct IlmekEkran: View {
    @Binding var o: Orgu; var ds: Int { o.sira == 0 ? 0 : (o.sira - 1) % max(1, o.tekrar) + 1 }
    var ip: Color { iplik[o.renk % iplik.count] }
    var body: some View {
        TabView {
            VStack(spacing: 6) {
                Button { artir() } label: {
                    VStack(spacing: -2) {
                        Text("\(o.sira)").font(yz(78, .semibold)).monospacedDigit().foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.5).contentTransition(.numericText())
                        Text(o.not[ds] ?? L("\(o.hedef) sıradan", "of \(o.hedef) rows")).font(yz(16, o.not[ds] != nil ? .semibold : .medium)).foregroundStyle(o.not[ds] != nil ? .yellow : .white.opacity(0.7)).lineLimit(1)
                    }.frame(maxWidth: .infinity, maxHeight: .infinity)
                }.buttonStyle(Bas())
                HStack(spacing: 3) { ForEach(1...max(1, min(24, o.tekrar)), id: \.self) { i in Capsule().fill(o.not[i] != nil ? Color.yellow.opacity(i <= ds ? 1 : 0.35) : i <= ds ? ip : .white.opacity(0.2)).frame(height: i == ds ? 16 : 9) } }.frame(height: 16)
                HStack {
                    Button { if o.sira > 0 { withAnimation(.snappy) { o.sira -= 1 }; tap(.retry) } } label: { Image(systemName: "arrow.uturn.backward") }.buttonStyle(Yuvarlak()).accessibilityLabel(L("Geri al", "Undo")); Spacer()
                    Text(L("Desen \(ds)/\(o.tekrar)", "Row \(ds)/\(o.tekrar)")).font(yz(14, .medium)).monospacedDigit().foregroundStyle(.white.opacity(0.8)).lineLimit(1).minimumScaleFactor(0.7); Spacer()
                    Button { artir() } label: { Image(systemName: "plus") }.buttonStyle(Yuvarlak(renk: ip)).accessibilityLabel(L("Sıra ekle", "Add row"))
                }
            }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom)
                .containerBackground(for: .tabView) { Zemin(renk: ip) }
            Form {
                Button { o.renk = (o.renk + 1) % iplik.count; tap() } label: { HStack { Text(L("İplik rengi", "Yarn color")); Spacer(); Circle().fill(ip).frame(width: 22) } }
                Ayar(L("Desen: \(o.tekrar) sıra", "Pattern: \(o.tekrar) rows"), value: $o.tekrar, in: 1...60); Ayar(L("Hedef: \(o.hedef)", "Target: \(o.hedef)"), value: $o.hedef, in: 10...2000, step: 10)
                Section(L("Sıra notları", "Row notes")) { ForEach(1...max(1, o.tekrar), id: \.self) { i in TextField(L("\(i). sıra", "Row \(i)"), text: Binding(get: { o.not[i] ?? "" }, set: { o.not[i] = $0.isEmpty ? nil : $0 })) } }
            }.containerBackground(for: .tabView) { Zemin(renk: ip) }
        }.tabViewStyle(.verticalPage).baslik(o.ad, ip)
    }
    func artir() { withAnimation(.snappy) { o.sira += 1 }; tap(o.not[ds] != nil ? .notification : ds == o.tekrar ? .success : .click) }
}
