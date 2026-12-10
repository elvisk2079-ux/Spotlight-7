# Adds a "parts" switcher under the header of each part page in a lesson folder.
# usage: python3 parts_nav.py <folder> "<lesson title>" part-1.html:"Часть 1" part-2.html:"Часть 2" ...
import sys, re
folder, title, *parts = sys.argv[1:]
parts = [p.split(':', 1) for p in parts]
css = ('<style>.parts-nav{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 14px}'
       '.parts-nav a{font-size:14px;font-weight:600;text-decoration:none;padding:5px 12px;border-radius:999px;border:1.5px solid var(--line);color:var(--ink);background:var(--card)}'
       '.parts-nav a.on{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}'
       '.parts-nav .home{border:none;background:none;color:var(--accent);padding-left:0}</style>')
for f, _ in parts:
    p = f'{folder}/{f}'
    s = open(p).read()
    s = re.sub(r'<style>\.parts-nav.*?</style><nav class="parts-nav".*?</nav>\n?', '', s, flags=re.S)
    links = ''.join(f'<a href="{g}"{" class=\"on\"" if g == f else ""}>{lab}</a>' for g, lab in parts)
    nav = f'{css}<nav class="parts-nav" aria-label="Части"><a class="home" href="index.html">← {title}</a>{links}</nav>\n'
    s = s.replace('<header class="hero wrap">\n', '<header class="hero wrap">\n' + nav, 1)
    assert 'parts-nav' in s, p
    open(p, 'w').write(s)
print('ok', len(parts))
