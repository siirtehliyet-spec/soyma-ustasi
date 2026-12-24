import SwiftUI
// Ağırlık çalışması: set, tekrar, kilo ve dinlenme
struct Hareket: Codable, Identifiable, Hashable { var id = UUID(); var ad: String; var kg = 20.0; var tek = 10; var dinlen = 90; var setler: [SetK] = [] }
struct SetK: Codable, Hashable { var t = Date(); var kg: Double; var tek: Int }
@main struct SetArasiApp: App { var body: some Scene { WindowGroup { SetListe() } } }
struct SetListe: View {
    @StateObject var k = Kasa("hareket", [Hareket(ad: L("Göğüs Press", "Bench Press"), kg: 40), Hareket(ad: L("Squat", "Squat"), kg: 50, dinlen: 120), Hareket(ad: L("Sırt Çekiş", "Lat Pulldown"), kg: 35), Hareket(ad: L("Omuz Press", "Shoulder Press"), kg: 20)], demo: [Hareket(ad: L("Göğüs Press", "Bench Press"), kg: 62.5, tek: 8, setler: [SetK(kg: 60, tek: 10), SetK(kg: 60, tek: 9), SetK(kg: 62.5, tek: 8)])])
    @State var yol: [UUID] = []; @State var yeni = ""
    var body: some View {
        NavigationStack(path: $yol) {
            List {
                ForEach(k.v) { h in NavigationLink(value: h.id) { VStack(alignment: .leading) { Text(h.ad).font(.system(.headline, design: .rounded)); Text(L("Bugün \(bugun(h).count) set · \(kgs(h.kg)) kg", "Today \(bugun(h).count) sets · \(kgs(h.kg)) kg")).font(.caption2).foregroundStyle(.orange) } } }.onDelete { k.v.remove(atOffsets: $0) }
                TextField(L("Hareket ekle", "Add exercise"), text: $yeni).onSubmit { if !yeni.isEmpty { k.v.append(Hareket(ad: yeni)); yeni = "" } }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.navigationTitle(L("Set Arası", "Set Rest")).navigationDestination(for: UUID.self) { id in if let i = k.v.firstIndex(where: { $0.id == id }) { SetEkran(h: $k.v[i]) } }
        }.onAppear { Haber.izin(); if isDemo, yol.isEmpty { yol = [k.v[0].id] } }
    }
}
func bugun(_ h: Hareket) -> [SetK] { h.setler.filter { Calendar.current.isDateInToday($0.t) } }
func kgs(_ x: Double) -> String { x == x.rounded() ? "\(Int(x))" : String(format: "%.1f", x) }
struct SetEkran: View {
    @Binding var h: Hareket; @State var bitis: Date? = isDemo ? Date().addingTimeInterval(52) : nil; @FocusState var odak: Int?
    var body: some View {
        TimelineView(.periodic(from: .now, by: 1)) { c in
            let kalan = bitis.map { Int(ceil($0.timeIntervalSince(c.date))) } ?? 0
            VStack(spacing: 5) {
                if kalan > 0 {
                    ZStack { Halka(oran: Double(kalan) / Double(h.dinlen), renk: .orange, kalin: 11); VStack(spacing: -2) { Text(L("DİNLEN", "REST")).font(.system(size: 12, weight: .heavy, design: .rounded)).foregroundStyle(.orange); Text(dk(kalan)).font(.system(size: 36, weight: .black, design: .rounded).monospacedDigit()); Text("SET \(bugun(h).count + 1)").font(.system(size: 12, weight: .bold, design: .rounded)).foregroundStyle(.secondary) } }.padding(.top, 2)
                    HStack { Button("+15") { uzat(15) }; Button(L("Atla", "Skip")) { bitis = nil; Haber.sil("din") } }.buttonStyle(Kucuk())
                } else {
                    HStack(spacing: 6) {
                        deger(kgs(h.kg), "kg", 0).focusable().focused($odak, equals: 0).digitalCrownRotation($h.kg, from: 0, through: 400, by: 2.5, sensitivity: .low, isHapticFeedbackEnabled: true)
                        deger("\(h.tek)", L("tekrar", "reps"), 1).focusable().focused($odak, equals: 1).digitalCrownRotation(Binding(get: { Double(h.tek) }, set: { h.tek = Int($0.rounded()) }), from: 1, through: 50, by: 1, sensitivity: .low, isHapticFeedbackEnabled: true)
                    }
                    Button(L("Set \(bugun(h).count + 1) bitti", "Set \(bugun(h).count + 1) done")) { bitir() }.buttonStyle(Dolgun(renk: .orange))
                    Text(L("Hacim \(kgs(bugun(h).reduce(0) { $0 + $1.kg * Double($1.tek) })) kg", "Volume \(kgs(bugun(h).reduce(0) { $0 + $1.kg * Double($1.tek) })) kg")).font(.caption2).foregroundStyle(.secondary)
                }
            }
        }.navigationTitle(h.ad).padding(.horizontal, 10).padding(.bottom, 8).ignoresSafeArea(.container, edges: .bottom)
    }
    func deger(_ s: String, _ b: String, _ i: Int) -> some View { VStack(spacing: -2) { Text(s).font(.system(size: 34, weight: .black, design: .rounded)).minimumScaleFactor(0.5).lineLimit(1); Text(b).font(.caption2).foregroundStyle(.secondary) }.frame(maxWidth: .infinity, minHeight: 66).background(.white.opacity(0.12), in: RoundedRectangle(cornerRadius: 16)).overlay(RoundedRectangle(cornerRadius: 16).stroke(odak == i ? .orange : .clear, lineWidth: 2.5)).onTapGesture { odak = i } }
    func bitir() { h.setler.append(SetK(kg: h.kg, tek: h.tek)); bitis = Date().addingTimeInterval(Double(h.dinlen)); tap(.success); Haber.sil("din"); Haber.kur("din", L("Dinlenme bitti", "Rest is over"), h.ad, Double(h.dinlen)) }
    func uzat(_ s: Double) { guard let b = bitis else { return }; let y = b.addingTimeInterval(s); bitis = y; h.dinlen += 0; Haber.sil("din"); Haber.kur("din", L("Dinlenme bitti", "Rest is over"), h.ad, y.timeIntervalSinceNow); tap() }
}
