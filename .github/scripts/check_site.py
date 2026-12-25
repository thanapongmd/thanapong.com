"""Checks that run on every pull request. Run locally: python3 .github/scripts/check_site.py"""
import gzip, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
html = (ROOT / "index.html").read_text()
problems = []

# 1. Every local file the page uses must exist.
body = re.sub(r"(<script\b[^>]*>).*?</script>", r"\1", html, flags=re.S)
urls = re.findall(r'\b(?:href|src|poster|content)="([^"]+)"', body)
local = set()
for u in urls:
    own = u.startswith("https://thanapong.com/")
    u = u.removeprefix("https://thanapong.com/")
    if re.match(r"[a-zA-Z][\w+.-]*:|//|#", u) or not re.search(r"\.\w{2,5}([?#]|$)", u) or (" " in u and not own):
        continue
    local.add(re.split(r"[?#]", u)[0])
problems += [f"missing file: {u}" for u in sorted(local) if not (ROOT / u).is_file()]

# 2. The translations in the page must match i18n/, with nothing left untranslated.
page = json.loads(re.search(r'id="i18n-data">(.*?)</script>', html, re.S).group(1))
english = json.loads((ROOT / "i18n/en.json").read_text())
extra = json.loads((ROOT / "i18n/extra.json").read_text())
for lang in ("th", "zh", "de", "ja"):
    source = json.loads((ROOT / f"i18n/{lang}.json").read_text())
    source.update(extra.get(lang, {}))
    for text in english:
        if not source.get(text):
            problems.append(f"{lang}: no translation for: {text[:70]}")
        elif page[lang].get(text) != source[text]:
            problems.append(f"{lang}: page is out of date, run python3 i18n/build.py: {text[:70]}")

# 3. The page must stay light: photos belong in img/ (the hero photo is the one exception).
size = len(gzip.compress(html.encode())) // 1024
if size > 300:
    problems.append(f"index.html is {size} KB compressed (limit 300 KB): move embedded photos to img/")

print(f"Checked {len(local)} files, {len(english)} texts in 4 translations, page size {size} KB.")
for p in problems:
    print("PROBLEM:", p)
print("All checks passed." if not problems else f"{len(problems)} problem(s) found.")
sys.exit(bool(problems))
