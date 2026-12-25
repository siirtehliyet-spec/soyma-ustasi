import SwiftUI
import CoreLocation
// Park yeri: ok ile arabaya götürür; kat, sütun ve süre hatırlatır
struct Park: Codable { var la: Double; var lo: Double; var t = Date(); var kat = 0; var yer = ""; var bitis: Date? }
struct Kayitli: Codable { var p: Park? }
@main struct ParkApp: App { var body: some Scene { WindowGroup { NavigationStack { ParkView() } } } }
final class Konum: NSObject, ObservableObject, CLLocationManagerDelegate {
    let m = CLLocationManager(); @Published var y: CLLocation?; @Published var yon: Double = 0; @Published var red = false; var bekle: ((CLLocation) -> Void)?
    override init() { super.init(); m.delegate = self; m.desiredAccuracy = kCLLocationAccuracyBest }
    func ac() { guard !isDemo else { return }; if m.authorizationStatus == .notDetermined { m.requestWhenInUseAuthorization() }; m.startUpdatingLocation(); if CLLocationManager.headingAvailable() { m.startUpdatingHeading() } }
    func kapat() { m.stopUpdatingLocation(); m.stopUpdatingHeading() }
    func locationManager(_ x: CLLocationManager, didUpdateLocations l: [CLLocation]) { guard let s = l.last else { return }; y = s; if s.horizontalAccuracy < 50, let b = bekle { bekle = nil; b(s) } }
    func locationManager(_ x: CLLocationManager, didUpdateHeading h: CLHeading) { yon = h.trueHeading >= 0 ? h.trueHeading : h.magneticHeading }
    func locationManager(_ x: CLLocationManager, didFailWithError e: Error) {}
    func locationManagerDidChangeAuthorization(_ x: CLLocationManager) { red = x.authorizationStatus == .denied; if x.authorizationStatus == .authorizedWhenInUse { x.startUpdatingLocation() } }
}
func aci(_ a: CLLocationCoordinate2D, _ b: CLLocationCoordinate2D) -> Double { let r = Double.pi / 180, d = (b.longitude - a.longitude) * r, y = sin(d) * cos(b.latitude * r), x = cos(a.latitude * r) * sin(b.latitude * r) - sin(a.latitude * r) * cos(b.latitude * r) * cos(d); return atan2(y, x) / r }
struct ParkView: View {
    @StateObject var k = Kasa("park", Kayitli(), demo: Kayitli(p: demoSayfa == 2 ? nil : Park(la: 37.93, lo: 41.94, t: Date().addingTimeInterval(-3900), kat: -2, yer: "C14", bitis: Date().addingTimeInterval(2500)))); @StateObject var g = Konum(); @State var ariyor = false; @State var sy = demoSayfa; @State var fm = 184; @State var fa = 38.0
    var body: some View {
        Group { if let p = k.v.p { bul(p) } else {
            VStack(spacing: 6) {
                Button { kaydet() } label: {
                    VStack(spacing: 8) {
                        ZStack { Circle().fill(Color.blue.gradient); if ariyor { ProgressView() } else { Image(systemName: "parkingsign").font(yz(44, .bold)).foregroundStyle(.white) } }.frame(width: 100 * olcek, height: 100 * olcek)
                        Text(ariyor ? L("Konum alınıyor", "Getting location") : L("Buraya park ettim", "I parked here")).font(yz(17)).lineLimit(1).minimumScaleFactor(0.7)
                    }.frame(maxWidth: .infinity, maxHeight: .infinity)
                }.buttonStyle(Bas())
                if g.red { Text(L("Ayarlar'dan konum iznini aç", "Allow location in Settings")).font(.caption2).foregroundStyle(.orange) }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }.font(.caption2).buttonStyle(.plain).foregroundStyle(.white.opacity(0.7))
            }.containerBackground(for: .navigation) { Zemin(renk: .blue) }
        } }.onAppear { g.ac(); Haber.izin(); sy = demoSayfa == 2 ? 0 : demoSayfa; film([(2.5, { k.v.p = Park(la: 37.93, lo: 41.94, kat: -2, yer: "C14", bitis: Date().addingTimeInterval(2500)) })]); for j in 1...19 { film([(4.5 + Double(j) * 0.5, { fm = 184 - j * 9; fa = 38 - Double(j) * 7.5 + 60 * sin(Double(j) * 0.42) })]) } }.onDisappear { g.kapat() }
    }
    func bul(_ p: Park) -> some View {
        let h = CLLocation(latitude: p.la, longitude: p.lo), m = isDemo ? fm : g.y.map { Int($0.distance(from: h)) }, a = isDemo ? fa : g.y.map { aci($0.coordinate, h.coordinate) - g.yon } ?? 0
        return TabView(selection: $sy) {
            let yakin = (m ?? 999) < 20, renk: Color = yakin ? .green : .blue
            VStack(alignment: .leading, spacing: 0) {
                ZStack {
                    Circle().stroke(.white.opacity(0.16), lineWidth: 5)
                    Circle().trim(from: 0, to: 0.12).stroke(.white, style: StrokeStyle(lineWidth: 5, lineCap: .round)).rotationEffect(.degrees(-90 - 21.6 + a))
                    Image(systemName: "arrow.up").font(yz(58, .bold)).foregroundStyle(.white).rotationEffect(.degrees(a))
                }.padding(4).frame(maxWidth: .infinity, maxHeight: .infinity).animation(.easeOut(duration: 0.25), value: a)
                HStack(alignment: .bottom) {
                    VStack(alignment: .leading, spacing: -3) {
                        Text(m.map { $0 < 1000 ? "\($0) m" : (Double($0) / 1000).formatted(.number.precision(.fractionLength(1))) + " km" } ?? "…").font(yz(34)).monospacedDigit().contentTransition(.numericText()).lineLimit(1).minimumScaleFactor(0.7)
                        if p.kat != 0 || !p.yer.isEmpty { Text(L("Kat \(p.kat)", "Level \(p.kat)") + (p.yer.isEmpty ? "" : " · \(p.yer)")).font(yz(15, .medium)).foregroundStyle(.white.opacity(0.8)).lineLimit(1) }
                    }
                    Spacer(minLength: 4)
                    if let x = p.bitis, x > Date() { HStack(spacing: 4) { Image(systemName: "timer"); Text(x, style: .timer).monospacedDigit() }.font(yz(14)).foregroundStyle(.orange).lineLimit(1).fixedSize().padding(.horizontal, 10).frame(height: 32 * olcek).cam(Capsule()) }
                }
            }.padding(.horizontal, 10).padding(.bottom, 10).ignoresSafeArea(.container, edges: .bottom).containerBackground(for: .tabView) { Zemin(renk: renk) }.tag(0)
            Form {
                Ayar(L("Kat \(p.kat)", "Level \(p.kat)"), value: Binding(get: { k.v.p?.kat ?? 0 }, set: { k.v.p?.kat = $0 }), in: -9...20)
                TextField(L("Sütun, örn. C14", "Spot, e.g. C14"), text: Binding(get: { k.v.p?.yer ?? "" }, set: { k.v.p?.yer = $0 }))
                Section(L("Park süresi", "Meter")) { ForEach([30, 60, 120], id: \.self) { d in Button(L("\(d) dk", "\(d) min")) { k.v.p?.bitis = Date().addingTimeInterval(Double(d) * 60); Haber.sil("prk"); Haber.kur("prk", L("Park süren bitiyor", "Parking time is ending"), L("10 dakika kaldı", "10 minutes left"), Double(d - 10) * 60); tap(.success) } } }
                Button(L("Arabayı buldum", "Found my car"), role: .destructive) { k.v.p = nil; Haber.sil("prk"); tap(.success) }
            }.containerBackground(for: .tabView) { Zemin(renk: .blue) }.tag(1)
        }.tabViewStyle(.verticalPage)
    }
    func kaydet() { ariyor = true; g.bekle = { s in k.v.p = Park(la: s.coordinate.latitude, lo: s.coordinate.longitude); ariyor = false; tap(.success) }; g.ac(); if let y = g.y, y.horizontalAccuracy < 50, y.timestamp.timeIntervalSinceNow > -15 { g.bekle?(y); g.bekle = nil } }
}
