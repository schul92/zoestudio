#!/usr/bin/env python3
"""Soft light images for the home page: rays behind the hero laptop, the stage beam of the launch turntable.
  python3 scripts/lumos/light.py public/hero"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
out = sys.argv[1]; rng = np.random.default_rng(3)
def save(a, rgb, name, q=60):
    a = np.clip(a, 0, 1); h, w = a.shape
    Image.fromarray(np.dstack([np.broadcast_to(np.array(rgb, 'u1'), (h, w, 3)), (a * 255).round().astype('u1')])).save(os.path.join(out, name), quality=q, alpha_quality=100, method=6)
# Rays
n = 640; y, x = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1; r = np.hypot(x, y); a = np.arctan2(y, x)
s = np.zeros_like(a)
for k, w in ((5, .5), (9, .6), (14, .55), (23, .5), (37, .32)):
    s += w * np.clip(np.sin(a * k + rng.uniform(0, 6.28)) * np.sin(a * (k // 2 + 1) + rng.uniform(0, 6.28)), 0, 1) ** 2
s /= s.max()
fall = np.clip(1 - r, 0, 1) ** 2.1
al = fall * (.07 + 1.05 * s * np.clip(r / .16, 0, 1)) + .5 * np.exp(-(r / .2) ** 2)
save(np.clip(al, 0, .9), (118, 188, 255), 'rays.webp')
# Beam: narrow at the lamp, wide at the floor
w, h = 300, 520; y, x = np.mgrid[0:h, 0:w]; t = y / (h - 1); half = (.045 + .43 * t) ; u = np.abs(x / (w - 1) - .5) / half
b = np.exp(-(u ** 2) * 2.6) * (.62 * (1 - t) ** 1.25 + .05) * np.clip((1 - t) * 6, 0, 1) * np.clip(t * 40, 0, 1)
save(b, (170, 212, 255), 'beam.webp')
print([(f, os.path.getsize(os.path.join(out, f))) for f in ('rays.webp', 'beam.webp')])
