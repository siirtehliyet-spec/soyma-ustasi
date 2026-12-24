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
    @StateObject var k = Kasa("park", Kayitli(), demo: Kayitli(p: Park(la: 37.93, lo: 41.94, t: Date().addingTimeInterval(-3900), kat: -2, yer: "C14", bitis: Date().addingTimeInterval(2500)))); @StateObject var g = Konum(); @State var ariyor = false; @State var ayr = false
    var body: some View {
        Group { if let p = k.v.p { bul(p) } else {
            VStack(spacing: 8) { Button { kaydet() } label: { VStack(spacing: 4) { if ariyor { ProgressView() } else { Image(systemName: "parkingsign.circle.fill").font(.system(size: 54)) }; Text(ariyor ? L("Konum alınıyor", "Getting location") : L("Buraya park ettim", "I parked here")).font(.system(.headline, design: .rounded)) }.frame(maxWidth: .infinity, maxHeight: .infinity).background(Color.blue.gradient, in: RoundedRectangle(cornerRadius: 24)) }.buttonStyle(.plain); if g.red { Text(L("Ayarlar'dan konum iznini aç", "Allow location in Settings")).font(.caption2).foregroundStyle(.orange) }; NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }.font(.caption2).buttonStyle(.plain).foregroundStyle(.secondary) }
        } }.onAppear { g.ac(); Haber.izin() }.onDisappear { g.kapat() }
    }
    func bul(_ p: Park) -> some View {
        let h = CLLocation(latitude: p.la, longitude: p.lo), m = isDemo ? 184 : g.y.map { Int($0.distance(from: h)) }, a = isDemo ? 38 : g.y.map { aci($0.coordinate, h.coordinate) - g.yon } ?? 0
        return TabView {
            VStack(spacing: 3) {
                ZStack { Circle().stroke(.white.opacity(0.18), lineWidth: 8); ForEach(0..<24, id: \.self) { i in Capsule().fill(.white.opacity(i % 6 == 0 ? 0.8 : 0.3)).frame(width: 2, height: 7).offset(y: -52).rotationEffect(.degrees(Double(i) * 15)) }; Image(systemName: "location.north.fill").font(.system(size: 46, weight: .bold)).foregroundStyle(.blue).rotationEffect(.degrees(a)).animation(.easeOut(duration: 0.25), value: a) }.frame(width: 118, height: 118)
                Text(m.map { $0 < 1000 ? "\($0) m" : String(format: "%.1f km", Double($0) / 1000) } ?? "…").font(.system(size: 30, weight: .black, design: .rounded))
                HStack { if p.kat != 0 || !p.yer.isEmpty { Label(L("Kat \(p.kat)", "Level \(p.kat)") + (p.yer.isEmpty ? "" : " · \(p.yer)"), systemImage: "building.2.fill").foregroundStyle(.yellow) }; if let b = p.bitis, b > Date() { Text(b, style: .timer).foregroundStyle(.orange).monospacedDigit().frame(width: 52) } }.font(.system(size: 13, weight: .bold, design: .rounded)).lineLimit(1)
            }
            Form {
                Stepper(L("Kat \(p.kat)", "Level \(p.kat)"), value: Binding(get: { k.v.p?.kat ?? 0 }, set: { k.v.p?.kat = $0 }), in: -9...20)
                TextField(L("Sütun, örn. C14", "Spot, e.g. C14"), text: Binding(get: { k.v.p?.yer ?? "" }, set: { k.v.p?.yer = $0 }))
                Section(L("Park süresi", "Meter")) { ForEach([30, 60, 120], id: \.self) { d in Button(L("\(d) dk", "\(d) min")) { k.v.p?.bitis = Date().addingTimeInterval(Double(d) * 60); Haber.sil("prk"); Haber.kur("prk", L("Park süren bitiyor", "Parking time is ending"), L("10 dakika kaldı", "10 minutes left"), Double(d - 10) * 60); tap(.success) } } }
                Button(L("Arabayı buldum", "Found my car"), role: .destructive) { k.v.p = nil; Haber.sil("prk"); tap(.success) }
            }
        }.tabViewStyle(.verticalPage)
    }
    func kaydet() { ariyor = true; g.bekle = { s in k.v.p = Park(la: s.coordinate.latitude, lo: s.coordinate.longitude); ariyor = false; tap(.success) }; g.ac(); if let y = g.y, y.horizontalAccuracy < 50, y.timestamp.timeIntervalSinceNow > -15 { g.bekle?(y); g.bekle = nil } }
}
