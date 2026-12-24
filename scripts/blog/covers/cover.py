"""3D blog covers (Blender, Cycles). Text-free, so one image works for the Korean and the English post.

  blender -b -P scripts/blog/covers/cover.py -- <out_dir> <slug> [<slug> ...]      # reads covers.json next to this file
covers.json: { "<slug>": ["<main motif>", "<side motif>", "<accent>"] }  accent = blue | teal | violet | amber | rose | green
"""
import bpy, json, math, os, random, sys
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
argv = sys.argv[sys.argv.index('--') + 1:]
OUT, SLUGS = argv[0], argv[1:]
SPEC = json.load(open(os.path.join(HERE, 'covers.json')))
W, H, SAMPLES = 1376, 768, int(os.environ.get('SAMPLES', '80'))
ACC = {'blue': (0.02, 0.22, 1), 'teal': (0.0, 0.62, 0.62), 'violet': (0.30, 0.10, 1), 'amber': (1, 0.36, 0.04), 'rose': (1, 0.10, 0.22), 'green': (0.03, 0.62, 0.20)}
BLUE = (0.0, 0.17, 0.95)

def mat(name, col, rough=.35, metal=0., emit=0., trans=0., coat=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Transmission Weight'].default_value = trans; b.inputs['Coat Weight'].default_value = coat; b.inputs['IOR'].default_value = 1.45
    if emit: b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit
    return m

M = {}
def materials(acc):
    M.clear()
    M.update(ink=mat('ink', (.018, .02, .028), .28, .6, coat=.4), slate=mat('slate', (.07, .08, .11), .35, .5), white=mat('white', (.86, .88, .92), .28, coat=.6),
             steel=mat('steel', (.62, .66, .74), .18, 1), glass=mat('glass', (.75, .87, 1), .12, trans=1), blue=mat('blue', BLUE, .3, coat=.5),
             glow=mat('glow', (.04, .30, 1), .4, emit=2.6), acc=mat('acc', acc, .32, coat=.5), accglow=mat('accglow', acc, .4, emit=2.4), soft=mat('soft', (.30, .36, .48), .5))

class G:
    """A group: every primitive made through it is parented to one empty, so a motif moves as one object."""
    def __init__(s): s.root = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(s.root)
    def _add(s, o, m, bevel=0, smooth=True):
        o.data.materials.clear(); o.data.materials.append(M[m])
        if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 5; b.limit_method = 'ANGLE'
        if smooth:
            for p in o.data.polygons: p.use_smooth = True
        o.parent = s.root; return o
    def box(s, size, loc=(0, 0, 0), m='ink', r=.04, rot=(0, 0, 0)):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.scale = size
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); return s._add(o, m, min(r, min(size) * .48))
    def panel(s, w, h, d, r, loc=(0, 0, 0), m='ink', rot=(0, 0, 0)):
        """Rounded slab facing -Y."""
        pts = []
        for cx, cz, a0 in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)):
            pts += [(cx + r*math.cos(math.radians(a0+a)), cz + r*math.sin(math.radians(a0+a))) for a in range(0, 91, 9)]
        n = len(pts); v = [(x, -d/2, z) for x, z in pts] + [(x, d/2, z) for x, z in pts]
        f = [list(range(n)), list(range(2*n-1, n-1, -1))] + [[i, i+n, (i+1) % n + n, (i+1) % n] for i in range(n)]
        me = bpy.data.meshes.new('p'); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new('p', me); bpy.context.collection.objects.link(o)
        o.location = loc; o.rotation_euler = rot; return s._add(o, m, min(.022, d*.3), smooth=False)
    def cyl(s, r, d, loc=(0, 0, 0), m='steel', rot=(0, 0, 0), bevel=.02, r2=None):
        bpy.ops.mesh.primitive_cone_add(vertices=72, radius1=r, radius2=r if r2 is None else r2, depth=d, location=loc, rotation=rot); return s._add(bpy.context.object, m, bevel, smooth=False) if bevel else s._add(bpy.context.object, m, 0, False)
    def ball(s, r, loc=(0, 0, 0), m='white', sc=(1, 1, 1)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=56, ring_count=32, radius=r, location=loc); o = bpy.context.object; o.scale = sc; return s._add(o, m)
    def torus(s, R, r, loc=(0, 0, 0), m='steel', rot=(0, 0, 0)):
        bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=96, minor_segments=24, location=loc, rotation=rot); return s._add(bpy.context.object, m)
    def curve(s, pts, r, m='glow', closed=False):
        c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; c.resolution_u = 16; sp = c.splines.new('NURBS'); sp.points.add(len(pts)-1)
        for p, q in zip(sp.points, pts): p.co = (*q, 1)
        sp.use_endpoint_u = True; sp.order_u = 3; sp.use_cyclic_u = closed; o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); o.data.materials.append(M[m]); o.parent = s.root; return o
    def meta(s, balls, m='white', res=.05):
        mb = bpy.data.metaballs.new('mb'); mb.resolution = res; mb.render_resolution = res; o = bpy.data.objects.new('mb', mb); bpy.context.collection.objects.link(o)
        for (x, y, z), r in balls: e = mb.elements.new(); e.co = (x, y, z); e.radius = r
        bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
        n = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(n); sm = n.modifiers.new('s', 'SMOOTH'); sm.iterations = 8; return s._add(n, m)
    def extrude(s, pts, d, m, loc=(0, 0, 0), bevel=.05):
        n = len(pts); v = [(x, -d/2, z) for x, z in pts] + [(x, d/2, z) for x, z in pts]
        me = bpy.data.meshes.new('e'); me.from_pydata(v, [], [list(range(n)), list(range(2*n-1, n-1, -1))] + [[i, i+n, (i+1) % n + n, (i+1) % n] for i in range(n)]); me.update()
        o = bpy.data.objects.new('e', me); bpy.context.collection.objects.link(o); o.location = loc; return s._add(o, m, bevel, smooth=False)

