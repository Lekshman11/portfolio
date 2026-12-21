from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote

root = Path(__file__).resolve().parent.parent / 'out'
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.urls = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.add(a['id'])
        for k in ('href', 'src'):
            u = a.get(k, '')
            if u.startswith('#') or (u.startswith('/') and not u.startswith('//')):
                self.urls.append(u)
pages = {}
for file in root.rglob('*.html'):
    page = Page()
    page.feed(file.read_text())
    pages[file] = page
assert pages, 'Run npm run build first'
errors = []
count = 0
for file, page in pages.items():
    for u in page.urls:
        count += 1
        url = urlparse(u)
        path = root / unquote(url.path.lstrip('/')) if url.path else file
        if path.is_dir():
            path = path / 'index.html'
        if not path.exists():
            errors.append((file, u, 'missing path'))
        elif url.fragment and path in pages and url.fragment not in pages[path].ids:
            errors.append((file, u, 'missing anchor'))
print(f'{len(pages)} HTML files; {count} internal references; {len(errors)} errors')
for err in errors:
    print(err)
assert not errors
