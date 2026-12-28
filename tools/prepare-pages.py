"""Build or verify the fixed, reviewed Pages folder. Local files only."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import stat
import sys

import release

ROOT = release.ROOT
OUTPUT = ROOT / "dist/cloudflare-pages"
HOST = ROOT / "deploy/cloudflare"
# Independent pins for the reviewed 2.0.7 worker (including its entire
# inventory) and the two host controls. Review again for each new release.
WORKER = "cdcbc15cbd03cef60917cc650b312a9d8eee1db5364875fcd1464a3f52392bcf"
CONTROLS = {
    "_headers": "cd32fb944b77e35191af55b8072ac129dca20106bf038760d77783cebde41ebd",
    "404.html": "fb9a2311176118efb5bef8cc862b929acb54e17986d1c8cac98ee0161604ec50",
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


def read_checked(path, digest):
    inspect_path(path)
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError("Checksum mismatch for " + path.name)
    return data


def check_tree(folder, expected):
    inspect_path(folder, directory=True)
    children = {}
    for name, digest in expected.items():
        first, _, rest = name.partition("/")
        children.setdefault(first, {})[rest] = digest
    if {p.name for p in folder.iterdir()} != children.keys():
        raise ValueError("Unexpected or missing entry under " + folder.name)
    for name, group in children.items():
        if "" in group:
            read_checked(folder / name, group[""])
        else:
            check_tree(folder / name, group)


def inventory(worker):
    assets = json.loads(re.search(rb"const ASSETS = (\{.*?\});", worker, re.S)[1])
    for name in assets:
        if name in ("index.html", "manifest.webmanifest"):
            continue
        if not re.fullmatch(r"(?:js|css|assets)/(?:[a-z0-9-]+/)*[a-z0-9-]+\.(?:js|css|png|svg)", name):
            raise ValueError("Unsafe or unexpected inventory path")
    return assets


def prepare(verify):
    assets = inventory(read_checked(ROOT / "sw.js", WORKER))
    for name in ("index.html", "manifest.webmanifest", ".nojekyll"):
        inspect_path(ROOT / name)
    for folder in ("assets", "css", "js"):
        prefix = folder + "/"
        check_tree(ROOT / folder, {n[len(prefix):]: h for n, h in assets.items() if n.startswith(prefix)})
    inspect_path(HOST.parent, directory=True)
    check_tree(HOST, CONTROLS)
    if release.check() != assets:
        raise ValueError("Release inventory disagreement")
    expected = assets | {"sw.js": WORKER} | CONTROLS
    if OUTPUT.parent.exists():
        inspect_path(OUTPUT.parent, directory=True)
    if not verify:
        OUTPUT.parent.mkdir(exist_ok=True)
        inspect_path(OUTPUT.parent, directory=True)
        OUTPUT.mkdir()  # Never merge into, overwrite or clean an existing folder.
        for name, digest in expected.items():
            source = HOST if name in CONTROLS else ROOT
            data = read_checked(source / name, digest)
            target = OUTPUT / name
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("xb") as stream:
                stream.write(data)
    check_tree(OUTPUT, expected)
    print(f"PASS dist/cloudflare-pages: {len(expected)} exact files, {len(assets)} shell + worker + 2 controls")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--verify", action="store_true", help="Check existing output without writing")
    try:
        prepare(parser.parse_args().verify)
    except (OSError, ValueError) as error:
        sys.exit(f"FAIL: {error}. Reject incomplete output.")
