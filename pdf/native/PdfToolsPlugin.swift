import Foundation
import UIKit
import Capacitor
import PDFKit
import Vision
import AVFoundation
import WebKit
#if canImport(FoundationModels)
import FoundationModels
#endif
#if canImport(Translation)
import Translation
#endif

/// PDF Ustası yerel araçları: yazdırma, şifreleme, OCR, sesli okuma,
/// Office → PDF, cihaz içi yapay zekâ ve çeviri.
@objc(PdfToolsPlugin)
public class PdfToolsPlugin: CAPPlugin, CAPBridgedPlugin, WKNavigationDelegate {
    public let identifier = "PdfToolsPlugin"
    public let jsName = "PdfTools"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "info", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "print", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "encrypt", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "decrypt", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ocr", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "speak", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopSpeak", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "office", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ai", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "translate", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "readUrl", returnType: CAPPluginReturnPromise)
    ]

    private let synth = AVSpeechSynthesizer()
    private var web: WKWebView?
    private var officeCall: CAPPluginCall?
    private var officeURL: URL?

    private func dataArg(_ call: CAPPluginCall, _ key: String = "data") -> Data? {
        guard let s = call.getString(key) else { return nil }
        return Data(base64Encoded: s, options: .ignoreUnknownCharacters)
    }

    // MARK: bilgi
    @objc func info(_ call: CAPPluginCall) {
        var ai = false
        var aiReason = "Bu özellik iOS 26 ve Apple Intelligence gerektirir."
        #if canImport(FoundationModels)
        if #available(iOS 26.0, *) {
            switch SystemLanguageModel.default.availability {
            case .available: ai = true; aiReason = ""
            case .unavailable(let r):
                switch r {
                case .deviceNotEligible: aiReason = "Bu cihaz Apple Intelligence desteklemiyor."
                case .appleIntelligenceNotEnabled: aiReason = "Ayarlar > Apple Intelligence ve Siri bölümünden Apple Intelligence'ı aç."
                case .modelNotReady: aiReason = "Apple Intelligence modeli hâlâ indiriliyor. Biraz sonra tekrar dene."
                @unknown default: aiReason = "Apple Intelligence şu an kullanılamıyor."
                }
            }
        }
        #endif
        var tr = false
        #if canImport(Translation)
        if #available(iOS 26.0, *) { tr = true }
        #endif
        call.resolve(["ai": ai, "aiReason": aiReason, "translate": tr])
    }

    // MARK: "Birlikte aç" ile gelen dosyayı oku (güvenlik kapsamlı URL)
    @objc func readUrl(_ call: CAPPluginCall) {
        guard let s = call.getString("url"), let u = URL(string: s) else { call.reject("adres yok"); return }
        let ok = u.startAccessingSecurityScopedResource()
        defer { if ok { u.stopAccessingSecurityScopedResource() } }
        var err: NSError?
        var out: Data?
        NSFileCoordinator().coordinate(readingItemAt: u, options: [], error: &err) { url in out = try? Data(contentsOf: url) }
        if out == nil { out = try? Data(contentsOf: u) }
        guard let d = out else { call.reject("okunamadı"); return }
        call.resolve(["data": d.base64EncodedString(), "name": u.lastPathComponent])
    }

    // MARK: yazdır
    @objc func print(_ call: CAPPluginCall) {
        guard let d = dataArg(call) else { call.reject("veri yok"); return }
        DispatchQueue.main.async {
            let pc = UIPrintInteractionController.shared
            let info = UIPrintInfo(dictionary: nil)
            info.outputType = .general
            info.jobName = call.getString("name") ?? "PDF"
            pc.printInfo = info
            pc.printingItem = d
            if let v = self.bridge?.viewController?.view, UIDevice.current.userInterfaceIdiom == .pad {
                pc.present(from: CGRect(x: v.bounds.midX, y: v.bounds.midY, width: 1, height: 1), in: v, animated: true) { _, ok, _ in call.resolve(["ok": ok]) }
            } else {
                pc.present(animated: true) { _, ok, _ in call.resolve(["ok": ok]) }
            }
        }
    }

    // MARK: şifrele (izinlerle)
    @objc func encrypt(_ call: CAPPluginCall) {
        guard let d = dataArg(call), let prov = CGDataProvider(data: d as CFData), let src = CGPDFDocument(prov) else { call.reject("PDF okunamadı"); return }
        if src.isEncrypted && !src.isUnlocked { call.reject("Bu PDF zaten şifreli"); return }
        let user = call.getString("user") ?? ""
        var owner = call.getString("owner") ?? ""
        if owner.isEmpty { owner = user.isEmpty ? UUID().uuidString : user + "#" + String(UUID().uuidString.prefix(6)) }
        var aux: [CFString: Any] = [
            kCGPDFContextOwnerPassword: owner,
            kCGPDFContextAllowsPrinting: call.getBool("print") ?? true,
            kCGPDFContextAllowsCopying: call.getBool("copy") ?? true
        ]
        if !user.isEmpty { aux[kCGPDFContextUserPassword] = user }
        let out = NSMutableData()
        guard let cons = CGDataConsumer(data: out as CFMutableData) else { call.reject("hata"); return }
        var box = CGRect(x: 0, y: 0, width: 595, height: 842)
        guard let ctx = CGContext(consumer: cons, mediaBox: &box, aux as CFDictionary) else { call.reject("hata"); return }
        for i in 1...max(1, src.numberOfPages) {
            guard let p = src.page(at: i) else { continue }
            let mb = p.getBoxRect(.cropBox)
            let rot = p.rotationAngle
            let swap = rot % 180 != 0
            let pageRect = CGRect(x: 0, y: 0, width: swap ? mb.height : mb.width, height: swap ? mb.width : mb.height)
            var r = pageRect
            let info = [kCGPDFContextMediaBox: Data(bytes: &r, count: MemoryLayout<CGRect>.size)] as CFDictionary
            ctx.beginPDFPage(info)
            ctx.saveGState()
            ctx.concatenate(p.getDrawingTransform(.cropBox, rect: pageRect, rotate: 0, preserveAspectRatio: true))
            ctx.drawPDFPage(p)
            ctx.restoreGState()
            ctx.endPDFPage()
        }
        ctx.closePDF()
        call.resolve(["data": (out as Data).base64EncodedString()])
    }

    // MARK: şifre kaldır / şifreli mi
    @objc func decrypt(_ call: CAPPluginCall) {
        guard let d = dataArg(call), let doc = PDFDocument(data: d) else { call.reject("PDF okunamadı"); return }
        if !doc.isEncrypted { call.resolve(["encrypted": false, "data": d.base64EncodedString()]); return }
        let pw = call.getString("password") ?? ""
        if doc.isLocked && !doc.unlock(withPassword: pw) { call.resolve(["encrypted": true, "wrong": true]); return }
        // kilidi açılmış belgeyi şifresiz yeniden yaz
        let out = NSMutableData()
        guard let cons = CGDataConsumer(data: out as CFMutableData), let cg = doc.documentRef else { call.reject("hata"); return }
        var box = CGRect(x: 0, y: 0, width: 595, height: 842)
        guard let ctx = CGContext(consumer: cons, mediaBox: &box, nil) else { call.reject("hata"); return }
        for i in 1...max(1, cg.numberOfPages) {
            guard let p = cg.page(at: i) else { continue }
            let mb = p.getBoxRect(.cropBox); let swap = p.rotationAngle % 180 != 0
            var r = CGRect(x: 0, y: 0, width: swap ? mb.height : mb.width, height: swap ? mb.width : mb.height)
            let pr = r
            ctx.beginPDFPage([kCGPDFContextMediaBox: Data(bytes: &r, count: MemoryLayout<CGRect>.size)] as CFDictionary)
            ctx.saveGState(); ctx.concatenate(p.getDrawingTransform(.cropBox, rect: pr, rotate: 0, preserveAspectRatio: true)); ctx.drawPDFPage(p); ctx.restoreGState()
            ctx.endPDFPage()
        }
        ctx.closePDF()
        call.resolve(["encrypted": true, "data": (out as Data).base64EncodedString()])
    }

    // MARK: OCR → aranabilir PDF + metin
    @objc func ocr(_ call: CAPPluginCall) {
        let imgs = (call.getArray("images", String.self) ?? []).compactMap { Data(base64Encoded: $0, options: .ignoreUnknownCharacters) }.compactMap { UIImage(data: $0) }
        let makePdf = call.getBool("pdf") ?? true
        if imgs.isEmpty { call.reject("resim yok"); return }
        DispatchQueue.global(qos: .userInitiated).async {
            var texts: [String] = []
            var obsAll: [[VNRecognizedTextObservation]] = []
            for im in imgs {
                guard let cg = im.cgImage else { texts.append(""); obsAll.append([]); continue }
                let req = VNRecognizeTextRequest()
                req.recognitionLevel = .accurate
                req.usesLanguageCorrection = true
                let sup = (try? req.supportedRecognitionLanguages()) ?? []
                var langs = ["tr-TR", "en-US", "de-DE"].filter { sup.contains($0) }
                if langs.isEmpty { langs = ["en-US"] }
                req.recognitionLanguages = langs
                if #available(iOS 16.0, *) { if !sup.contains("tr-TR") { req.automaticallyDetectsLanguage = true } }
                let h = VNImageRequestHandler(cgImage: cg, orientation: .up, options: [:])
                try? h.perform([req])
                let obs = (req.results ?? []).sorted { a, b in
                    abs(a.boundingBox.midY - b.boundingBox.midY) > 0.01 ? a.boundingBox.midY > b.boundingBox.midY : a.boundingBox.minX < b.boundingBox.minX }
                obsAll.append(obs)
                texts.append(obs.compactMap { $0.topCandidates(1).first?.string }.joined(separator: "\n"))
            }
            var pdfB64 = ""
            if makePdf {
                let data = NSMutableData()
                UIGraphicsBeginPDFContextToData(data, .zero, nil)
                for (k, im) in imgs.enumerated() {
                    let W: CGFloat = 595, H = max(200, W * im.size.height / max(1, im.size.width))
                    let page = CGRect(x: 0, y: 0, width: W, height: H)
                    UIGraphicsBeginPDFPageWithInfo(page, nil)
                    guard let ctx = UIGraphicsGetCurrentContext() else { continue }
                    im.draw(in: page)
                    for o in obsAll[k] {
                        guard let s = o.topCandidates(1).first?.string, !s.isEmpty else { continue }
                        let bb = o.boundingBox
                        let r = CGRect(x: bb.minX * W, y: (1 - bb.maxY) * H, width: bb.width * W, height: bb.height * H)
                        let fs = max(4, r.height * 0.85)
                        let font = CTFontCreateWithName("Helvetica" as CFString, fs, nil)
                        let line = CTLineCreateWithAttributedString(NSAttributedString(string: s, attributes: [kCTFontAttributeName as NSAttributedString.Key: font]))
                        let lw = CGFloat(CTLineGetTypographicBounds(line, nil, nil, nil))
                        ctx.saveGState()
                        ctx.textMatrix = .identity
                        ctx.translateBy(x: r.minX, y: r.maxY - r.height * 0.18)
                        ctx.scaleBy(x: lw > 0 ? r.width / lw : 1, y: -1)
                        ctx.setTextDrawingMode(.invisible)
                        ctx.textPosition = .zero
                        CTLineDraw(line, ctx)
                        ctx.restoreGState()
                    }
                }
                UIGraphicsEndPDFContext()
                pdfB64 = (data as Data).base64EncodedString()
            }
            call.resolve(["texts": texts, "pdf": pdfB64])
        }
    }

    // MARK: sesli okuma
    @objc func speak(_ call: CAPPluginCall) {
        let t = call.getString("text") ?? ""
        DispatchQueue.main.async {
            if self.synth.isSpeaking { self.synth.stopSpeaking(at: .immediate) }
            try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio)
            try? AVAudioSession.sharedInstance().setActive(true)
            let u = AVSpeechUtterance(string: t)
            u.voice = AVSpeechSynthesisVoice(language: call.getString("lang") ?? "tr-TR")
            u.rate = Float(call.getDouble("rate") ?? 0.5)
            self.synth.speak(u)
            call.resolve()
        }
    }
    @objc func stopSpeak(_ call: CAPPluginCall) {
        DispatchQueue.main.async { self.synth.stopSpeaking(at: .immediate); call.resolve() }
    }

    // MARK: Word / Excel / PowerPoint → PDF (WebKit ile çizip sayfalara böl)
    @objc func office(_ call: CAPPluginCall) {
        guard let d = dataArg(call) else { call.reject("veri yok"); return }
        let ext = (call.getString("ext") ?? "docx").lowercased()
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("donustur_\(Int(Date().timeIntervalSince1970)).\(ext)")
        do { try d.write(to: url) } catch { call.reject("yazılamadı"); return }
        DispatchQueue.main.async {
            self.officeCall = call; self.officeURL = url
            let w = WKWebView(frame: CGRect(x: 0, y: 0, width: 595, height: 842))
            w.isHidden = true
            w.navigationDelegate = self
            self.bridge?.viewController?.view.addSubview(w)
            self.web = w
            w.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
            DispatchQueue.main.asyncAfter(deadline: .now() + 25) { if self.officeCall != nil { self.finishOffice(error: "Dosya açılamadı") } }
        }
    }
    public func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        guard webView === web else { return }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) { self.renderOffice() }
    }
    public func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { finishOffice(error: "Dosya açılamadı") }
    public func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { finishOffice(error: "Bu dosya türü açılamadı") }
    private func renderOffice() {
        guard let w = web, officeCall != nil else { return }
        let r = UIPrintPageRenderer()
        r.addPrintFormatter(w.viewPrintFormatter(), startingAtPageAt: 0)
        let paper = CGRect(x: 0, y: 0, width: 595.2, height: 841.8)
        r.setValue(NSValue(cgRect: paper), forKey: "paperRect")
        r.setValue(NSValue(cgRect: paper.insetBy(dx: 28, dy: 28)), forKey: "printableRect")
        let data = NSMutableData()
        UIGraphicsBeginPDFContextToData(data, paper, nil)
        r.prepare(forDrawingPages: NSRange(location: 0, length: r.numberOfPages))
        for i in 0..<r.numberOfPages { UIGraphicsBeginPDFPage(); r.drawPage(at: i, in: UIGraphicsGetPDFContextBounds()) }
        UIGraphicsEndPDFContext()
        let n = r.numberOfPages
        let c = officeCall; officeCall = nil
        cleanupOffice()
        if n == 0 { c?.reject("Dosya boş görünüyor"); return }
        c?.resolve(["data": (data as Data).base64EncodedString(), "pages": n])
    }
    private func finishOffice(error: String) { let c = officeCall; officeCall = nil; cleanupOffice(); c?.reject(error) }
    private func cleanupOffice() { web?.removeFromSuperview(); web = nil; if let u = officeURL { try? FileManager.default.removeItem(at: u) }; officeURL = nil }

    // MARK: cihaz içi yapay zekâ (Apple Intelligence)
    @objc func ai(_ call: CAPPluginCall) {
        #if canImport(FoundationModels)
        if #available(iOS 26.0, *) {
            guard case .available = SystemLanguageModel.default.availability else { call.reject("Apple Intelligence kullanılamıyor"); return }
            let task = call.getString("task") ?? "summary"
            let text = call.getString("text") ?? ""
            let q = call.getString("question") ?? ""
            Task {
                do {
                    let ins = "Sen bir belge asistanısın. Her zaman Türkçe, açık ve kısa yanıt ver. Yalnızca verilen belge metnine dayan, bilgi uydurma."
                    let chunks = PdfToolsPlugin.chunks(text, size: 6000)
                    var parts: [String] = []
                    if task == "ask" {
                        for ch in chunks.prefix(6) {
                            let s = LanguageModelSession(instructions: ins)
                            let r = try await s.respond(to: "Belge bölümü:\n\(ch)\n\nSoru: \(q)\nBu bölüm soruyla ilgili bilgi içeriyorsa kısaca yanıtla, içermiyorsa yalnızca YOK yaz.")
                            let t = r.content.trimmingCharacters(in: .whitespacesAndNewlines)
                            if !t.uppercased().hasPrefix("YOK") { parts.append(t) }
                        }
                        if parts.isEmpty { call.resolve(["text": "Belgede bu sorunun yanıtı bulunamadı."]); return }
                        if parts.count == 1 { call.resolve(["text": parts[0]]); return }
                        let s = LanguageModelSession(instructions: ins)
                        let r = try await s.respond(to: "Soru: \(q)\nŞu notları birleştirip tek bir yanıt yaz:\n" + parts.joined(separator: "\n---\n"))
                        call.resolve(["text": r.content]); return
                    }
                    let what = task == "points" ? "en önemli noktaları madde madde (en fazla 8 madde) çıkar" : "kısa bir özet yaz (en fazla 6 cümle)"
                    for ch in chunks.prefix(8) {
                        let s = LanguageModelSession(instructions: ins)
                        let r = try await s.respond(to: "Aşağıdaki belge metninin \(what):\n\n\(ch)")
                        parts.append(r.content)
                    }
                    if parts.count == 1 { call.resolve(["text": parts[0]]); return }
                    let s = LanguageModelSession(instructions: ins)
                    let r = try await s.respond(to: "Bunlar aynı belgenin bölüm notları. Hepsini birleştirip tek parça olarak \(what):\n\n" + parts.joined(separator: "\n---\n"))
                    call.resolve(["text": r.content])
                } catch {
                    call.reject("Yapay zekâ yanıt veremedi: \(error.localizedDescription)")
                }
            }
            return
        }
        #endif
        call.reject("Bu özellik iOS 26 ve Apple Intelligence gerektirir.")
    }

    static func chunks(_ t: String, size: Int) -> [String] {
        var out: [String] = []; var cur = ""
        for para in t.components(separatedBy: "\n") {
            if cur.count + para.count > size, !cur.isEmpty { out.append(cur); cur = "" }
            cur += (cur.isEmpty ? "" : "\n") + (para.count > size ? String(para.prefix(size)) : para)
        }
        if !cur.isEmpty { out.append(cur) }
        return out.isEmpty ? [""] : out
    }

    // MARK: cihaz içi çeviri (Apple Translation)
    @objc func translate(_ call: CAPPluginCall) {
        #if canImport(Translation)
        if #available(iOS 26.0, *) {
            let text = call.getString("text") ?? ""
            let src = Locale.Language(identifier: call.getString("source") ?? "tr")
            let dst = Locale.Language(identifier: call.getString("target") ?? "en")
            Task {
                let st = await LanguageAvailability().status(from: src, to: dst)
                if st == .unsupported { call.reject("Bu dil çifti desteklenmiyor"); return }
                if st == .supported { call.reject("İNDİR"); return }
                do {
                    let session = TranslationSession(installedSource: src, target: dst)
                    var out: [String] = []
                    for ch in PdfToolsPlugin.chunks(text, size: 1500) {
                        if ch.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { continue }
                        let r = try await session.translate(ch)
                        out.append(r.targetText)
                    }
                    call.resolve(["text": out.joined(separator: "\n")])
                } catch {
                    call.reject("Çeviri yapılamadı: \(error.localizedDescription)")
                }
            }
            return
        }
        #endif
        call.reject("Çeviri için iOS 26 gerekir.")
    }
}
