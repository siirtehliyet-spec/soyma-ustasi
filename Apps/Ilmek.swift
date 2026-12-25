import SwiftUI
// Örgü ve tığ: sıra sayar, desen tekrarını ve ilmek hatırlatmasını takip eder
struct Orgu: Codable, Identifiable { var id = UUID(); var ad: String; var sira = 0; var hedef = 120; var tekrar = 8; var renk = 0; var not: [Int: String] = [:] }
@main struct IlmekApp: App { var body: some Scene { WindowGroup { IlmekListe() } } }
struct IlmekListe: View {
    @StateObject var k = Kasa("orgu", [Orgu(ad: L("Atkı", "Scarf"))], demo: [Orgu(ad: L("Mavi Kazak", "Blue Sweater"), sira: 46, hedef: 120, tekrar: 8, renk: 1, not: [6: L("2 azalt", "K2tog"), 8: L("Saç örgüsü", "Cable")]), Orgu(ad: L("Bebek Battaniyesi", "Baby Blanket"), sira: 112, hedef: 200, tekrar: 12, renk: 2)])
    @State var yeni = ""; @State var yol: [UUID] = []
    var body: some View {
        NavigationStack(path: $yol) {
            List { ForEach(k.v) { o in NavigationLink(value: o.id) { VStack(alignment: .leading, spacing: 4) { Text(o.ad).font(yz(17, .semibold, .serif)); ProgressView(value: min(1, Double(o.sira) / Double(max(1, o.hedef)))).tint(iplik[o.renk % iplik.count]); Text(L("\(o.sira) / \(o.hedef) sıra", "\(o.sira) / \(o.hedef) rows")).font(.caption2).foregroundStyle(.secondary) } } }.onDelete { k.v.remove(atOffsets: $0) }
                TextField(L("Yeni örgü", "New project"), text: $yeni).onSubmit { if !yeni.isEmpty { k.v.append(Orgu(ad: yeni, renk: k.v.count % iplik.count)); yeni = "" } }; NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.navigationTitle(L("İlmek", "Stitch Row")).navigationDestination(for: UUID.self) { id in if let i = k.v.firstIndex(where: { $0.id == id }) { IlmekEkran(o: $k.v[i]) } }
        }.onAppear { if isDemo, yol.isEmpty, demoSayfa == 0 { yol = [k.v[0].id] } }
    }
}
let iplik: [Color] = [rgb(0.90, 0.30, 0.42), rgb(0.30, 0.55, 0.95), rgb(0.95, 0.70, 0.30), rgb(0.30, 0.68, 0.50), rgb(0.66, 0.48, 0.90)]
struct IlmekEkran: View {
    @Binding var o: Orgu; var ds: Int { o.sira == 0 ? 0 : (o.sira - 1) % max(1, o.tekrar) + 1 }
    var ip: Color { iplik[o.renk % iplik.count] }
    var body: some View {
        TabView {
            GeometryReader { g in
                let w = g.size.width, h = g.size.height
                ZStack(alignment: .top) {
                    Button { withAnimation(.snappy) { o.sira += 1 }; tap(o.not[ds] != nil ? .notification : ds == o.tekrar ? .success : .click) } label: {
                        VStack(spacing: 0) {
                            Text("\(o.sira)").font(yz(w * 0.4, .bold, .serif)).foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.5).contentTransition(.numericText()).frame(height: w * 0.37)
                            Text(o.not[ds] ?? L("\(o.hedef) sıradan", "of \(o.hedef) rows")).font(yz(w * 0.085, .semibold)).foregroundStyle(o.not[ds] != nil ? .black : .white.opacity(0.75)).lineLimit(1).padding(.horizontal, 10).padding(.vertical, 1).background(o.not[ds] != nil ? rgb(1, 0.84, 0.3) : .clear, in: Capsule())
                            Spacer(minLength: 0)
                        }.frame(width: w, height: h)
                    }.buttonStyle(Bas())
                    VStack { Spacer(); HStack(alignment: .bottom) {
                        Button { if o.sira > 0 { withAnimation(.snappy) { o.sira -= 1 }; tap(.retry) } } label: { Image(systemName: "arrow.uturn.backward") }.buttonStyle(Yuvarlak(renk: .black.opacity(0.72), cap: w * 0.2)).accessibilityLabel(L("Geri al", "Undo")); Spacer()
                        Text("\(ds)/\(o.tekrar)").font(yz(w * 0.1, .bold)).monospacedDigit().foregroundStyle(.white).padding(.horizontal, 12).frame(height: w * 0.17).background(.black.opacity(0.72), in: Capsule()).allowsHitTesting(false)
                    } }
                }
            }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom)
                .containerBackground(for: .tabView) { Kumas(renk: ip, ds: ds, tekrar: o.tekrar, notlar: Set(o.not.keys)) }
            Form {
                Button { o.renk = (o.renk + 1) % iplik.count; tap() } label: { HStack { Text(L("İplik rengi", "Yarn color")); Spacer(); Circle().fill(ip).frame(width: 22) } }
                Stepper(L("Desen: \(o.tekrar) sıra", "Pattern: \(o.tekrar) rows"), value: $o.tekrar, in: 1...60); Stepper(L("Hedef: \(o.hedef)", "Target: \(o.hedef)"), value: $o.hedef, in: 10...2000, step: 10)
                Section(L("Sıra notları", "Row notes")) { ForEach(1...max(1, o.tekrar), id: \.self) { i in TextField(L("\(i). sıra", "Row \(i)"), text: Binding(get: { o.not[i] ?? "" }, set: { o.not[i] = $0.isEmpty ? nil : $0 })) } }
            }.containerBackground(ip.opacity(0.35).gradient, for: .tabView)
        }.tabViewStyle(.verticalPage).navigationTitle(o.ad)
    }
}
/// Örülen kumaş: şişteki en üst sıra şu anki sıra, notlu sıralar sarı
struct Kumas: View {
    var renk: Color; var ds: Int; var tekrar: Int; var notlar: Set<Int>
    var body: some View {
        Canvas { c, b in
            let w = b.width, h = b.height, st: CGFloat = 15, sy = w / st, iw = w / sy, ih = iw * 0.82, ust = h * 0.60
            c.fill(Path(CGRect(origin: .zero, size: b)), with: .linearGradient(Gradient(colors: [rgb(0.05, 0.05, 0.07), rgb(0.13, 0.12, 0.15)]), startPoint: .zero, endPoint: CGPoint(x: 0, y: ust)))
            c.fill(Path(CGRect(x: 0, y: ust, width: w, height: h - ust)), with: .color(.black))
            var r = 0; var y = ust
            while y < h + ih {
                let no = tekrar > 0 ? ((ds - 1 - r) % tekrar + tekrar) % tekrar + 1 : 0
                let sari = notlar.contains(no), ana = sari ? rgb(1, 0.82, 0.28) : renk, sol = 1 - Double(r) * 0.055
                var x: CGFloat = 0
                while x < w + iw {
                    var a = Path(); a.move(to: CGPoint(x: x + iw * 0.12, y: y)); a.addLine(to: CGPoint(x: x + iw * 0.42, y: y + ih * 0.8))
                    var d = Path(); d.move(to: CGPoint(x: x + iw * 0.88, y: y)); d.addLine(to: CGPoint(x: x + iw * 0.58, y: y + ih * 0.8))
                    let k = StrokeStyle(lineWidth: iw * 0.4, lineCap: .round)
                    c.stroke(a, with: .color(ana.opacity(sol)), style: k); c.stroke(d, with: .color(ana.opacity(sol * 0.74)), style: k)
                    x += iw
                }
                r += 1; y += ih
            }
            let sis = CGRect(x: -10, y: ust - 7, width: w * 0.95 + 10, height: 7)
            c.fill(Path(roundedRect: sis, cornerRadius: 3.5), with: .linearGradient(Gradient(colors: [rgb(0.98, 0.86, 0.66), rgb(0.66, 0.46, 0.26)]), startPoint: CGPoint(x: 0, y: sis.minY), endPoint: CGPoint(x: 0, y: sis.maxY)))
        }
    }
}
