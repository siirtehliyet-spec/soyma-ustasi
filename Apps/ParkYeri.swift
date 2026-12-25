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
    @StateObject var k = Kasa("park", Kayitli(), demo: Kayitli(p: demoSayfa == 2 ? nil : Park(la: 37.93, lo: 41.94, t: Date().addingTimeInterval(-3900), kat: -2, yer: "C14", bitis: Date().addingTimeInterval(2500)))); @StateObject var g = Konum(); @State var ariyor = false; @State var sy = demoSayfa
    var body: some View {
        Group { if let p = k.v.p { bul(p) } else {
            VStack(spacing: 6) {
                Button { kaydet() } label: {
                    VStack(spacing: 6) {
                        if ariyor { ProgressView().frame(height: 80) } else { Text("P").font(yz(74, .heavy, .default)).foregroundStyle(.white).frame(width: 92, height: 92).background(rgb(0.05, 0.36, 0.95), in: RoundedRectangle(cornerRadius: 20)).overlay(RoundedRectangle(cornerRadius: 15).stroke(.white, lineWidth: 3).padding(5)) }
                        Text(ariyor ? L("Konum alınıyor", "Getting location") : L("Buraya park ettim", "I parked here")).font(yz(18, .bold)).lineLimit(1).minimumScaleFactor(0.7)
                    }.frame(maxWidth: .infinity, maxHeight: .infinity)
                }.buttonStyle(Bas())
                if g.red { Text(L("Ayarlar'dan konum iznini aç", "Allow location in Settings")).font(.caption2).foregroundStyle(.orange) }
                NavigationLink(L("Gizlilik", "Privacy")) { Gizlilik() }.font(.caption2).buttonStyle(.plain).foregroundStyle(.white.opacity(0.7))
            }.containerBackground(for: .navigation) { Asfalt() }
        } }.onAppear { g.ac(); Haber.izin() }.onDisappear { g.kapat() }
    }
    func bul(_ p: Park) -> some View {
        let h = CLLocation(latitude: p.la, longitude: p.lo), m = isDemo ? 184 : g.y.map { Int($0.distance(from: h)) }, a = isDemo ? 38 : g.y.map { aci($0.coordinate, h.coordinate) - g.yon } ?? 0
        return TabView(selection: $sy) {
            GeometryReader { b in
                let w = b.size.width, r = min(w * 0.6, b.size.height * 0.52), yakin = (m ?? 999) < 20
                VStack(spacing: 2) {
                    ZStack {
                        ForEach(0..<36, id: \.self) { i in Capsule().fill(.white.opacity(i % 9 == 0 ? 0.95 : 0.3)).frame(width: i % 9 == 0 ? 3 : 2, height: i % 9 == 0 ? 10 : 6).offset(y: -r / 2 + 5).rotationEffect(.degrees(Double(i) * 10)) }
                        Ok().fill(LinearGradient(colors: yakin ? [.white, .green] : [.white, rgb(0.45, 0.75, 1)], startPoint: .top, endPoint: .bottom)).frame(width: r * 0.5, height: r * 0.6).shadow(color: .black.opacity(0.4), radius: 5, y: 3).rotationEffect(.degrees(a)).animation(.easeOut(duration: 0.25), value: a)
                    }.frame(width: r, height: r)
                    Text(m.map { $0 < 1000 ? "\($0) m" : (Double($0) / 1000).formatted(.number.precision(.fractionLength(1))) + " km" } ?? "…").font(yz(w * 0.18, .black, .default, .condensed)).lineLimit(1).frame(height: w * 0.19)
                    Spacer(minLength: 0)
                    HStack(spacing: 8) { if p.kat != 0 || !p.yer.isEmpty { kolon(p, w) }; if let x = p.bitis, x > Date() { HStack(spacing: 3) { Image(systemName: "timer"); Text(x, style: .timer).monospacedDigit() }.font(yz(w * 0.08, .bold)).foregroundStyle(rgb(1, 0.72, 0.35)).lineLimit(1).fixedSize() } }.frame(height: w * 0.16)
                }.frame(maxWidth: .infinity)
            }.padding(.bottom, 12).ignoresSafeArea(.container, edges: .bottom).containerBackground(for: .tabView) { LinearGradient(colors: (m ?? 999) < 20 ? [rgb(0.05, 0.5, 0.25), rgb(0.01, 0.12, 0.06)] : [rgb(0.04, 0.33, 0.86), rgb(0.01, 0.07, 0.24)], startPoint: .top, endPoint: .bottom) }.tag(0)
            Form {
                Ayar(L("Kat \(p.kat)", "Level \(p.kat)"), value: Binding(get: { k.v.p?.kat ?? 0 }, set: { k.v.p?.kat = $0 }), in: -9...20)
                TextField(L("Sütun, örn. C14", "Spot, e.g. C14"), text: Binding(get: { k.v.p?.yer ?? "" }, set: { k.v.p?.yer = $0 }))
                Section(L("Park süresi", "Meter")) { ForEach([30, 60, 120], id: \.self) { d in Button(L("\(d) dk", "\(d) min")) { k.v.p?.bitis = Date().addingTimeInterval(Double(d) * 60); Haber.sil("prk"); Haber.kur("prk", L("Park süren bitiyor", "Parking time is ending"), L("10 dakika kaldı", "10 minutes left"), Double(d - 10) * 60); tap(.success) } } }
                Button(L("Arabayı buldum", "Found my car"), role: .destructive) { k.v.p = nil; Haber.sil("prk"); tap(.success) }
            }.containerBackground(rgb(0.02, 0.15, 0.42).gradient, for: .tabView).tag(1)
        }.tabViewStyle(.verticalPage)
    }
    /// Otopark kolonundaki sarı levha
    func kolon(_ p: Park, _ w: CGFloat) -> some View {
        HStack(spacing: 0) {
            Text(L("KAT ", "LVL ") + "\(p.kat)").foregroundStyle(rgb(1, 0.82, 0.1)).padding(.horizontal, 7).frame(maxHeight: .infinity).background(.black)
            if !p.yer.isEmpty { Text(p.yer).foregroundStyle(.black).padding(.horizontal, 8).frame(maxHeight: .infinity).background(rgb(1, 0.82, 0.1)) }
        }.font(yz(w * 0.08, .heavy, .default, .condensed)).lineLimit(1).clipShape(RoundedRectangle(cornerRadius: 6)).overlay(RoundedRectangle(cornerRadius: 6).stroke(rgb(1, 0.82, 0.1), lineWidth: 2)).fixedSize(horizontal: true, vertical: false)
    }
    func kaydet() { ariyor = true; g.bekle = { s in k.v.p = Park(la: s.coordinate.latitude, lo: s.coordinate.longitude); ariyor = false; tap(.success) }; g.ac(); if let y = g.y, y.horizontalAccuracy < 50, y.timestamp.timeIntervalSinceNow > -15 { g.bekle?(y); g.bekle = nil } }
}
struct Ok: Shape { func path(in r: CGRect) -> Path { var p = Path(); p.move(to: CGPoint(x: r.midX, y: r.minY)); p.addLine(to: CGPoint(x: r.maxX, y: r.maxY)); p.addLine(to: CGPoint(x: r.midX, y: r.maxY - r.height * 0.22)); p.addLine(to: CGPoint(x: r.minX, y: r.maxY)); p.closeSubpath(); return p } }
/// Boş park yeri çizgileri
struct Asfalt: View {
    var body: some View { GeometryReader { g in let w = g.size.width, h = g.size.height
        ZStack { LinearGradient(colors: [rgb(0.17, 0.18, 0.21), rgb(0.07, 0.08, 0.1)], startPoint: .top, endPoint: .bottom)
            Path { p in p.move(to: CGPoint(x: w * 0.1, y: h)); p.addLine(to: CGPoint(x: w * 0.18, y: h * 0.16)); p.addLine(to: CGPoint(x: w * 0.82, y: h * 0.16)); p.addLine(to: CGPoint(x: w * 0.9, y: h)) }.stroke(.white.opacity(0.32), style: StrokeStyle(lineWidth: 5, lineJoin: .round)) } } }
}
