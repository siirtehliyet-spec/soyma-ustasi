import SwiftUI
// Ağırlık çalışması: set, tekrar, kilo ve dinlenme
struct Hareket: Codable, Identifiable, Hashable { var id = UUID(); var ad: String; var kg = 20.0; var tek = 10; var dinlen = 90; var bar = false; var setler: [SetK] = [] }
struct SetK: Codable, Hashable { var t = Date(); var kg: Double; var tek: Int }
@main struct SetArasiApp: App { var body: some Scene { WindowGroup { SetListe() } } }
struct SetListe: View {
    @StateObject var k = Kasa("hareket", [Hareket(ad: L("Göğüs Press", "Bench Press"), kg: 40, bar: true), Hareket(ad: L("Squat", "Squat"), kg: 50, dinlen: 120, bar: true), Hareket(ad: L("Sırt Çekiş", "Lat Pulldown"), kg: 35), Hareket(ad: L("Omuz Press", "Shoulder Press"), kg: 20)], demo: [Hareket(ad: L("Göğüs Press", "Bench Press"), kg: 62.5, tek: 8, bar: true, setler: [SetK(kg: 60, tek: 10), SetK(kg: 60, tek: 9), SetK(kg: 62.5, tek: 8)]), Hareket(ad: L("Sırt Çekiş", "Lat Pulldown"), kg: 45)])
    @State var yol: [UUID] = []; @State var yeni = ""
    var body: some View {
        NavigationStack(path: $yol) {
            List {
                ForEach(k.v) { h in NavigationLink(value: h.id) { VStack(alignment: .leading) { Text(h.ad).font(.system(.headline, design: .rounded)); Text(L("Bugün \(bugun(h).count) set · \(kgs(h.kg)) kg", "Today \(bugun(h).count) sets · \(kgs(h.kg)) kg")).font(.caption2).foregroundStyle(.orange) } } }.onDelete { k.v.remove(atOffsets: $0) }
                TextField(L("Hareket ekle", "Add exercise"), text: $yeni).onSubmit { if !yeni.isEmpty { k.v.append(Hareket(ad: yeni)); yeni = "" } }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }
            }.baslik(L("Set Arası", "Set Rest"), .orange).containerBackground(for: .navigation) { Zemin(renk: .orange) }.navigationDestination(for: UUID.self) { id in if let i = k.v.firstIndex(where: { $0.id == id }) { SetEkran(h: $k.v[i]) } }
        }.onAppear { Haber.izin(); if isDemo, yol.isEmpty, demoSayfa < 3 { yol = [k.v[demoSayfa == 2 ? 1 : 0].id] } }
    }
}
func bugun(_ h: Hareket) -> [SetK] { h.setler.filter { Calendar.current.isDateInToday($0.t) } }
func kgs(_ x: Double) -> String { x == x.rounded() ? "\(Int(x))" : x.formatted(.number.precision(.fractionLength(1))) }
/// Halterin bir yanına takılacak plakalar (bar 20 kg)
func plakalar(_ kg: Double) -> [Double] { var x = (kg - 20) / 2, l: [Double] = []; for p in [25.0, 20, 15, 10, 5, 2.5, 1.25] { while x >= p - 0.001, l.count < 7 { l.append(p); x -= p } }; return l }
func plakaRenk(_ p: Double) -> Color { switch p { case 25: rgb(0.88, 0.16, 0.16); case 20: rgb(0.16, 0.40, 0.92); case 15: rgb(0.98, 0.78, 0.12); case 10: rgb(0.16, 0.66, 0.32); case 5: .white; case 2.5: rgb(0.95, 0.40, 0.32); default: rgb(0.68, 0.70, 0.74) } }
func plakaBoy(_ p: Double) -> CGFloat { switch p { case 20...: 1; case 15: 0.88; case 10: 0.76; case 5: 0.56; case 2.5: 0.44; default: 0.36 } }
struct Halter: View {
    var kg: Double
    var body: some View {
        let l = plakalar(kg)
        HStack(spacing: 2.5) { Capsule().fill(.white.opacity(0.35)).frame(width: 14, height: 5); yan(l.reversed()); Capsule().fill(.white.opacity(0.35)).frame(height: 5); yan(l); Capsule().fill(.white.opacity(0.35)).frame(width: 14, height: 5) }.frame(height: 36 * olcek)
    }
    func yan(_ l: [Double]) -> some View { ForEach(Array(l.enumerated()), id: \.offset) { _, p in Capsule().fill(plakaRenk(p).gradient).frame(width: p >= 5 ? 9 : 6, height: 36 * olcek * plakaBoy(p)) } }
}
struct SetEkran: View {
    @Binding var h: Hareket; @State var bitis: Date? = isDemo && demoSayfa == 0 ? Date().addingTimeInterval(52) : nil; @FocusState var odak: Int?
    let tur = Color.orange
    var body: some View {
        TimelineView(.periodic(from: .now, by: 1)) { c in
            let kalan = bitis.map { Int(ceil($0.timeIntervalSince(c.date))) } ?? 0
            if kalan > 0 { dinlenme(kalan) } else { giris }
        }.baslik(h.ad, tur)
            .containerBackground(for: .navigation) { Zemin(renk: tur) }
    }
    func dinlenme(_ kalan: Int) -> some View {
        let n = bugun(h).count
        return ZStack(alignment: .bottom) {
            ZStack {
                Halka(oran: Double(kalan) / Double(max(kalan, h.dinlen)), renk: tur, kalin: 11 * olcek)
                VStack(spacing: 0) {
                    Text(dk(kalan)).font(yz(50, .medium)).monospacedDigit().contentTransition(.numericText(countsDown: true))
                    Text(L("\(n) set bitti", "\(n) sets done")).font(yz(14, .medium)).foregroundStyle(.white.opacity(0.7))
                }
            }.frame(maxWidth: .infinity, maxHeight: .infinity)
            HStack { Button("+15") { uzat(15) }.buttonStyle(Yuvarlak()); Spacer(); Button { bitis = nil; Haber.sil("din") } label: { Image(systemName: "forward.end.fill") }.buttonStyle(Yuvarlak(renk: tur)).accessibilityLabel(L("Atla", "Skip")) }
        }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom)
    }
    var giris: some View {
        VStack(spacing: 6) {
            Button { h.bar.toggle(); tap() } label: {
                VStack(spacing: 4) {
                    if h.bar { Halter(kg: h.kg); Text(plakalar(h.kg).isEmpty ? L("Boş bar, 20 kg", "Empty bar, 20 kg") : L("Her yana ", "Each side ") + plakalar(h.kg).map { kgs2($0) }.joined(separator: " + ")).font(yz(13, .medium)).foregroundStyle(.white.opacity(0.7)).lineLimit(1).minimumScaleFactor(0.7) }
                    else { Image(systemName: "dumbbell.fill").font(yz(30)).foregroundStyle(tur); Text(L("Bugün \(bugun(h).count) set", "\(bugun(h).count) sets today")).font(yz(13, .medium)).foregroundStyle(.white.opacity(0.7)) }
                }.frame(maxWidth: .infinity, maxHeight: .infinity)
            }.buttonStyle(Bas())
            HStack(spacing: 6) {
                deger(kgs(h.kg), "kg", 0).focusable().focused($odak, equals: 0).digitalCrownRotation($h.kg, from: 0, through: 400, by: 2.5, sensitivity: .low, isHapticFeedbackEnabled: true)
                deger("\(h.tek)", L("tekrar", "reps"), 1).focusable().focused($odak, equals: 1).digitalCrownRotation(Binding(get: { Double(h.tek) }, set: { h.tek = Int($0.rounded()) }), from: 1, through: 50, by: 1, sensitivity: .low, isHapticFeedbackEnabled: true)
            }
            Button(L("Set \(bugun(h).count + 1) bitti", "Finish set \(bugun(h).count + 1)")) { bitir() }.buttonStyle(Dolgun(renk: tur))
        }.padding(.top, 8).padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom).onAppear { odak = 0; if bugun(h).count < 4 { film([(2, { h.kg += 2.5 }), (2.7, { h.kg += 2.5 }), (3.4, { h.kg += 2.5 }), (5.5, { bitir() }), (9.5, { uzat(15) }), (12.5, { bitis = Date().addingTimeInterval(4.9) })]) } }
    }
    func kgs2(_ x: Double) -> String { x == x.rounded() ? "\(Int(x))" : x.formatted(.number.precision(.fractionLength(0...2))) }
    func deger(_ s: String, _ b: String, _ i: Int) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 3) { Text(s).font(yz(27, .semibold)).foregroundStyle(odak == i ? tur : .white).minimumScaleFactor(0.5).lineLimit(1); Text(b).font(yz(13, .medium)).foregroundStyle(.white.opacity(0.7)).lineLimit(1).minimumScaleFactor(0.7) }
            .padding(.horizontal, 6).frame(maxWidth: .infinity).frame(height: 44 * olcek).background(.white.opacity(odak == i ? 0.2 : 0.1), in: RoundedRectangle(cornerRadius: 14, style: .continuous)).onTapGesture { odak = i }
    }
    func bitir() { h.setler.append(SetK(kg: h.kg, tek: h.tek)); bitis = Date().addingTimeInterval(Double(h.dinlen)); tap(.success); Haber.sil("din"); Haber.kur("din", L("Dinlenme bitti", "Rest is over"), h.ad, Double(h.dinlen)) }
    func uzat(_ s: Double) { guard let b = bitis else { return }; let y = b.addingTimeInterval(s); bitis = y; h.dinlen += 0; Haber.sil("din"); Haber.kur("din", L("Dinlenme bitti", "Rest is over"), h.ad, y.timeIntervalSinceNow); tap() }
}
