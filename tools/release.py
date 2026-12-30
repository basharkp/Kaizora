"""Kaizora release metadata/checksums. Python standard library; no build step.

Run from the repository root. --write changes only release markers and the
worker inventory; --check and --verify-url are read-only.
"""
import argparse
from html.parser import HTMLParser
import stat
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import urllib.request
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
VERSION = r"[0-9]+\.[0-9]+\.[0-9]+"
BLOCK = r"// BEGIN RELEASE\n.*?// END RELEASE"
MIME_TYPES = {
    ".html": {"text/html"},
    ".js": {"text/javascript", "application/javascript"},
    ".css": {"text/css"},
    ".svg": {"image/svg+xml"},
    ".png": {"image/png"},
    ".webmanifest": {"application/manifest+json", "application/json"},
}


def inspect_path(path, directory=False):
    info = path.lstat()
    if stat.S_ISLNK(info.st_mode) or getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT:
        raise ValueError("Link or reparse point refused")
    if directory:
        if not stat.S_ISDIR(info.st_mode):
            raise ValueError("Expected a directory")
    elif not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
        raise ValueError("Expected a single regular file")


def local_file(path):
    relative = path.relative_to(ROOT)
    if ".." in relative.parts:
        raise ValueError("Expected a repository file")
    for parent in relative.parents:
        inspect_path(ROOT / parent, directory=True)
    inspect_path(path)
    return path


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


# Reviewed public paths only. Regenerating the worker cannot approve new files.
SHELL = frozenset("""
assets/icons/apple-touch-icon.png
assets/icons/icon-192.png
assets/icons/icon-512.png
assets/icons/maskable-192.png
assets/icons/maskable-512.png
assets/kaizora-mark.svg
css/base.css
css/components.css
css/pwa.css
css/shell.css
css/tokens.css
index.html
js/app.js
js/appearance.js
js/data/backup.js
js/data/database.js
js/data/origin.js
js/data/preferences.js
js/data/schema.js
js/i18n.js
js/locales/en.js
js/locales/ml.js
js/modules.js
js/pwa.js
js/router.js
js/ui/data-panel.js
js/ui/icons.js
js/ui/navigation.js
js/ui/placeholder.js
js/views/home.js
manifest.webmanifest
""".split())
DISABLED_POLICY = "21a907f602d1424f81c7afbceb61b74efe9bb08bcaab01a8f894494b3afa031c"


def inventory():
    for name in ("sw.js", ".nojekyll"):
        local_file(ROOT / name)
    directories = {parent.as_posix() for name in SHELL for parent in Path(name).parents}
    for folder in ("css", "js", "assets"):
        pending = [ROOT / folder]
        while pending:
            directory = pending.pop()
            inspect_path(directory, directory=True)
            for path in directory.iterdir():
                name = path.relative_to(ROOT).as_posix()
                if name in directories:
                    pending.append(path)
                elif name not in SHELL:
                    raise ValueError("Unreviewed release entry: " + name)
    hashes = {name: hashlib.sha256(local_file(ROOT / name).read_bytes()).hexdigest()
              for name in sorted(SHELL)}
    if hashes["js/data/origin.js"] != DISABLED_POLICY:
        raise ValueError("Expected the reviewed disabled policy")
    return hashes


def unique(source, key):
    markers = re.findall(r"\bconst\s+" + key + r"\s*=", source)
    matches = re.findall(r"^const " + key + r" = '(" + VERSION + r")';$", source, re.M)
    if len(markers) != 1 or len(matches) != 1:
        raise ValueError("Invalid or ambiguous release marker: " + key)
    return matches[0]


def current(source):
    return unique(source, "RELEASE")


class ReleaseHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.versions = []
        self.in_head = False

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False

    def handle_starttag(self, tag, attrs):
        if tag == "head":
            self.in_head = True
        if tag == "meta" and any(k == "name" and (v or "").strip().lower() == "kaizora-release" for k, v in attrs):
            version = dict(attrs).get("content")
            if not self.in_head or not version or self.get_starttag_text() != f'<meta name="kaizora-release" content="{version}">':
                raise ValueError("Invalid release marker")
            self.versions.append(version)


def check_markers(release):
    html = local_file(ROOT / "index.html").read_text(encoding="utf-8")
    app = local_file(ROOT / "js/pwa.js").read_text(encoding="utf-8")
    parser = ReleaseHTML()
    parser.feed(html)
    parser.close()
    if parser.versions != [release] or unique(app, "APP_RELEASE") != release:
        raise ValueError("Invalid or ambiguous release marker")


def stamp(path, pattern, replacement):
    source = local_file(path).read_text(encoding="utf-8")
    source, count = re.subn(pattern, lambda _: replacement, source, flags=re.S)
    if count != 1:
        raise ValueError(f"Missing release marker: {path.name}")
    path.write_text(source, encoding="utf-8", newline="\n")


def check():
    source = local_file(ROOT / "sw.js").read_text(encoding="utf-8")
    release = current(source)
    match = re.search(r"const ASSETS = (\{.*?\});", source, re.S)
    assets = json.loads(match[1])
    actual = inventory()
    if assets != actual:
        differences = sorted(k for k in assets.keys() | actual.keys() if assets.get(k) != actual.get(k))
        raise ValueError("Stale release inventory: " + ", ".join(differences))
    check_markers(release)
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
        inventory()  # Reject unexpected files before changing any marker.
        check_markers(current((ROOT / "sw.js").read_text(encoding="utf-8")))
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
