"""Build or verify the fixed, reviewed Pages folder. Local files only."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

import release

ROOT = release.ROOT
OUTPUT = ROOT / "dist/cloudflare-pages-2.0.8-review3"
HOST = ROOT / "deploy/cloudflare"
# Independent pins for the reviewed 2.0.8 worker (including its entire
# inventory) and the two host controls. Review again for each new release.
WORKER = "bd84d7230573b6954703cefed39847bab1feaf594ec9bdd2906674ffde56163e"
CONTROLS = {
    "_headers": "cd32fb944b77e35191af55b8072ac129dca20106bf038760d77783cebde41ebd",
    "404.html": "fb9a2311176118efb5bef8cc862b929acb54e17986d1c8cac98ee0161604ec50",
}


def read_checked(path, digest):
    release.inspect_path(path)
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError("Checksum mismatch for " + path.name)
    return data


def check_tree(folder, expected):
    release.inspect_path(folder, directory=True)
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
    if assets.keys() != release.SHELL:
        raise ValueError("Worker paths differ from the reviewed shell")
    for name in assets:
        if name in ("index.html", "manifest.webmanifest"):
            continue
        if not re.fullmatch(r"(?:js|css|assets)/(?:[a-z0-9-]+/)*[a-z0-9-]+\.(?:js|css|png|svg)", name):
            raise ValueError("Unsafe or unexpected inventory path")
    return assets


def prepare(verify):
    assets = inventory(read_checked(ROOT / "sw.js", WORKER))
    for name in ("index.html", "manifest.webmanifest", ".nojekyll"):
        release.inspect_path(ROOT / name)
    for folder in ("assets", "css", "js"):
        prefix = folder + "/"
        check_tree(ROOT / folder, {n[len(prefix):]: h for n, h in assets.items() if n.startswith(prefix)})
    release.inspect_path(HOST.parent, directory=True)
    check_tree(HOST, CONTROLS)
    if release.check() != assets:
        raise ValueError("Release inventory disagreement")
    expected = assets | {"sw.js": WORKER} | CONTROLS
    if OUTPUT.parent.exists():
        release.inspect_path(OUTPUT.parent, directory=True)
    if not verify:
        OUTPUT.parent.mkdir(exist_ok=True)
        release.inspect_path(OUTPUT.parent, directory=True)
        OUTPUT.mkdir()  # Never merge into, overwrite or clean an existing folder.
        for name, digest in expected.items():
            source = HOST if name in CONTROLS else ROOT
            data = read_checked(source / name, digest)
            target = OUTPUT / name
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("xb") as stream:
                stream.write(data)
    check_tree(OUTPUT, expected)
    print(f"PASS dist/cloudflare-pages-2.0.8-review3: {len(expected)} exact files, {len(assets)} shell + worker + 2 controls")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--verify", action="store_true", help="Check existing output without writing")
    try:
        prepare(parser.parse_args().verify)
    except (OSError, ValueError) as error:
        sys.exit(f"FAIL: {error}. Reject incomplete output.")
