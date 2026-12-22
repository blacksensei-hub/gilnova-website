"""Local preview server for the Gilnova site.

Serves the site/ folder at http://localhost:5180 and tells the browser not to keep
saved copies of anything, so every reload shows the latest version of each file.

    python tools/serve.py          (port 5180)
    python tools/serve.py 8080     (another port)
"""
import functools
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5180
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()


handler = functools.partial(NoCacheHandler, directory=os.path.normpath(SITE))
print(f"Serving {os.path.normpath(SITE)} at http://localhost:{PORT}", flush=True)
http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler).serve_forever()
