import http.server
import socketserver
import os

PORT = 3000

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        # Standard directory routing, strip query params
        path = path.split('?')[0].split('#')[0]
        return super().translate_path(path)

socketserver.TCPServer.allow_reuse_address = True
try:
    with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
        print(f"Development server running at http://localhost:{PORT}/")
        httpd.serve_forever()
except KeyboardInterrupt:
    print("\nServer stopped.")
