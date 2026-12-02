import Foundation
import UIKit
import Capacitor
import VisionKit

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
        pending = call
        DispatchQueue.main.async {
            let vc = VNDocumentCameraViewController()
            vc.delegate = self
            self.bridge?.viewController?.present(vc, animated: true)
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
