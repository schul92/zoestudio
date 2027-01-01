"""Prints the slug to improve, then its search queries as text. stdin: JSON from gsc-candidates.mjs ([] = geo mode). argv[1]: done list."""
import datetime, json, re, sys
cand = json.loads(sys.stdin.read() or '[]')
limit = str(datetime.date.today() - datetime.timedelta(days=45))
done = {l.split('\t')[0] for l in open(sys.argv[1]).read().splitlines() if '\t' in l and l.split('\t')[1] >= limit}
text = open('src/data/blogContent.ts').read()
pillar = dict(re.findall(r"^  '([a-z0-9-]+)': '([a-z-]+)',$", open('src/data/blogClusters.ts').read(), re.M))
heads = [(m.start(), m.group(1)) for m in re.finditer(r'''^ {4}["']?slug["']?:\s*["']([a-z0-9-]+)["']''', text, re.M)]
body = {s: text[a:(heads[i + 1][0] if i + 1 < len(heads) else len(text))] for i, (a, s) in enumerate(heads)}
client = lambda s: 'case-study' in s  # a client's own name is not a buyer question
for c in cand:
    if c['slug'] in body and c['slug'] not in done and not client(c['slug']) and c['missed'] >= 0.05:
        print(c['slug']); print('Search queries (main one first):\n' + '\n'.join('- ' + re.sub(r'\s+', ' ', q['query'])[:160] for q in c['queries'])); sys.exit()
ORDER = ['clinic-marketing', 'ai-services', 'naver-marketing', 'professional-services', 'switching-vendor', 'website-cost', 'bilingual-seo', 'beauty-wellness']
date = lambda s: (re.search(r'''["']?updatedDate["']?:\s*["']([\d-]+)''', body[s]) or re.search(r'''["']?date["']?:\s*["']([\d-]+)''', body[s])).group(1)
old = [s for s in body if s not in done and not client(s) and pillar.get(s) in ORDER and not re.search(r'''^ {4}["']?sources["']?:''', body[s], re.M)]
if not old: sys.exit('nothing left')
s = min(old, key=lambda s: (ORDER.index(pillar[s]), date(s)))
print(s); print('No query data. Make it the clearest answer to the question in its title, with sources read today, so AI assistants can cite it.')
