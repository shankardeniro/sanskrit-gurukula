import SwiftUI
import WebKit

struct GurukulaWebView: UIViewRepresentable {
    let url: URL
    @Binding var isDarkMode: Bool

    func makeCoordinator() -> Coordinator {
        Coordinator(parent: self)
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.allowsPictureInPictureMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.defaultWebpagePreferences.allowsContentJavaScript = true

        let controller = config.userContentController
        controller.add(context.coordinator, name: "themeChanged")

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.allowsBackForwardNavigationGestures = false
        webView.isOpaque = false
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.bounces = false

        let bg = backgroundUIColor(dark: isDarkMode)
        webView.backgroundColor = bg
        webView.scrollView.backgroundColor = bg

        context.coordinator.loadedURL = url
        webView.load(URLRequest(url: url))
        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {
        let bg = backgroundUIColor(dark: isDarkMode)
        webView.backgroundColor = bg
        webView.scrollView.backgroundColor = bg

        if context.coordinator.loadedURL != url {
            context.coordinator.loadedURL = url
            webView.load(URLRequest(url: url))
        }
    }

    static func dismantleUIView(_ webView: WKWebView, coordinator: Coordinator) {
        webView.configuration.userContentController.removeScriptMessageHandler(forName: "themeChanged")
    }

    private func backgroundUIColor(dark: Bool) -> UIColor {
        dark
            ? UIColor(red: 17.0 / 255.0, green: 15.0 / 255.0, blue: 13.0 / 255.0, alpha: 1.0)
            : UIColor(red: 243.0 / 255.0, green: 238.0 / 255.0, blue: 230.0 / 255.0, alpha: 1.0)
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        var parent: GurukulaWebView
        var loadedURL: URL?

        init(parent: GurukulaWebView) {
            self.parent = parent
        }

        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.name == "themeChanged",
                  let dict = message.body as? [String: Any],
                  let dark = dict["dark"] as? Bool else { return }
            DispatchQueue.main.async {
                if self.parent.isDarkMode != dark {
                    self.parent.isDarkMode = dark
                }
            }
        }

        func webView(
            _ webView: WKWebView,
            decidePolicyFor navigationAction: WKNavigationAction,
            decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
        ) {
            guard let targetURL = navigationAction.request.url else {
                decisionHandler(.allow)
                return
            }

            if navigationAction.targetFrame == nil {
                UIApplication.shared.open(targetURL)
                decisionHandler(.cancel)
                return
            }

            let host = targetURL.host?.lowercased() ?? ""
            let isSubframe = navigationAction.targetFrame?.isMainFrame == false
            let isTrustedMain = host == "127.0.0.1" || host == "localhost"
            let isTrustedEmbed = host.hasSuffix("youtube.com")
                || host.hasSuffix("youtube-nocookie.com")
                || host == "youtu.be"
                || host.hasSuffix("googlevideo.com")
                || host == "fonts.googleapis.com"
                || host == "fonts.gstatic.com"

            if isTrustedMain || (isSubframe && isTrustedEmbed) || targetURL.scheme == "about" {
                decisionHandler(.allow)
                return
            }

            if targetURL.scheme == "http" || targetURL.scheme == "https" {
                UIApplication.shared.open(targetURL)
                decisionHandler(.cancel)
                return
            }

            decisionHandler(.allow)
        }

        func webView(
            _ webView: WKWebView,
            createWebViewWith configuration: WKWebViewConfiguration,
            for navigationAction: WKNavigationAction,
            windowFeatures: WKWindowFeatures
        ) -> WKWebView? {
            if let url = navigationAction.request.url {
                UIApplication.shared.open(url)
            }
            return nil
        }

        func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
            let alert = UIAlertController(title: "Sanskrit Gurukula", message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
            topViewController()?.present(alert, animated: true) ?? completionHandler()
        }

        func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
            let alert = UIAlertController(title: "Sanskrit Gurukula", message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
            alert.addAction(UIAlertAction(title: "Confirm", style: .destructive) { _ in completionHandler(true) })
            topViewController()?.present(alert, animated: true) ?? completionHandler(false)
        }

        private func topViewController() -> UIViewController? {
            UIApplication.shared.connectedScenes
                .compactMap { $0 as? UIWindowScene }
                .flatMap { $0.windows }
                .first(where: { $0.isKeyWindow })?
                .rootViewController
        }
    }
}
