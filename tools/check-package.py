"""Negative packaging checks on disposable copies of public files only."""
import importlib.util
from pathlib import Path
import shutil
import tempfile
from types import SimpleNamespace
from unittest.mock import patch

import release


def reject(action, reason):
    try:
        action()
    except (ValueError, OSError) as error:
        if reason not in str(error):
            raise
    else:
        raise AssertionError("Unexpected acceptance: " + reason)


def check(root):
    source = release.ROOT
    paths = release.check()
    for name in [*paths, "sw.js", ".nojekyll", "deploy/cloudflare/_headers",
                 "deploy/cloudflare/404.html"]:
        target = root / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source / name, target)

    spec = importlib.util.spec_from_file_location("pages", source / "tools/prepare-pages.py")
    pages = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(pages)
    release.ROOT = pages.ROOT = root
    pages.HOST = root / "deploy/cloudflare"
    pages.OUTPUT = root / "output"
    try:
        pages.prepare(False)
        for path in ["js/fixture.js", "js/data/.hidden", "assets/test.json",
                     "css/base.css.map", "js/harness.html", "js/sample.backup.json"]:
            extra = root / path
            extra.write_bytes(b"synthetic")
            reject(release.inventory, "Unreviewed release entry")
            extra.unlink()
        policy = root / "js/data/origin.js"
        original = policy.read_bytes()
        policy.write_bytes(original.replace(b"'disabled'", b"'production'"))
        reject(release.inventory, "disabled policy")
        policy.write_bytes(original)

        extra = pages.OUTPUT / "fixture.js"
        extra.write_bytes(b"synthetic")
        reject(lambda: pages.prepare(True), "Unexpected or missing")
        extra.unlink()
        packaged = pages.OUTPUT / "js/data/origin.js"
        packaged.write_bytes(b"altered")
        reject(lambda: pages.prepare(True), "Checksum mismatch")
        packaged.write_bytes(original)
        reject(lambda: pages.inventory(b'const ASSETS = {"js/fixture.js":"x"};'), "Worker paths differ")
        linked = root / "js/router.js"
        saved = linked.read_bytes()
        linked.unlink()
        linked.hardlink_to(policy)
        reject(release.check, "single regular file")
        reject(lambda: pages.prepare(True), "single regular file")
        linked.unlink()
        linked.write_bytes(saved)
        # Exercise the Windows attribute even on hosts without junction rights.
        for path in [root / "js", root / "js/data", root / "index.html", root / "sw.js", linked]:
            real = Path.lstat
            def marked(candidate):
                if candidate == path:
                    return SimpleNamespace(st_mode=real(candidate).st_mode, st_file_attributes=0x400)
                return real(candidate)
            with patch.object(Path, "lstat", marked):
                reject(release.check, "reparse point")
                reject(lambda: pages.prepare(True), "reparse point")

        release_id = release.current((root / "sw.js").read_text(encoding="utf-8"))
        for path, token in [(root / "index.html", "kaizora-release"),
                            (root / "js/pwa.js", "APP_RELEASE"),
                            (root / "sw.js", "const RELEASE =")]:
            original = path.read_text(encoding="utf-8")
            marker, = [line for line in original.splitlines() if token in line and release_id in line]
            for fragment in ["", marker + "\n" + marker, marker.replace(release_id, "x.0.8"),
                             marker.replace(release_id, "2.0.7")]:
                path.write_text(original.replace(marker, fragment), encoding="utf-8")
                reject(lambda: release.check_markers(release.current((root / "sw.js").read_text(encoding="utf-8"))), "marker")
            path.write_bytes((source / path.relative_to(root)).read_bytes())

        worker = root / "sw.js"
        worker.write_bytes(worker.read_bytes() + b" ")
        release.check()  # Inventory still agrees. Only the independent pin catches this.
        reject(lambda: pages.prepare(True), "Checksum mismatch")
        print("PASS 35 exclusions, tamper, link and marker checks")
    finally:
        release.ROOT = source


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="kaizora-package-") as directory:
        check(Path(directory))
