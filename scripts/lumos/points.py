#!/usr/bin/env python3
"""Point clouds for the home page's light story (components/home/lightScene.ts): a molar, the globe and the light bulb from
our logo. Needs numpy + Pillow and Natural Earth land (public domain), e.g. unpkg.com/world-atlas@2.0.2/land-110m.json.

  python3 scripts/lumos/points.py land-110m.json public/hero

Writes points-<n>-<hash>.txt (binary; .txt so the locale middleware skips it) and prints the file names for lightScene.ts.
Layout, little endian, n points in random order so any prefix is a fair sample:
  int16[n*3] tooth xyz, int16[n*3] globe xyz, int16[n*3] bulb xyz (all value/32767*1.25),
  int8[n*3] tooth normal, int8[n*3] bulb normal (0,0,0 = inner light: pulp, filament), uint8[n] globe land flag
"""
import hashlib, json, os, sys
import numpy as np
from PIL import Image, ImageDraw

rng = np.random.default_rng(7)
SIZES = (14000, 6500)

# ── signed distance helpers ──
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ellip(p, c, r):
    q = (p - c) / r
    k0 = np.linalg.norm(q, axis=1); k1 = np.linalg.norm(q / r, axis=1)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
def cone(p, a, b, ra, rb, sz=1.0):
    """Tapered capsule, squashed in z by sz."""
    s = np.array([1, 1, sz]); p, a, b = p * s, np.array(a) * s, np.array(b) * s
    ab = b - a; t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1)
    return np.linalg.norm(p - a - t[:, None] * ab, axis=1) - (ra + (rb - ra) * t)

def tooth(p):
    d = ellip(p, np.array([0, .40, 0]), np.array([.66, .44, .56]))
    for x in (-.31, .31):
        for z in (-.24, .24): d = smin(d, ellip(p, np.array([x, .70, z]), np.array([.27, .25, .25])), .10)
    d = smax(d, -ellip(p, np.array([0, .98, 0]), np.array([.17, .26, .52])), .12)
    d = smax(d, -ellip(p, np.array([0, .98, 0]), np.array([.56, .16, .13])), .10)
    for s in (-1, 1):
        r = smin(cone(p, (s*.27, .16, 0), (s*.40, -.45, 0), .30, .19, .72), cone(p, (s*.40, -.45, 0), (s*.33, -1.0, 0), .19, .055, .72), .06)
        d = smin(d, r, .10)
    return d
def pulp(p):
    d = ellip(p, np.array([0, .30, 0]), np.array([.27, .14, .2]))
    for s in (-1, 1):
        d = smin(d, cone(p, (s*.2, .24, 0), (s*.385, -.45, 0), .075, .035), .06)
        d = smin(d, cone(p, (s*.385, -.45, 0), (s*.33, -.9, 0), .035, .012), .02)
    return d
def grad(f, p, e=1e-3):
    g = np.stack([f(p + e * np.eye(3)[i]) - f(p - e * np.eye(3)[i]) for i in range(3)], 1)
    return g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)
def surface(f, n, lo, hi):
    out = []
    while sum(map(len, out)) < n:
        p = rng.uniform(lo, hi, (400000, 3)); d = f(p); p = p[np.abs(d) < .02]
        for _ in range(4): p = p - grad(f, p) * f(p)[:, None]
        out.append(p)
    p = np.concatenate(out); p = p[rng.permutation(len(p))[:n]]
    return p, grad(f, p)

def make_tooth(n):
    m = int(n * .13)
    a, na = surface(tooth, n - m, (-.95, -1.15, -.8), (.95, 1.1, .8))
    b, _ = surface(pulp, m, (-.6, -1, -.4), (.6, .6, .4))
    return np.concatenate([a, b]), np.concatenate([na, np.zeros_like(b)])

def make_globe(n, land):
    topo = json.load(open(land)); sc, tr = topo['transform']['scale'], topo['transform']['translate']
    arcs = [np.cumsum(np.array(a), 0) * sc + tr for a in topo['arcs']]
    W, H = 2880, 1440; im = Image.new('L', (W, H)); dr = ImageDraw.Draw(im)
    def ring(ids): return np.concatenate([arcs[i] if i >= 0 else arcs[~i][::-1] for i in ids])
    for g in topo['objects']['land']['geometries']:
        for poly in (g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]):
            for k, r in enumerate(poly):
                xy = ring(r); dr.polygon([((x + 180) / 360 * W, (90 - y) / 180 * H) for x, y in xy], fill=0 if k else 255)
    M = np.array(im) > 0
    k = n * 14; i = np.arange(k) + .5; y = 1 - 2 * i / k; t = i * np.pi * (3 - 5 ** .5); w = np.sqrt(1 - y * y)
    p = np.stack([w * np.sin(t), y, w * np.cos(t)], 1)
    lon = np.degrees(np.arctan2(p[:, 0], p[:, 2])); lat = np.degrees(np.arcsin(p[:, 1]))
    L = M[np.clip(((90 - lat) / 180 * H).astype(int), 0, H - 1), np.clip(((lon + 180) / 360 * W).astype(int), 0, W - 1)] & (lat > -60)
    nl = int(n * .8); a = rng.permutation(np.flatnonzero(L))[:nl]; b = rng.permutation(np.flatnonzero(~L))[:n - len(a)]
    return np.concatenate([p[a], p[b]]), np.concatenate([np.ones(len(a)), np.zeros(len(b))])

