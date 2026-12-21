from pathlib import Path
from html.parser import HTMLParser
root=Path(__file__).resolve().parents[1]
class Links(HTMLParser):
    def __init__(self): super().__init__(); self.links=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag in ("a","script","link","img"):
            for key in ("href","src"):
                if a.get(key): self.links.append(a[key])
errors=[]
for f in [root/"index.html",*(root/"pages").glob("*.html")]:
    p=Links(); p.feed(f.read_text(encoding="utf-8"))
    for link in p.links:
        if link.startswith(("http://","https://","mailto:","tel:","#","data:")): continue
        target=(f.parent/link.split("#")[0]).resolve()
        if not target.exists(): errors.append(f"{f.relative_to(root)} -> {link}")
print("Liens locaux cassés :" if errors else "Aucun lien local cassé détecté.")
for e in errors: print(" -",e)
raise SystemExit(bool(errors))
