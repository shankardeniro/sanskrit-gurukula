import AVFoundation
import SwiftUI

@main
struct SanskritGurukulaApp: App {
    @StateObject private var server: LocalWebServer
    @State private var isDarkMode = false

    init() {
        let webRoot = Bundle.main.resourceURL?.appendingPathComponent("WebApp") ?? Bundle.main.bundleURL
        _server = StateObject(wrappedValue: LocalWebServer(rootDirectory: webRoot))
        Self.configureAudioSession()
    }

    var body: some Scene {
        WindowGroup {
            ZStack {
                (isDarkMode
                    ? Color(red: 17.0 / 255.0, green: 15.0 / 255.0, blue: 13.0 / 255.0)
                    : Color(red: 243.0 / 255.0, green: 238.0 / 255.0, blue: 230.0 / 255.0))
                    .ignoresSafeArea()

                if let url = server.baseURL {
                    GurukulaWebView(url: url, isDarkMode: $isDarkMode)
                        .ignoresSafeArea()
                }
            }
            .preferredColorScheme(isDarkMode ? .dark : .light)
            .onAppear {
                server.start()
            }
        }
    }

    private static func configureAudioSession() {
        let session = AVAudioSession.sharedInstance()
        do {
            try session.setCategory(.playback, mode: .spokenAudio, options: [.mixWithOthers])
            try session.setActive(true)
        } catch {
            NSLog("AVAudioSession configuration failed: \(error.localizedDescription)")
        }
    }
}
