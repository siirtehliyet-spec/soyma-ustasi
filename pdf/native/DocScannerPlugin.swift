import Foundation
import UIKit
import Capacitor
import VisionKit
import AVFoundation

@objc(DocScannerPlugin)
public class DocScannerPlugin: CAPPlugin, CAPBridgedPlugin, VNDocumentCameraViewControllerDelegate {
    public let identifier = "DocScannerPlugin"
    public let jsName = "DocScanner"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "scan", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "isAvailable", returnType: CAPPluginReturnPromise)
    ]
    private var pending: CAPPluginCall?

    @objc func isAvailable(_ call: CAPPluginCall) {
        call.resolve(["available": VNDocumentCameraViewController.isSupported])
    }

    @objc func scan(_ call: CAPPluginCall) {
        guard VNDocumentCameraViewController.isSupported else { call.reject("unsupported"); return }
        let go = {
            DispatchQueue.main.async {
                guard let host = self.bridge?.viewController else { call.reject("no_view"); return }
                var top: UIViewController = host
                while let p = top.presentedViewController { top = p }
                self.pending = call
                let vc = VNDocumentCameraViewController()
                vc.delegate = self
                vc.modalPresentationStyle = .fullScreen
                top.present(vc, animated: true)
            }
        }
        switch AVCaptureDevice.authorizationStatus(for: .video) {
        case .authorized: go()
        case .notDetermined:
            AVCaptureDevice.requestAccess(for: .video) { ok in if ok { go() } else { call.reject("camera_denied") } }
        default: call.reject("camera_denied")
        }
    }

    public func documentCameraViewController(_ controller: VNDocumentCameraViewController, didFinishWith scan: VNDocumentCameraScan) {
        var pages: [String] = []
        for i in 0..<scan.pageCount {
            var img = scan.imageOfPage(at: i)
            let maxSide: CGFloat = 2400
            let s = min(1, maxSide / max(img.size.width, img.size.height))
            if s < 1 {
                let size = CGSize(width: img.size.width * s, height: img.size.height * s)
                img = UIGraphicsImageRenderer(size: size).image { _ in img.draw(in: CGRect(origin: .zero, size: size)) }
            }
            if let d = img.jpegData(compressionQuality: 0.82) { pages.append(d.base64EncodedString()) }
        }
        controller.dismiss(animated: true) { self.pending?.resolve(["pages": pages]); self.pending = nil }
    }

    public func documentCameraViewControllerDidCancel(_ controller: VNDocumentCameraViewController) {
        controller.dismiss(animated: true) { self.pending?.resolve(["pages": []]); self.pending = nil }
    }

    public func documentCameraViewController(_ controller: VNDocumentCameraViewController, didFailWithError error: Error) {
        controller.dismiss(animated: true) { self.pending?.reject(error.localizedDescription); self.pending = nil }
    }
}
