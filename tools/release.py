"""Kaizora release metadata/checksums. Python standard library; no build step.

Run from the repository root. --write changes only release markers and the
worker inventory; --check and --verify-url are read-only.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import urllib.request
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
VERSION = r"\d+\.\d+\.\d+"
BLOCK = r"// BEGIN RELEASE\n.*?// END RELEASE"
MIME_TYPES = {
    ".html": {"text/html"},
    ".js": {"text/javascript", "application/javascript"},
    ".css": {"text/css"},
    ".svg": {"image/svg+xml"},
    ".png": {"image/png"},
    ".webmanifest": {"application/manifest+json", "application/json"},
}


def local_file(path):
    resolved = path.resolve()
    if not resolved.is_relative_to(ROOT.resolve()) or not resolved.is_file():
        raise ValueError("Asset must be a file inside the repository: " + str(path))
    return resolved


def icon_path(source):
    if not isinstance(source, str) or not source:
        raise ValueError("Icon src must be a repository-relative PNG path")
    parts = urlsplit(source)
    decoded = unquote(parts.path, errors="strict")
    path = Path(decoded)
    if (parts.scheme or parts.netloc or parts.query or parts.fragment or
            "\\" in decoded or path.is_absolute() or ".." in path.parts or path.suffix != ".png"):
        raise ValueError("Invalid repository-relative icon path: " + source)
    return local_file(ROOT / path)


def check_png(data, size, name):
    # Complete PNG signature + 13-byte IHDR + its CRC must be present.
    if (len(data) < 33 or data[:8] != b"\x89PNG\r\n\x1a\n" or
            data[8:12] != (13).to_bytes(4, "big") or data[12:16] != b"IHDR"):
        raise ValueError("Invalid or truncated PNG header: " + name)
    width, height = int.from_bytes(data[16:20], "big"), int.from_bytes(data[20:24], "big")
    if not width or not height or f"{width}x{height}" != size:
        raise ValueError("Icon dimensions mismatch: " + name)


def check_type(path, content_type):
    allowed = MIME_TYPES.get(Path(path).suffix, set())
    actual = (content_type or "").split(";", 1)[0].strip().lower()
    if actual not in allowed:
        raise ValueError(f"Deployment Content-Type mismatch: {path}; got {content_type!r}, expected {', '.join(sorted(allowed))}")


def inventory():
    files = [ROOT / "index.html", ROOT / "manifest.webmanifest"]
    for folder, suffixes in [("css", {".css"}), ("js", {".js"}), ("assets", {".svg", ".png"})]:
        files.extend(p for p in (ROOT / folder).rglob("*") if p.is_file() and p.suffix in suffixes)
    return {p.relative_to(ROOT).as_posix(): hashlib.sha256(local_file(p).read_bytes()).hexdigest() for p in sorted(files)}


def current(source):
    match = re.search(r"const RELEASE = '(" + VERSION + r")';", source)
    if not match:
        raise ValueError("Missing worker release marker")
    return match[1]


def stamp(path, pattern, replacement):
    source = path.read_text(encoding="utf-8")
    source, count = re.subn(pattern, lambda _: replacement, source, count=1, flags=re.S)
    if count != 1:
        raise ValueError(f"Missing release marker: {path.name}")
    path.write_text(source, encoding="utf-8", newline="\n")


def check():
    source = (ROOT / "sw.js").read_text(encoding="utf-8")
    release = current(source)
    match = re.search(r"const ASSETS = (\{.*?\});", source, re.S)
    assets = json.loads(match[1])
    actual = inventory()
    if assets != actual:
        differences = sorted(k for k in assets.keys() | actual.keys() if assets.get(k) != actual.get(k))
        raise ValueError("Stale release inventory: " + ", ".join(differences))
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    app = (ROOT / "js/pwa.js").read_text(encoding="utf-8")
    if f'name="kaizora-release" content="{release}"' not in html or f"const APP_RELEASE = '{release}';" not in app:
        raise ValueError("HTML / application / worker version mismatch")
    if not (ROOT / ".nojekyll").is_file():
        raise ValueError("Missing .nojekyll")
    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
    if any(manifest[key] != "./" for key in ["id", "start_url", "scope"]):
        raise ValueError("Manifest must stay repository-relative")
    for icon in manifest["icons"] + [{"src": "./assets/icons/apple-touch-icon.png", "sizes": "180x180"}]:
        data = icon_path(icon["src"]).read_bytes()
        check_png(data, icon["sizes"], icon["src"])
    print(f"PASS release {release}: {len(assets)} asset checksums, version markers, manifest paths and icon dimensions")
    return assets


class RejectRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise ValueError(f"Unexpected HTTP {code} redirect for {req.full_url}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--write", metavar="VERSION")
    mode.add_argument("--check", action="store_true")
    mode.add_argument("--verify-url", metavar="HTTPS_OR_LOCALHOST_BASE")
    args = parser.parse_args()
    if args.write:
        if not re.fullmatch(VERSION, args.write):
            raise ValueError("Use a numeric major.minor.patch version")
        # Do not silently revise/reuse a release already recorded in Git.
        previous = subprocess.run(["git", "show", "HEAD:sw.js"], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
        if previous.returncode == 0:
            old = current(previous.stdout)
            if tuple(map(int, args.write.split('.'))) <= tuple(map(int, old.split('.'))):
                raise ValueError(f"Use a version newer than Git HEAD's {old}; never reuse a published version")
        stamp(ROOT / "index.html", r'(<meta name="kaizora-release" content=")[^"]+(">)', f'<meta name="kaizora-release" content="{args.write}">')
        stamp(ROOT / "js/pwa.js", r"const APP_RELEASE = '[^']+';", f"const APP_RELEASE = '{args.write}';")
        replacement = f"// BEGIN RELEASE\nconst RELEASE = '{args.write}';\nconst ASSETS = {json.dumps(inventory(), indent=2)};\n// END RELEASE"
        stamp(ROOT / "sw.js", BLOCK, replacement)
    assets = check()
    if args.verify_url:
        from urllib.parse import urlparse, urljoin
        base = args.verify_url
        url = urlparse(base)
        if (not url.hostname or url.username is not None or url.params or '?' in base or '#' in base
                or chr(92) in base or '%' in url.path or any(part in ('.', '..') for part in url.path.split('/'))):
            raise ValueError("Expected a plain application base URL")
        if not base.endswith('/') or (url.scheme != 'https' and not (url.scheme == 'http' and url.hostname in ['localhost', '127.0.0.1'])):
            raise ValueError("Use HTTPS or localhost HTTP, including the repository path and trailing slash")
        # Include the worker itself: it is deliberately not in its own inventory.
        assets = assets | {'sw.js': hashlib.sha256((ROOT / 'sw.js').read_bytes()).hexdigest()}
        opener = urllib.request.build_opener(RejectRedirect())
        for path, expected in assets.items():
            target = base if path == 'index.html' else urljoin(base, path)
            if target != (base if path == 'index.html' else base + path) or urlparse(target).netloc != url.netloc:
                raise ValueError("Unexpected release URL: " + path)
            request = urllib.request.Request(target, headers={"Cache-Control": "no-cache", "Accept-Encoding": "identity", "User-Agent": "Kaizora-release-verification"})
            with opener.open(request, timeout=20) as response:
                types = response.headers.get_all("Content-Type", [])
                if len(types) != 1:
                    raise ValueError("Expected exactly one Content-Type: " + path)
                check_type(path, types[0])
                if response.status != 200 or response.geturl() != target or hashlib.sha256(response.read()).hexdigest() != expected:
                    raise ValueError("Deployment bytes/status/URL mismatch: " + path)
        print(f"PASS deployed bytes: {len(assets)} files match {base}; no deployment change performed")


if __name__ == '__main__':
    try:
        main()
    except Exception as error:
        print(f"FAIL: {error}", file=sys.stderr)
        sys.exit(1)