R90 = math.pi/2
# ── Motifs: each fits roughly a 2.4-unit box centred on the origin ─────────────
def tooth(g):
    b = [((x, y, .42), .62) for x in (-.36, .36) for y in (-.24, .24)] + [((0, 0, .25), .72)]
    for sx in (-1, 1): b += [((sx*(.36+.03*i), 0, -.1-.2*i), .44-.05*i) for i in range(6)]
    g.meta(b, 'white'); g.torus(1.35, .018, (0, 0, .1), 'glow', (1.25, .25, 0))
def implant(g):
    g.cyl(.3, 1.5, (0, 0, -.35), 'steel', r2=.3); [g.torus(.31, .05, (0, 0, -1+.17*i), 'steel', (.12, 0, 0)) for i in range(8)]
    g.meta([((x, y, .95), .5) for x in (-.24, .24) for y in (-.18, .18)], 'white'); g.torus(.95, .016, (0, 0, .5), 'glow', (.2, .1, 0))
def search(g):
    g.torus(.82, .1, (0, 0, .25), 'steel', (R90, 0, 0)); g.cyl(.8, .05, (0, 0, .25), 'glass', (R90, 0, 0), .02); g.cyl(.12, 1.1, (.93, 0, -.72), 'ink', (0, -math.pi/4, 0), .05); g.torus(.125, .03, (.63, 0, -.42), 'accglow', (0, -math.pi/4, 0))
    for i, w in enumerate((.8, 1.0, .6)): g.panel(w, .1, .06, .05, (-.05, .35, .52-.25*i), 'glow' if i == 0 else 'soft')
def phone(g):
    g.panel(1.25, 2.5, .16, .2, m='steel'); g.panel(1.17, 2.42, .17, .17, (0, -.01, 0), 'ink'); g.panel(.95, .5, .05, .09, (0, -.12, .72), 'glow')
    for i in range(3): g.panel(.95, .28, .05, .08, (0, -.12, .15-.38*i), 'slate'); g.ball(.07, (-.33, -.16, .15-.38*i), 'accglow'); g.panel(.45, .06, .03, .03, (.08, -.16, .15-.38*i), 'white')
    g.panel(.95, .22, .05, .1, (0, -.12, -.98), 'acc')
