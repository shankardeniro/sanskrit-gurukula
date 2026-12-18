import Foundation
import Network

/// Embedded localhost HTTP static-file server bound strictly to 127.0.0.1.
/// Serves bundled WebApp resources with proper MIME types and HTTP Byte-Range support
/// so ES modules, localStorage, YouTube origin headers, and HTML5 MP3 seeking work cleanly in WKWebView.
final class LocalWebServer: ObservableObject {
    @Published private(set) var baseURL: URL?

    private let rootDirectory: URL
    private let queue = DispatchQueue(label: "com.sanskritgurukula.localserver", qos: .userInitiated)
    private var listener: NWListener?

    init(rootDirectory: URL) {
        self.rootDirectory = rootDirectory.standardizedFileURL
    }

    deinit {
        stop()
    }

    func start() {
        guard listener == nil else { return }
        do {
            let params = NWParameters.tcp
            params.allowLocalEndpointReuse = true
            params.requiredLocalEndpoint = NWEndpoint.hostPort(host: .ipv4(.loopback), port: .any)

            let newListener = try NWListener(using: params)
            newListener.stateUpdateHandler = { [weak self] state in
                guard let self else { return }
                if case .ready = state, let port = newListener.port?.rawValue {
                    let url = URL(string: "http://127.0.0.1:\(port)/")
                    DispatchQueue.main.async {
                        self.baseURL = url
                    }
                }
            }
            newListener.newConnectionHandler = { [weak self] connection in
                self?.handleConnection(connection)
            }
            newListener.start(queue: queue)
            listener = newListener
        } catch {
            NSLog("LocalWebServer failed to start: \(error.localizedDescription)")
        }
    }

    func stop() {
        listener?.cancel()
        listener = nil
    }

    private func handleConnection(_ connection: NWConnection) {
        connection.start(queue: queue)
        receiveRequest(on: connection, buffer: Data())
    }

    private func receiveRequest(on connection: NWConnection, buffer: Data) {
        connection.receive(minimumIncompleteLength: 1, maximumLength: 65536) { [weak self] data, _, isComplete, error in
            guard let self else {
                connection.cancel()
                return
            }
            if let error {
                NSLog("LocalWebServer receive error: \(error.localizedDescription)")
                connection.cancel()
                return
            }
            var accumulated = buffer
            if let data {
                accumulated.append(data)
            }
            if let headerEnd = accumulated.range(of: Data("\r\n\r\n".utf8)) {
                let headerData = accumulated[..<headerEnd.lowerBound]
                let headerText = String(data: headerData, encoding: .utf8) ?? ""
                self.respond(to: headerText, on: connection)
                return
            }
            if isComplete || accumulated.count > 65536 {
                self.sendSimple(status: "400 Bad Request", body: Data("Bad Request".utf8), mime: "text/plain", on: connection)
                return
            }
            self.receiveRequest(on: connection, buffer: accumulated)
        }
    }

