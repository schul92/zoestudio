"""Guard for improve.sh: only the chosen post object may differ from HEAD. Usage: check-improve.py <slug>"""
import re, subprocess, sys
slug, f = sys.argv[1], 'src/data/blogContent.ts'
def split(text):
    L = text.split('\n'); hit = [i for i, l in enumerate(L) if re.match(r'''\s*["']?slug["']?:\s*["']%s["']''' % re.escape(slug), l)]
    assert len(hit) == 1, f'slug found {len(hit)} times'
    a = next(i for i in range(hit[0], -1, -1) if L[i] == '  {'); b = next(i for i in range(hit[0], len(L)) if L[i] in ('  },', '  }'))
    return '\n'.join(L[:a]), '\n'.join(L[a:b + 1]), '\n'.join(L[b + 1:])
old, new = split(subprocess.run(['git', 'show', f'HEAD:{f}'], capture_output=True, text=True, check=True).stdout), split(open(f).read())
assert old[0] == new[0] and old[2] == new[2], 'text outside the post changed'
assert old[1] != new[1], 'nothing changed'
assert len(new[1]) >= 0.9 * len(old[1]), f'post got shorter: {len(old[1])} -> {len(new[1])}'
get = lambda t, k: re.search(r'''["']?%s["']?:\s*["']([^"']+)["']''' % k, t)
for k in ('date', 'image'):
    a, b = get(old[1], k), get(new[1], k); assert (a and a.group(1)) == (b and b.group(1)), f'{k} changed'
assert not re.search(r'search console (data|shows|impressions)|서치콘솔 (데이터|노출)', new[1][:0] + ''.join(set(new[1].split('\n')) - set(old[1].split('\n'))), re.I), 'mentions our private search data'
print('ok', len(old[1]), '->', len(new[1]))