def browser(g):
    g.panel(2.9, 1.9, .12, .13, m='slate'); g.panel(2.8, 1.8, .13, .1, (0, -.01, 0), 'ink')
    for i, m in enumerate(('accglow', 'soft', 'soft')): g.ball(.05, (-1.25+.16*i, -.1, .76), m)
    g.panel(1.5, .1, .04, .05, (.2, -.09, .76), 'slate'); g.panel(1.2, .95, .07, .07, (-.65, -.11, .05), 'blue'); g.ball(.3, (-.65, -.2, .05), 'glass')
    for i, w in enumerate((1.05, .85, .95)): g.panel(w, .1, .05, .05, (.1+w/2, -.1, .42-.23*i), 'white' if i == 0 else 'soft')
    g.panel(.55, .2, .07, .09, (.38, -.12, -.3), 'accglow')
    for i in range(3): g.panel(.82, .2, .05, .05, (-.9+.9*i, -.1, -.68), 'slate')
def bars(g):
    hs = (.5, .85, 1.15, 1.6, 2.1)
    for i, h in enumerate(hs): g.box((.34, .34, h), (-1+.5*i, 0, -1.05+h/2), 'glow' if i == 4 else ('blue' if i == 3 else 'slate'), .05)
    g.curve([(-1.05+.52*i, -.35, -.35+z) for i, z in enumerate((0, .42, .6, 1.2, 1.72))], .035, 'accglow'); g.ball(.1, (1.03, -.35, 1.37), 'accglow'); g.box((2.9, .9, .08), (0, 0, -1.1), 'ink', .03)
def gauge(g):
    for i in range(23):
        a = math.radians(210-10.9*i); g.box((.07, .12, .3), (1.15*math.cos(a), 0, 1.15*math.sin(a)-.15), 'glow' if i < 17 else 'slate', .02, (0, R90-a, 0))
    a = math.radians(38); g.cyl(.05, 1.0, (.42*math.cos(a), -.1, .42*math.sin(a)-.15), 'white', (0, R90-a, 0), .02, .015); g.ball(.16, (0, -.1, -.15), 'steel')
def pin(g):
    pts = []; 
    for i in range(41): t = math.radians(-35+250*i/40); pts.append((.78*math.cos(t), .78*math.sin(t)+.45))
    pts.append((0, -1.15)); 
    v = [(r*1., z) for r, z in ((.0, -1.15), (.12, -.95), (.4, -.4), (.66, .02), (.78, .42), (.7, .8), (.5, 1.05), (.25, 1.19), (0, 1.23))]
    n = 64; vs = [(r*math.cos(2*math.pi*j/n), r*math.sin(2*math.pi*j/n), z) for r, z in v for j in range(n)]; f = [[i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j] for i in range(len(v)-1) for j in range(n)]
    me = bpy.data.meshes.new('pin'); me.from_pydata(vs, [], f); me.update(); o = bpy.data.objects.new('pin', me); bpy.context.collection.objects.link(o); g._add(o, 'blue'); o.modifiers.new('ss', 'SUBSURF').render_levels = 2
    g.ball(.33, (0, -.62, .45), 'white', (1, .45, 1)); [g.torus(R, .02, (0, 0, -1.2), 'glow' if R < .6 else 'soft') for R in (.45, .85, 1.25)]
def chat(g):
    def bub(w, h, x, y, z, m, s): g.panel(w, h, .34, .3, (x, y, z), m); g.extrude([(-.16, .1), (.18, .1), (-.2*s, -.32)], .3, m, (x-s*w*.28, y, z-h/2), .03)
    bub(1.9, 1.15, -.35, 0, .45, 'acc', 1); bub(1.6, .95, .55, -.45, -.55, 'white', -1)
    [g.ball(.1, (-.75+.38*i, -.22, .45), 'white') for i in range(3)]; [g.panel(w, .09, .04, .04, (.55, -.64, -.4-.22*i), 'blue' if i == 0 else 'soft') for i, w in enumerate((1.05, .75))]
def shield(g):
    p = [(0, 1.2), (.5, 1.0), (1.0, .92), (1.0, .1), (.85, -.4), (.5, -.85), (0, -1.2)]; full = p + [(-x, z) for x, z in reversed(p[1:-1])]
    g.extrude(full, .3, 'steel', bevel=.09); g.extrude([(x*.86, z*.86) for x, z in full], .34, 'blue', (0, -.02, 0), .06); g.curve([(-.4, -.28, .02), (-.39, -.28, .01), (-.1, -.28, -.32), (-.09, -.28, -.32), (.45, -.28, .4), (.46, -.28, .41)], .075, 'white')
