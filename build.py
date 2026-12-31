from html.parser import HTMLParser
from pathlib import Path
import shutil


ROOT = Path(__file__).parent
DIST = ROOT / "dist"


class CatalogCounts(HTMLParser):
    def __init__(self):
        super().__init__()
        self.section = None
        self.published = 0
        self.translated = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "section":
            self.section = attrs.get("id")
            return

        if self.section == "audio":
            return

        classes = attrs.get("class", "").split()
        if "liv" not in classes:
            return

        if tag in {"a", "article"}:
            self.published += 1
            href = attrs.get("href", "")
            if tag == "a" and href.startswith(("http://", "https://")):
                self.translated += 1

    def handle_endtag(self, tag):
        if tag == "section":
            self.section = None


catalog = (ROOT / "catalog.html").read_text(encoding="utf-8")
counts = CatalogCounts()
counts.feed(catalog)

template = (ROOT / "index.template.html").read_text(encoding="utf-8")
if template.count("{{CATALOG}}") != 1:
    raise SystemExit("Expected exactly one catalog placeholder in index.template.html")

page = template.replace("{{CATALOG}}", catalog)
page = page.replace("{{TOTAL_BOOKS}}", str(counts.published))
page = page.replace("{{TRANSLATED_BOOKS}}", str(counts.translated))
if "{{" in page or "}}" in page:
    raise SystemExit("Unresolved template placeholder")

DIST.mkdir(exist_ok=True)
(DIST / "index.html").write_text(page, encoding="utf-8")
(ROOT / "index.html").write_text(page, encoding="utf-8")
for name in ("styles.css", "script.js", "favicon.svg"):
    shutil.copy2(ROOT / name, DIST / name)
shutil.copytree(ROOT / "assets", DIST / "assets", dirs_exist_ok=True)

print(f"Built {counts.published} books ({counts.translated} with links); audiobooks excluded.")
