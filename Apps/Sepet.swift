import SwiftUI
// Market listesi: reyona göre sıralı, taç ile gez, dokun ve at
struct Urun: Codable, Identifiable { var id = UUID(); var ad: String; var adet = 1; var ok = false; var r = 5 }
struct Liste: Codable { var u: [Urun] = []; var sik: [String: Int] = [:] }
let reyon: [(String, String, Color, [String])] = [(L("Manav", "Produce"), "carrot.fill", .green, ["domates", "salata", "elma", "muz", "soğan", "patates", "limon", "biber", "tomato", "apple", "banana", "onion", "potato", "lemon", "lettuce"]), (L("Süt ve Kahvaltı", "Dairy"), "cup.and.saucer.fill", .cyan, ["süt", "peynir", "yoğurt", "yumurta", "tereyağı", "zeytin", "milk", "cheese", "yogurt", "egg", "butter"]), (L("Et ve Balık", "Meat"), "fish.fill", .red, ["et", "tavuk", "kıyma", "balık", "sucuk", "chicken", "beef", "fish", "meat"]), (L("Fırın", "Bakery"), "birthday.cake.fill", .orange, ["ekmek", "simit", "un", "bread", "flour", "bagel"]), (L("Temizlik", "Cleaning"), "bubbles.and.sparkles.fill", .blue, ["deterjan", "sabun", "peçete", "şampuan", "soap", "tissue", "detergent", "shampoo"]), (L("Diğer", "Other"), "bag.fill", .gray, [])]
func reyonBul(_ s: String) -> Int { let w = s.lowercased().split(separator: " ").map(String.init); return reyon.firstIndex { r in r.3.contains { k in w.contains { $0 == k || (k.count > 3 && $0.hasPrefix(k)) } } } ?? 5 }
@main struct SepetApp: App { var body: some Scene { WindowGroup { NavigationStack { SepetView() } } } }
struct SepetView: View {
    @StateObject var k = Kasa("liste", Liste(), demo: Liste(u: (isTR ? [("Domates", 1), ("Muz", 1), ("Süt", 2), ("Yumurta", 1), ("Tavuk", 1), ("Ekmek", 2)] : [("Tomatoes", 1), ("Banana", 1), ("Milk", 2), ("Eggs", 1), ("Chicken", 1), ("Bread", 2)]).enumerated().map { i, x in Urun(ad: x.0, adet: x.1, ok: i == 1, r: reyonBul(x.0)) })); @State var yeni = ""
    func ekle(_ s: String) { for p in s.replacingOccurrences(of: isTR ? " ve " : " and ", with: ",").split(separator: ",") { let a = p.trimmingCharacters(in: .whitespaces); if a.isEmpty { continue }; if let i = k.v.u.firstIndex(where: { $0.ad.lowercased() == a.lowercased() }) { k.v.u[i].ok = false; k.v.u[i].adet += 1 } else { k.v.u.append(Urun(ad: a.prefix(1).uppercased() + a.dropFirst(), r: reyonBul(a))) }; k.v.sik[a.lowercased(), default: 0] += 1 }; tap(.success) }
    var body: some View {
        let kalan = k.v.u.filter { !$0.ok }.count
        List {
            TextField(L("Ekle: süt, ekmek, elma", "Add: milk, bread, apples"), text: $yeni).onSubmit { ekle(yeni); yeni = "" }.listRowBackground(RoundedRectangle(cornerRadius: 12).fill(.yellow.opacity(0.28)))
            ForEach(reyon.indices, id: \.self) { r in let u = k.v.u.filter { $0.r == r }; if !u.isEmpty {
                Section { ForEach(u) { x in Button { if let i = k.v.u.firstIndex(where: { $0.id == x.id }) { k.v.u[i].ok.toggle(); tap(k.v.u[i].ok ? .success : .click); if !k.v.u.contains(where: { !$0.ok }) { tap(.notification) } } } label: { HStack { Image(systemName: x.ok ? "checkmark.circle.fill" : "circle").foregroundStyle(x.ok ? .green : reyon[r].2); Text(x.ad).strikethrough(x.ok).foregroundStyle(x.ok ? .secondary : .primary); Spacer(); if x.adet > 1 { Text("×\(x.adet)").bold().foregroundStyle(.yellow) } }.font(.system(.body, design: .rounded)) }.swipeActions { Button(role: .destructive) { k.v.u.removeAll { $0.id == x.id } } label: { Image(systemName: "trash") } } } } header: { Label(reyon[r].0, systemImage: reyon[r].1).foregroundStyle(reyon[r].2) } } }
            let s = k.v.sik.sorted { $0.value > $1.value }.map(\.key).filter { a in !k.v.u.contains { $0.ad.lowercased() == a } }.prefix(4)
            if !s.isEmpty { Section(L("Sık alınanlar", "Often bought")) { ForEach(Array(s), id: \.self) { a in Button(a.capitalized) { ekle(a) } } } }
            if k.v.u.contains(where: \.ok) { Button(L("Alınanları temizle", "Clear bought")) { k.v.u.removeAll(where: \.ok); tap() } }
            NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
        }.navigationTitle(kalan == 0 ? L("Sepet", "Basket") : L("\(kalan) kaldı", "\(kalan) left"))
    }
}