def server(g):
    for i in range(4):
        z = -.9+.6*i; g.box((2.0, 1.2, .48), (0, 0, z), 'ink', .06); g.box((1.86, .03, .34), (0, -.6, z), 'slate', .01)
        [g.ball(.035, (-.78+.13*j, -.63, z+.06), 'glow' if (i+j) % 3 else 'accglow') for j in range(5)]; [g.box((.05, .03, .2), (.2+.11*j, -.625, z), 'soft', .01) for j in range(6)]
def cloud(g):
    g.meta([((-.75, 0, -.1), .62), ((-.2, 0, .35), .8), ((.45, 0, .2), .72), ((.95, 0, -.12), .55), ((.1, 0, -.15), .7), ((-.4, 0, -.2), .6)], 'white')
    for i, x in enumerate((-.6, 0, .6)): g.curve([(x, 0, -.6), (x, 0, -.8), (x*1.4, 0, -1.0), (x*1.5, 0, -1.25)], .025, 'glow'); g.ball(.1, (x*1.5, 0, -1.28), 'accglow')
def boxes(g):
    def crate(x, y, z, s, m, r=0): g.box((s, s, s), (x, y, z), m, .04, (0, 0, r)); g.box((s*.16, s*1.01, s*1.01), (x, y, z), 'glow' if m == 'ink' else 'white', .005, (0, 0, r))
    crate(-.65, 0, -.65, 1.05, 'ink', .1); crate(.6, .1, -.7, .95, 'acc', -.15); crate(-.05, .05, .32, .85, 'blue', .3)
def container(g):
    for z, m, x in ((-.75, 'blue', 0), (.12, 'acc', .25), (.99, 'slate', -.15)):
        g.box((2.7, 1.0, .82), (x, 0, z), m, .03); [g.box((.06, .04, .66), (x-1.2+.2*i, -.51, z), m, .01) for i in range(13)]
def bag(g):
    g.box((1.6, .8, 1.7), (0, 0, -.3), 'blue', .1); g.curve([(-.4, -.42, .45), (-.4, -.42, .95), (-.2, -.42, 1.25), (.2, -.42, 1.25), (.4, -.42, .95), (.4, -.42, .45)], .045, 'white'); g.ball(.2, (0, -.42, -.2), 'accglow', (1, .3, 1))
def calendar(g):
    g.panel(2.2, 2.0, .2, .16, (0, 0, -.1), 'white'); g.panel(2.2, .5, .24, .14, (0, -.01, .68), 'blue'); [g.cyl(.06, .45, (x, -.05, 1.0), 'steel', bevel=.02) for x in (-.6, .6)]
    for r in range(3):
        for c in range(5): hot = (r, c) == (1, 3); g.panel(.3, .26, .07 if not hot else .16, .06, (-.8+.4*c, -.13, .16-.38*r), 'accglow' if hot else ('soft' if (r*5+c) % 4 else 'blue'))
def document(g):
    g.panel(1.65, 2.2, .06, .08, (.25, .28, .12), 'soft', (0, .12, 0)); g.panel(1.7, 2.25, .08, .1, (0, 0, 0), 'white')
    for i in range(5): g.panel(.17, .17, .05, .045, (-.58, -.07, .72-.33*i), 'blue' if i < 4 else 'soft'); g.panel((.95, .8, 1.0, .7, .85)[i], .07, .03, .03, (-.36+(.95, .8, 1.0, .7, .85)[i]/2, -.06, .72-.33*i), 'slate')
    g.cyl(.075, 1.5, (.85, -.4, -.35), 'accglow', (.35, .55, 0), .02); g.cyl(.075, .2, (.41, -.68, -1.05), 'steel', (.35+math.pi, .55, 0), 0, .008)
