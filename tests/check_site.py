"""Basic offline content, navigation and security regression checks."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1] / "site"
source = (root / "index.html").read_text(encoding="utf-8")

class Audit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.categories = []
        self.filters = set()
        self.csp = ""
        self.h1 = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        assert tag not in {"iframe", "object", "embed", "form", "base"}, tag
        assert not any(k.startswith("on") or k == "style" for k in a), tag
        if tag == "h1": self.h1 += 1
        if "id" in a:
            assert a["id"] not in self.ids, a["id"]
            self.ids.add(a["id"])
        if tag == "html": assert a.get("lang") == "en"
        if tag == "img": assert "alt" in a
        if tag == "meta" and a.get("http-equiv") == "Content-Security-Policy":
            self.csp = a["content"]
        if tag == "script": assert a.get("src"), "Inline script"
        if "data-category" in a: self.categories.extend(a["data-category"].split())
        if "data-filter" in a: self.filters.add(a["data-filter"])
        for k in ("href", "src"):
            if k in a: self.links.append((tag, a[k]))
audit = Audit()
audit.feed(source)
assert audit.h1 == 1
assert "default-src 'none'" in audit.csp and "connect-src 'none'" in audit.csp
assert set(audit.categories) | {"all"} == audit.filters
for tag, url in audit.links:
    p = urlsplit(url)
    if p.scheme or p.netloc:
        assert tag == "a" and p.scheme == "https" and not p.username and not p.password, url
    elif p.path:
        target = (root / p.path).resolve()
        assert target.is_relative_to(root.resolve()) and target.is_file(), url
    elif p.fragment:
        assert p.fragment in audit.ids, url
assert "not a diagnostic system" in source
assert "Planning" in source
assert "mailto:" not in source
for f in root.rglob("*"):
    if f.is_file():
        assert f.name != ".env" and f.suffix not in {".pem", ".key"}
print("PASS: document structure, filters, local assets, navigation, restrictive CSP and public-content safeguards.")
