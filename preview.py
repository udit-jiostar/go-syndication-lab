"""Serve the static site at its Pages repository path."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from functools import partial

with TemporaryDirectory() as root:
    path = "go-syndication-lab"
    (Path(root) / path).symlink_to(Path(__file__).resolve().parent / "docs")
    handler = partial(SimpleHTTPRequestHandler, directory=root)
    with ThreadingHTTPServer(("127.0.0.1", 8000), handler) as server:
        print(f"http://127.0.0.1:8000/{path}/")
        server.serve_forever()