def globe(g):
    g.ball(1.02, m='ink'); 
    for a in range(0, 180, 30): g.torus(1.035, .008, m='blue', rot=(R90, 0, math.radians(a)))
    for z in (-.7, -.36, 0, .36, .7): g.torus(math.sqrt(1.035**2-z*z), .008, (0, 0, z), 'blue')
    def P(la, lo, r=1.05): la, lo = math.radians(la), math.radians(lo); return Vector((r*math.cos(la)*math.cos(lo), r*math.cos(la)*math.sin(lo), r*math.sin(la)))
    for (a, b) in (((37, -140), (40, -35)), ((37, -140), (-12, -60)), ((10, -100), (40, -35))):
        A, B = P(*a), P(*b); g.curve([tuple((A.lerp(B, t)).normalized()*(1.05+.45*math.sin(math.pi*t))) for t in [i/10 for i in range(11)]], .018, 'accglow'); g.ball(.06, tuple(A), 'glow'); g.ball(.06, tuple(B), 'accglow')
def envelope(g):
    g.panel(2.5, 1.65, .22, .12, m='white'); g.curve([(-1.2, -.14, .74), (-1.19, -.14, .73), (0, -.14, -.12), (0, -.14, -.12), (1.19, -.14, .73), (1.2, -.14, .74)], .03, 'blue'); g.ball(.27, (1.2, -.1, .78), 'accglow')
def bowl(g):
    v = [(.35, -.75), (.75, -.62), (1.08, -.2), (1.2, .2), (1.14, .2), (1.0, -.16), (.68, -.5), (0, -.6)]; n = 72
    vs = [(r*math.cos(2*math.pi*j/n), r*math.sin(2*math.pi*j/n), z) for r, z in v for j in range(n)]; f = [[i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j] for i in range(len(v)-1) for j in range(n)]
    me = bpy.data.meshes.new('b'); me.from_pydata(vs, [], f); me.update(); o = bpy.data.objects.new('b', me); bpy.context.collection.objects.link(o); g._add(o, 'blue'); g.cyl(1.08, .05, (0, 0, .02), 'acc', bevel=0)
    random.seed(3); [g.ball(random.uniform(.12, .24), (random.uniform(-.6, .6), random.uniform(-.6, .6), .1), random.choice(('white', 'accglow', 'white')), (1, 1, .7)) for _ in range(12)]
    g.cyl(.04, 2.6, (.45, .1, .62), 'white', (0, 1.0, .2), .01); g.cyl(.04, 2.6, (.45, .28, .66), 'white', (0, 1.0, .1), .01)
def social(g):
    g.panel(1.9, 1.9, .3, .45, m='acc'); g.torus(.48, .085, (0, -.18, 0), 'white', (R90, 0, 0)); g.ball(.09, (.6, -.18, .6), 'white')
    for x, z, s in ((1.35, .95, .3), (-1.3, -.8, .22)): g.meta([((x-.35*s, -.2, z+.2*s), s*.9), ((x+.35*s, -.2, z+.2*s), s*.9), ((x, -.2, z-.25*s), s*.8)], 'accglow', .03)
def spark(g):
    g.ball(.5, m='glow')
    for i in range(3): g.torus(.95+.2*i, .016, m='steel' if i % 2 else 'glow', rot=(1.1+.5*i, .5*i, 0))
    random.seed(8)
    for i in range(16):
        d = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized()*random.uniform(.95, 1.4); g.ball(random.uniform(.05, .13), tuple(d), random.choice(('white', 'accglow', 'glass', 'blue'))); g.curve([tuple(d*.45), tuple(d*.7), tuple(d)], .007, 'soft')
def gear(g):
    def one(R, n, x, z, m, y=0):
        pts = []
        for i in range(n):
            for da, r in ((-.28, R), (-.17, R*1.2), (.17, R*1.2), (.28, R)): a = 2*math.pi*(i+da)/n; pts.append((r*math.cos(a), r*math.sin(a)))
        g.extrude(pts, .35, m, (x, y, z), .035); g.cyl(R*.42, .4, (x, y-.01, z), 'ink', (R90, 0, 0), .02); g.torus(R*.42, .03, (x, y-.2, z), 'glow', (R90, 0, 0))
    one(.8, 12, -.4, .2, 'steel'); one(.5, 9, .85, -.55, 'acc')
def dumbbell(g):
    g.cyl(.09, 2.2, (0, 0, 0), 'steel', (0, R90, 0), .01); [g.cyl(r, .24, (sx*x, 0, 0), m, (0, R90, 0), .06) for sx in (-1, 1) for r, x, m in ((.75, .72, 'ink'), (.6, .97, 'blue'))]
