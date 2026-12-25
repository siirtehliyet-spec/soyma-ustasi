import SwiftUI
// Market listesi: reyona göre sıralı, taç ile gez, dokun ve at
struct Urun: Codable, Identifiable { var id = UUID(); var ad: String; var adet = 1; var ok = false; var r = 5 }
struct Liste: Codable { var u: [Urun] = []; var sik: [String: Int] = [:] }
let reyon: [(String, String, Color, [String])] = [(L("Manav", "Produce"), "carrot.fill", .green, ["domates", "salata", "elma", "muz", "soğan", "patates", "limon", "biber", "tomato", "apple", "banana", "onion", "potato", "lemon", "lettuce"]), (L("Süt ve Kahvaltı", "Dairy"), "cup.and.saucer.fill", .cyan, ["süt", "peynir", "yoğurt", "yumurta", "tereyağı", "zeytin", "milk", "cheese", "yogurt", "egg", "butter"]), (L("Et ve Balık", "Meat"), "fish.fill", .red, ["et", "tavuk", "kıyma", "balık", "sucuk", "chicken", "beef", "fish", "meat"]), (L("Fırın", "Bakery"), "birthday.cake.fill", .orange, ["ekmek", "simit", "un", "bread", "flour", "bagel"]), (L("Temizlik", "Cleaning"), "bubbles.and.sparkles.fill", .blue, ["deterjan", "sabun", "peçete", "şampuan", "soap", "tissue", "detergent", "shampoo"]), (L("Diğer", "Other"), "bag.fill", .gray, [])]
func reyonBul(_ s: String) -> Int { let w = s.lowercased().split(separator: " ").map(String.init); return reyon.firstIndex { r in r.3.contains { k in w.contains { $0 == k || (k.count > 3 && $0.hasPrefix(k)) } } } ?? 5 }
@main struct SepetApp: App { var body: some Scene { WindowGroup { NavigationStack { SepetView() } } } }
struct SepetView: View {
    @StateObject var k = Kasa("liste", Liste(), demo: Liste(u: (isTR ? [("Domates", 1), ("Muz", 1), ("Süt", 2), ("Yumurta", 1), ("Tavuk", 1), ("Ekmek", 2)] : [("Tomatoes", 1), ("Banana", 1), ("Milk", 2), ("Eggs", 1), ("Chicken", 1), ("Bread", 2)]).enumerated().map { i, x in Urun(ad: x.0, adet: x.1, ok: i == 1, r: reyonBul(x.0)) }))
    func ekle(_ s: String) { for p in s.replacingOccurrences(of: isTR ? " ve " : " and ", with: ",").split(separator: ",") { let a = p.trimmingCharacters(in: .whitespaces); if a.isEmpty { continue }; if let i = k.v.u.firstIndex(where: { $0.ad.lowercased() == a.lowercased() }) { k.v.u[i].ok = false; k.v.u[i].adet += 1 } else { k.v.u.append(Urun(ad: a.prefix(1).uppercased() + a.dropFirst(), r: reyonBul(a))) }; k.v.sik[a.lowercased(), default: 0] += 1 }; tap(.success) }
    func degis(_ x: Urun) { guard let i = k.v.u.firstIndex(where: { $0.id == x.id }) else { return }; withAnimation(.snappy) { k.v.u[i].ok.toggle() }; tap(k.v.u[i].ok ? .success : .click); if !k.v.u.contains(where: { !$0.ok }) { tap(.notification) } }
    var body: some View {
        let kalan = k.v.u.filter { !$0.ok }.count, dolu = reyon.indices.filter { r in k.v.u.contains { $0.r == r } }
        ScrollViewReader { sc in
        ScrollView {
            VStack(alignment: .leading, spacing: 8) {
                Color.clear.frame(height: 0).id("ust")
                if k.v.u.isEmpty { VStack(spacing: 6) { Image(systemName: "basket.fill").font(yz(38)).foregroundStyle(.green); Text(L("Liste boş", "List is empty")).font(yz(18)); Text(L("Yukarıdaki artıya dokun, söyle ya da yaz", "Tap plus above, then speak or type")).font(yz(14, .medium)).foregroundStyle(.white.opacity(0.7)).multilineTextAlignment(.center) }.frame(maxWidth: .infinity).padding(.vertical, 8) }
                else {
                    VStack(alignment: .leading, spacing: 5) {
                        Text(kalan == 0 ? L("Hepsi alındı", "All done") : L("\(kalan) ürün kaldı", kalan == 1 ? "1 item left" : "\(kalan) items left")).font(yz(20)).contentTransition(.numericText())
                        ProgressView(value: Double(k.v.u.count - kalan), total: Double(max(1, k.v.u.count))).tint(.green)
                    }.padding(.horizontal, 6)
                }
                ForEach(dolu, id: \.self) { r in bolum(r).id("r\(r)") }
                alt.id("alt")
            }.padding(.horizontal, 4)
        }.onAppear { if isDemo, demoSayfa == 1 { sc.scrollTo("alt", anchor: .bottom) }; film([(2.5, { degis(k.v.u[0]) }), (4.2, { ekle(isTR ? "elma" : "apples") }), (4.3, { withAnimation(.smooth) { sc.scrollTo("r\(k.v.u[0].r)", anchor: .top) } }), (6.2, { degis(k.v.u[6]) }), (7.2, { withAnimation(.smooth) { sc.scrollTo("ust", anchor: .top) } }), (7.6, { degis(k.v.u[2]) }), (8.8, { degis(k.v.u[3]) }), (10, { withAnimation(.smooth) { sc.scrollTo("alt", anchor: .bottom) } }), (11.2, { degis(k.v.u[4]) }), (12.4, { degis(k.v.u[5]) }), (14, { withAnimation(.smooth) { sc.scrollTo("ust", anchor: .top) } })]) }
        }.containerBackground(for: .navigation) { Zemin(renk: .green) }
            .toolbar { ToolbarItem(placement: .topBarLeading) { TextFieldLink(prompt: Text(L("süt, ekmek, elma", "milk, bread, apples"))) { Image(systemName: "plus") } onSubmit: { ekle($0) }.accessibilityLabel(L("Ürün ekle", "Add items")) } }
    }
    /// Her reyon tek bir kart
    func bolum(_ r: Int) -> some View {
        let u = k.v.u.filter { $0.r == r }
        return VStack(alignment: .leading, spacing: 4) {
            Label(reyon[r].0, systemImage: reyon[r].1).font(yz(14)).foregroundStyle(reyon[r].2).padding(.leading, 6)
            VStack(spacing: 0) { ForEach(Array(u.enumerated()), id: \.element.id) { j, x in
                Button { degis(x) } label: {
                    HStack(spacing: 9) {
                        Image(systemName: x.ok ? "checkmark.circle.fill" : "circle").font(yz(21, .medium)).foregroundStyle(x.ok ? .green : .white.opacity(0.45)).contentTransition(.symbolEffect(.replace))
                        Text(x.ad).font(yz(17, .medium)).foregroundStyle(x.ok ? .white.opacity(0.5) : .white).lineLimit(1).minimumScaleFactor(0.7); Spacer(minLength: 2)
                        if x.adet > 1 { Text("\(x.adet)").font(yz(14)).monospacedDigit().padding(.horizontal, 8).padding(.vertical, 2).background(.white.opacity(0.16), in: Capsule()) }
                    }.padding(.horizontal, 10).frame(height: 44 * olcek)
                }.buttonStyle(Bas())
                if j < u.count - 1 { Divider().padding(.leading, 40) }
            } }.background(.white.opacity(0.12), in: RoundedRectangle(cornerRadius: 18, style: .continuous))
        }
    }
    @ViewBuilder var alt: some View {
        let s = Array(k.v.sik.sorted { $0.value > $1.value }.map(\.key).filter { a in !k.v.u.contains { $0.ad.lowercased() == a } }.prefix(4))
        VStack(spacing: 6) {
            if !s.isEmpty { Text(L("Sık alınanlar", "Often bought")).font(yz(14)).foregroundStyle(.white.opacity(0.7)).frame(maxWidth: .infinity, alignment: .leading).padding(.leading, 6); ForEach(s, id: \.self) { a in Button(a.capitalized) { ekle(a) }.buttonStyle(Kucuk()) } }
            if k.v.u.contains(where: \.ok) { Button(L("Alınanları temizle", "Clear bought")) { withAnimation { k.v.u.removeAll(where: \.ok) }; tap() }.buttonStyle(Kucuk()) }
            NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }.buttonStyle(Kucuk())
        }
    }
}