def bez(p0, p1, p2, p3, n=60):
    t = np.linspace(0, 1, n)[:, None]; P = [np.array(q, float) for q in (p0, p1, p2, p3)]
    return (1-t)**3*P[0] + 3*(1-t)**2*t*P[1] + 3*(1-t)*t*t*P[2] + t**3*P[3]
def make_bulb(n):
    # The logo's outline (public/logo.svg, right half), turned around its axis.
    glass = np.concatenate([bez((50,20),(63.807,20),(75,31.193),(75,45)), bez((75,45),(75,53.284),(70.837,60.622),(64.453,65.047)), bez((64.453,65.047),(63.281,65.922),(62.5,67.266),(62.5,68.75),20)])
    ys = np.linspace(68.75, 78.5, 160); screw = np.stack([62.2 + 1.15 * np.sin((ys - 68.75) / 9.75 * 3 * 2 * np.pi), ys], 1)
    cap = np.concatenate([[[58.5, 78.6]], bez((57.5,80),(57.5,82.761),(55.261,85),(52.5,85),30), [[50, 85]]])
    S = 33.
    def turn(prof, m):
        r = (prof[:, 0] - 50) / S; y = (52.5 - prof[:, 1]) / S
        seg = np.hypot(np.diff(r), np.diff(y)); c = np.concatenate([[0], np.cumsum(seg * (r[1:] + r[:-1]) / 2)])
        u = np.interp(rng.uniform(0, c[-1], m), c, np.arange(len(c))); R = np.interp(u, np.arange(len(r)), r); Y = np.interp(u, np.arange(len(y)), y)
        k = np.clip(u.astype(int), 0, len(seg) - 1); dr, dy = np.diff(r)[k], np.diff(y)[k]; L = np.hypot(dr, dy) + 1e-9
        th = rng.uniform(0, 2 * np.pi, m); nr, ny = -dy / L, dr / L
        return np.stack([R * np.sin(th), Y, R * np.cos(th)], 1), np.stack([nr * np.sin(th), ny, nr * np.cos(th)], 1)
    ng, ns, nc = int(n * .56), int(n * .17), int(n * .07)
    parts = [turn(glass, ng), turn(screw, ns), turn(cap, nc)]
    m = n - ng - ns - nc; mc = int(m * .68); t = rng.uniform(0, 1, mc)
    Y0 = (52.5 - 44) / S; a = t * 2 * np.pi * 7; r = .072
    coil = np.stack([(t - .5) * .56, Y0 + r * np.sin(a) - .10 * (2 * t - 1) ** 2, r * np.cos(a)], 1) + rng.normal(0, .006, (mc, 3))
    k = m - mc; t = rng.uniform(0, 1, (k, 1)); s = np.where(rng.random((k, 1)) < .5, -1., 1.)
    A = np.concatenate([s * .28, np.full((k, 1), Y0 - .1), np.zeros((k, 1))], 1); B = np.concatenate([s * .07, np.full((k, 1), -.5), np.zeros((k, 1))], 1)
    wires = A + (B - A) * t + rng.normal(0, .005, (k, 3))
    inner = np.concatenate([coil, wires]); parts.append((inner, np.zeros_like(inner)))
    return np.concatenate([q[0] for q in parts]), np.concatenate([q[1] for q in parts])

if __name__ == '__main__':
    land, out = sys.argv[1:3]
    for n in SIZES:
        (tp, tn), (gp, gl), (bp, bn) = make_tooth(n), make_globe(n, land), make_bulb(n)
        i, j, k = (rng.permutation(n) for _ in range(3))
        q = lambda a: np.clip(np.round(a / 1.25 * 32767), -32767, 32767).astype('<i2').tobytes()
        s = lambda a: np.round(a * 127).astype('i1').tobytes()
        data = q(tp[i]) + q(gp[j]) + q(bp[k]) + s(tn[i]) + s(bn[k]) + gl[j].astype('u1').tobytes()
        name = f'points-{n}-{hashlib.sha1(data).hexdigest()[:8]}.txt'
        open(os.path.join(out, name), 'wb').write(data); print(name, len(data))