    private func respond(to rawHeaders: String, on connection: NWConnection) {
        let lines = rawHeaders.components(separatedBy: "\r\n")
        guard let requestLine = lines.first else {
            sendSimple(status: "400 Bad Request", body: Data(), mime: "text/plain", on: connection)
            return
        }
        let parts = requestLine.split(separator: " ", omittingEmptySubsequences: true)
        guard parts.count >= 2 else {
            sendSimple(status: "400 Bad Request", body: Data(), mime: "text/plain", on: connection)
            return
        }

        let method = String(parts[0]).uppercased()
        guard method == "GET" || method == "HEAD" else {
            sendSimple(status: "405 Method Not Allowed", body: Data(), mime: "text/plain", on: connection)
            return
        }

        let rawTarget = String(parts[1])
        let pathOnly = rawTarget.split(separator: "?", maxSplits: 1, omittingEmptySubsequences: false).first.map(String.init) ?? "/"
        let decodedPath = pathOnly.removingPercentEncoding ?? pathOnly
        let cleaned = decodedPath == "/" ? "index.html" : String(decodedPath.drop(while: { $0 == "/" }))

        let targetURL = rootDirectory.appendingPathComponent(cleaned).standardizedFileURL
        guard targetURL.path == rootDirectory.path || targetURL.path.hasPrefix(rootDirectory.path + "/") else {
            sendSimple(status: "403 Forbidden", body: Data(), mime: "text/plain", on: connection)
            return
        }

        var finalURL = targetURL
        var isDir: ObjCBool = false
        if FileManager.default.fileExists(atPath: finalURL.path, isDirectory: &isDir), isDir.boolValue {
            finalURL = finalURL.appendingPathComponent("index.html")
        }

        guard FileManager.default.fileExists(atPath: finalURL.path),
              let attrs = try? FileManager.default.attributesOfItem(atPath: finalURL.path),
              let fileSize = (attrs[.size] as? NSNumber)?.intValue else {
            sendSimple(status: "404 Not Found", body: Data("Not Found".utf8), mime: "text/plain; charset=utf-8", on: connection)
            return
        }

        let mime = mimeType(for: finalURL.pathExtension.lowercased())
        let rangeHeader = lines.first(where: { $0.lowercased().hasPrefix("range:") })

        if let rangeHeader, let (start, end) = parseByteRange(header: rangeHeader, fileSize: fileSize) {
            let length = end - start + 1
            guard let handle = try? FileHandle(forReadingFrom: finalURL) else {
                sendSimple(status: "500 Internal Server Error", body: Data(), mime: "text/plain", on: connection)
                return
            }
            defer { try? handle.close() }
            try? handle.seek(toOffset: UInt64(start))
            let slice = (try? handle.read(upToCount: length)) ?? Data()

            var headers = "HTTP/1.1 206 Partial Content\r\n"
            headers += "Content-Type: \(mime)\r\n"
            headers += "Content-Length: \(slice.count)\r\n"
            headers += "Content-Range: bytes \(start)-\(start + max(0, slice.count - 1))/\(fileSize)\r\n"
            headers += "Accept-Ranges: bytes\r\n"
            headers += "Cache-Control: no-cache\r\n"
            headers += "Connection: close\r\n\r\n"

            var payload = Data(headers.utf8)
            if method != "HEAD" {
                payload.append(slice)
            }
            sendAndClose(payload, on: connection)
            return
        }

        guard let fileData = try? Data(contentsOf: finalURL, options: .mappedIfSafe) else {
            sendSimple(status: "500 Internal Server Error", body: Data(), mime: "text/plain", on: connection)
            return
        }

        var headers = "HTTP/1.1 200 OK\r\n"
        headers += "Content-Type: \(mime)\r\n"
        headers += "Content-Length: \(fileData.count)\r\n"
        headers += "Accept-Ranges: bytes\r\n"
        headers += "Cache-Control: no-cache\r\n"
        headers += "Connection: close\r\n\r\n"

        var payload = Data(headers.utf8)
        if method != "HEAD" {
            payload.append(fileData)
        }
        sendAndClose(payload, on: connection)
    }

    private func sendSimple(status: String, body: Data, mime: String, on connection: NWConnection) {
        var headers = "HTTP/1.1 \(status)\r\n"
        headers += "Content-Type: \(mime)\r\n"
        headers += "Content-Length: \(body.count)\r\n"
        headers += "Connection: close\r\n\r\n"
        var payload = Data(headers.utf8)
        payload.append(body)
        sendAndClose(payload, on: connection)
    }

    private func sendAndClose(_ payload: Data, on connection: NWConnection) {
        connection.send(content: payload, completion: .contentProcessed { _ in
            connection.cancel()
        })
    }

    private func parseByteRange(header: String, fileSize: Int) -> (Int, Int)? {
        guard fileSize > 0,
              let eqIdx = header.firstIndex(of: "=") else { return nil }
        let spec = header[header.index(after: eqIdx)...].trimmingCharacters(in: .whitespaces)
        guard spec.hasPrefix("bytes=") == false else { return nil }
        let firstRange = spec.split(separator: ",", maxSplits: 1).first.map(String.init) ?? spec
        let bounds = firstRange.split(separator: "-", maxSplits: 1, omittingEmptySubsequences: false).map(String.init)
        guard bounds.count == 2 else { return nil }

        if bounds[0].isEmpty, let suffix = Int(bounds[1]), suffix > 0 {
            let start = max(0, fileSize - suffix)
            return (start, fileSize - 1)
        }
        guard let start = Int(bounds[0]), start >= 0, start < fileSize else { return nil }
        let end: Int
        if bounds[1].isEmpty {
            end = fileSize - 1
        } else if let parsedEnd = Int(bounds[1]) {
            end = min(fileSize - 1, max(start, parsedEnd))
        } else {
            return nil
        }
        return (start, end)
    }

    private func mimeType(for ext: String) -> String {
        switch ext {
        case "html", "htm": return "text/html; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "js", "mjs": return "application/javascript; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "webmanifest": return "application/manifest+json; charset=utf-8"
        case "mp3": return "audio/mpeg"
        case "wav": return "audio/wav"
        case "m4a": return "audio/mp4"
        case "jpg", "jpeg": return "image/jpeg"
        case "png": return "image/png"
        case "svg": return "image/svg+xml"
        case "webp": return "image/webp"
        case "woff2": return "font/woff2"
        case "woff": return "font/woff"
        case "ttf": return "font/ttf"
        case "ico": return "image/x-icon"
        default: return "application/octet-stream"
        }
    }
}
