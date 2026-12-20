#!/usr/bin/env python3
"""
Local server for Sanskrit Gurukula with authentic Neural Indian Sanskrit TTS API.
Serves static files + /api/tts (on-demand synthesis with local disk caching).
"""
import http.server
import json
import os
import socketserver
import sys
import urllib.parse

from sanskrit_tts import DEFAULT_VOICE, VOICES, synthesize_to_file

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))
AUDIO_DIR = os.path.join(DIRECTORY, "audio")


class SanskritHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".webmanifest": "application/manifest+json",
        ".m4a": "audio/mp4",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        if not self.path.startswith("/audio/"):
            self.send_header("Cache-Control", "no-store")
        else:
            self.send_header("Cache-Control", "public, max-age=86400")
        super().end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)

        if parsed.path == "/api/voices":
            payload = json.dumps(
                [{"id": k, "label": v["label"]} for k, v in VOICES.items()],
                ensure_ascii=False,
            ).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        if parsed.path == "/api/tts":
            params = urllib.parse.parse_qs(parsed.query)
            text = (params.get("text") or [""])[0].strip()
            voice = (params.get("voice") or [DEFAULT_VOICE])[0].strip()
            slow = (params.get("slow") or ["0"])[0] in ("1", "true", "yes")

            if not text:
                self.send_error(400, "Missing text parameter")
                return
            if voice not in VOICES:
                voice = DEFAULT_VOICE

            try:
                mp3_path = synthesize_to_file(text, AUDIO_DIR, voice_key=voice, slow=slow)
                with open(mp3_path, "rb") as f:
                    data = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "audio/mpeg")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
            except Exception as exc:
                msg = json.dumps({"error": str(exc)}).encode("utf-8")
                self.send_response(500)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(msg)))
                self.end_headers()
                self.wfile.write(msg)
            return

        if parsed.path.startswith("/audio/") and os.path.isfile(self.translate_path(parsed.path)):
            file_path = self.translate_path(parsed.path)
            file_size = os.path.getsize(file_path)
            ctype = self.guess_type(file_path)
            range_hdr = self.headers.get("Range")
            if range_hdr and range_hdr.startswith("bytes="):
                spec = range_hdr[6:].split(",")[0].strip()
                parts = spec.split("-")
                try:
                    start = int(parts[0]) if parts[0] else 0
                    end = int(parts[1]) if len(parts) > 1 and parts[1] else file_size - 1
                    start = max(0, min(start, file_size - 1))
                    end = max(start, min(end, file_size - 1))
                except ValueError:
                    start, end = 0, file_size - 1
                length = end - start + 1
                self.send_response(206)
                self.send_header("Content-Type", ctype)
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
                self.send_header("Content-Length", str(length))
                self.end_headers()
                with open(file_path, "rb") as f:
                    f.seek(start)
                    self.wfile.write(f.read(length))
                return
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Content-Length", str(file_size))
            self.end_headers()
            with open(file_path, "rb") as f:
                self.wfile.write(f.read())
            return

        super().do_GET()


class ReusableThreadingServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    os.makedirs(AUDIO_DIR, exist_ok=True)
    with ReusableThreadingServer(("127.0.0.1", PORT), SanskritHandler) as httpd:
        print(f"Sanskrit Gurukula running at http://127.0.0.1:{PORT}")
        sys.stdout.flush()
        httpd.serve_forever()
