"""Embed the storefront's local assets into a single portable HTML document."""

from base64 import b64encode
from html import escape
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
TARGET = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "dist" / "jira-kankaset.html"
MIMES = {".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp"}


def embed(path):
    return "data:" + MIMES[path.suffix] + ";base64," + b64encode(path.read_bytes()).decode("ascii")


def read(path):
    return path.read_text(encoding="utf-8")


def render():
    page = read(ROOT / "index.html")
    styles = read(ASSETS / "store.css")
    styles = re.sub(r'url\("(fonts/[^"]+)"\)', lambda m: "url(" + embed(ASSETS / m[1]) + ")", styles)
    page = page.replace('<link rel="stylesheet" href="assets/store.css">', "<style>\n" + styles + "\n</style>")
    scripts = []
    for name in ("catalog.js", "store.js"):
        tag = f'<script defer src="assets/{name}"></script>'
        assert page.count(tag) == 1
        page = page.replace(tag, "")
        scripts.append("<script>\n" + read(ASSETS / name) + "\n</script>")
    licenses = "\n\n".join(p.name + "\n" + read(p) for p in sorted((ASSETS / "fonts").glob("*-LICENSE.txt")))
    page = page.replace("</body>", '<template id="licenses">' + escape(licenses) + "</template>\n"
                        + "\n".join(scripts) + "\n</body>")
    page = re.sub(r'assets/[\w-]+\.(?:webp|svg)', lambda m: embed(ROOT / m[0]), page)
    assert "assets/" not in page
    return page


if __name__ == "__main__":
    if TARGET.resolve() == ROOT / "index.html" or TARGET.suffix != ".html":
        raise ValueError("Choose a separate HTML output file")
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_text(render(), encoding="utf-8")
    print(TARGET.resolve())
