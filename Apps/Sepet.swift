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
        let kalan = k.v.u.filter { !$0.ok }.count, dolu = reyon.indices.filter { r in k.v.u.contains { $0.r == r } }, simdi = dolu.first { r in k.v.u.contains { $0.r == r && !$0.ok } }
        ScrollViewReader { sc in
        ScrollView {
            LazyVStack(alignment: .leading, spacing: 0) {
                HStack(spacing: 8) {
                    VStack(alignment: .leading, spacing: -2) {
                        Text(k.v.u.isEmpty ? L("Liste boş", "List is empty") : kalan == 0 ? L("Hepsi tamam", "All done") : "\(kalan)").font(yz(kalan == 0 ? 21 : 44, .black, .default, .condensed)).contentTransition(.numericText())
                        if kalan > 0 { Text(L("ürün kaldı", kalan == 1 ? "item left" : "items left")).font(yz(14, .semibold)).foregroundStyle(.white.opacity(0.75)) }
                    }; Spacer()
                    TextFieldLink(prompt: Text(L("süt, ekmek, elma", "milk, bread, apples"))) { Image(systemName: "plus").font(.system(size: 22, weight: .heavy)).foregroundStyle(.black).frame(width: 50, height: 50).background(rgb(1, 0.82, 0.2), in: Circle()) } onSubmit: { ekle($0) }.buttonStyle(.plain).accessibilityLabel(L("Ürün ekle", "Add items"))
                }.padding(.horizontal, 8).padding(.bottom, 8)
                ForEach(dolu, id: \.self) { r in
                    durak(r, simdi == r, ilk: r == dolu.first)
                    ForEach(k.v.u.filter { $0.r == r }) { x in urun(x, r) }
                }
                alt.padding(.top, 12).id("alt")
            }.padding(.horizontal, 4)
        }.onAppear { if isDemo, demoSayfa == 1 { sc.scrollTo("alt", anchor: .bottom) } }
        }.containerBackground(for: .navigation) { LinearGradient(colors: [rgb(0.10, 0.33, 0.20), rgb(0.02, 0.09, 0.06)], startPoint: .top, endPoint: .center) }
    }
    /// Reyonlar bir hattın durakları gibi sıralanır
    func durak(_ r: Int, _ acik: Bool, ilk: Bool) -> some View {
        HStack(spacing: 8) {
            ZStack {
                VStack(spacing: 0) { Rectangle().fill(ilk ? .clear : .white.opacity(0.28)); Rectangle().fill(.white.opacity(0.28)) }.frame(width: 4)
                Image(systemName: reyon[r].1).font(.system(size: 14, weight: .bold)).foregroundStyle(acik ? .black : .white).frame(width: 32, height: 32).background(acik ? reyon[r].2 : rgb(0.2, 0.24, 0.22), in: Circle()).overlay(Circle().stroke(reyon[r].2, lineWidth: 2.5))
            }.frame(width: 34, height: 42)
            Text(reyon[r].0).font(yz(17, .heavy, .default, .condensed)).foregroundStyle(reyon[r].2).lineLimit(1).minimumScaleFactor(0.7); Spacer(minLength: 0)
        }
    }
    func urun(_ x: Urun, _ r: Int) -> some View {
        Button { degis(x) } label: {
            HStack(spacing: 8) {
                ZStack { Rectangle().fill(.white.opacity(0.28)).frame(width: 4); Circle().fill(x.ok ? reyon[r].2 : .black).frame(width: 18).overlay(Circle().stroke(reyon[r].2, lineWidth: 2.5)); if x.ok { Image(systemName: "checkmark").font(.system(size: 9, weight: .black)).foregroundStyle(.black) } }.frame(width: 34)
                HStack { Text(x.ad).font(yz(18, .semibold)).strikethrough(x.ok).lineLimit(1).minimumScaleFactor(0.7); Spacer(minLength: 2); if x.adet > 1 { Text("×\(x.adet)").font(yz(16, .heavy)).foregroundStyle(rgb(1, 0.82, 0.2)) } }
                    .padding(.horizontal, 12).frame(height: 40).background(.white.opacity(x.ok ? 0.05 : 0.14), in: RoundedRectangle(cornerRadius: 13)).opacity(x.ok ? 0.55 : 1)
            }.frame(height: 46)
        }.buttonStyle(Bas())
    }
    @ViewBuilder var alt: some View {
        let s = Array(k.v.sik.sorted { $0.value > $1.value }.map(\.key).filter { a in !k.v.u.contains { $0.ad.lowercased() == a } }.prefix(4))
        VStack(spacing: 6) {
            if !s.isEmpty { Text(L("Sık alınanlar", "Often bought")).font(yz(14, .semibold)).foregroundStyle(.white.opacity(0.75)).frame(maxWidth: .infinity, alignment: .leading); ForEach(s, id: \.self) { a in Button("+ " + a.capitalized) { ekle(a) }.buttonStyle(Kucuk()) } }
            if k.v.u.contains(where: \.ok) { Button(L("Alınanları temizle", "Clear bought")) { withAnimation { k.v.u.removeAll(where: \.ok) }; tap() }.buttonStyle(Kucuk()) }
            NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }.buttonStyle(Kucuk())
        }
    }
}