def shirt(g):
    p = [(-.35, 1.0), (-.75, .88), (-1.25, .3), (-.92, .02), (-.68, .25), (-.68, -1.1), (.68, -1.1), (.68, .25), (.92, .02), (1.25, .3), (.75, .88), (.35, 1.0), (.2, .82), (-.2, .82)]
    g.extrude(p, .28, 'acc', bevel=.08); g.panel(.36, .22, .05, .05, (.3, -.17, .4), 'white')
def car(g):
    g.box((2.7, 1.1, .5), (0, 0, -.35), 'blue', .18); g.box((1.5, .98, .55), (-.1, 0, .1), 'glass', .2); [g.cyl(.3, .22, (x, y, -.62), 'ink', (R90, 0, 0), .05) for x in (-.85, .85) for y in (-.5, .5)]; g.box((.05, .8, .12), (1.36, 0, -.3), 'accglow', .02)
def house(g):
    g.box((1.7, 1.3, 1.1), (0, 0, -.5), 'white', .04); g.extrude([(-1.1, 0), (1.1, 0), (0, .95)], 1.55, 'blue', (0, 0, .06), .05); g.box((.4, .06, .7), (0, -.66, -.7), 'accglow', .03); [g.box((.32, .06, .32), (x, -.66, -.4), 'glow', .03) for x in (-.55, .55)]
MOTIF = {k: v for k, v in list(globals().items()) if callable(v) and k in 'tooth implant search phone browser bars gauge pin chat shield server cloud boxes container bag calendar document globe envelope bowl social spark gear dumbbell shirt car house'.split()}

def area(loc, tgt, size, power, col):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = power; l.size = size; l.color = col; o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

def build(slug):
    main, side, accent = SPEC[slug]; rnd = random.Random(slug); acc = ACC[accent]
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; materials(acc)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.004, .006, .012, 1)
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -1.62)); bpy.context.object.data.materials.append(mat('floor', (.008, .010, .016), .2, .2))
    flip = rnd.choice((-1, 1)); a = G(); MOTIF[main](a); a.root.scale = (1.12,)*3; a.root.location = (-.62*flip, 0, .05); a.root.rotation_euler = (rnd.uniform(-.06, .04), rnd.uniform(-.05, .05), flip*rnd.uniform(.28, .5))
    b = G(); MOTIF[side](b); s = rnd.uniform(.44, .5); b.root.scale = (s,)*3; b.root.location = (1.85*flip, rnd.uniform(-.7, .2), rnd.uniform(-.55, .35)); b.root.rotation_euler = (rnd.uniform(-.1, .1), rnd.uniform(-.1, .1), -flip*rnd.uniform(.3, .6))
    dots = G()
    for _ in range(9): dots.ball(rnd.uniform(.02, .06), (rnd.uniform(-4, 4), rnd.uniform(.5, 3), rnd.uniform(-1, 2.2)), rnd.choice(('glow', 'accglow', 'steel')))
    area((-4.5*flip, -2.5, 3.6), (0, 0, 0), 2.6, 620, (.75, .86, 1)); area((4.5*flip, 1.8, 1.8), (0, 0, 0), 2.2, 760, (.12, .38, 1)); area((-3.5*flip, 3.6, 2.4), (0, 0, .3), 2, 620, acc); area((0, -5, 5), (0, 0, 0), 5, 160, (1, 1, 1))
    cam = bpy.data.cameras.new('c'); cam.lens = 50; co = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(co); co.location = (rnd.uniform(-.5, .5), -8.6, rnd.uniform(.7, 1.25)); co.rotation_euler = (Vector((0.18*flip, 0, -.05))-co.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    cam.dof.use_dof = True; cam.dof.focus_distance = 8.5; cam.dof.aperture_fstop = 1.6
    sc.render.engine = 'CYCLES'; p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices(); [setattr(d, 'use', d.type == 'METAL') for d in p.devices]
    sc.cycles.device = 'GPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 6; sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, 100
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .35
    sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 88; sc.render.filepath = os.path.join(OUT, slug+'.jpg'); bpy.ops.render.render(write_still=True)

for s in SLUGS: build(s); print('COVER', s, flush=True)
