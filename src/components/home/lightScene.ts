/**
 * The home page's light story: one cloud of particles that flies in through the stars and becomes a tooth, the globe and
 * finally the light bulb from our logo, which switches on. Plain WebGL, loaded on demand, no library. The shapes come from
 * scripts/lumos/points.py. Everything that moves is computed in the shaders; per frame the CPU only sets uniforms.
 */
const FILES = { big: { n: 14000, url: '/hero/points-14000-237880b7.txt' }, small: { n: 6500, url: '/hero/points-6500-17bdfd90.txt' } }

const FOV = 2.6
const CAM = 4.2

// Particle cloud. s: 0 = scattered among the stars, 1 tooth, 2 globe, 3 bulb. Each particle leaves and arrives at its own time.
const POINT_VS = `
attribute vec3 A,B,C,na,nc;attribute float land;attribute vec4 r;
uniform float s,T,D,asp,lit,hot,sz,K;uniform mat3 RA,RB,RC;uniform vec2 off,m;uniform vec4 shock;
varying vec4 c;
float leg(float i){return smoothstep(0.,1.,clamp((s-i)*1.55-r.w*.55,0.,1.));}
void main(){
  float a=leg(0.),b=leg(1.),d=leg(2.);
  vec3 q0=vec3((r.xy-.5)*vec2(11.,8.),-13.+mod(r.z*15.+T*.5,15.));
  vec3 q1=RA*(A*1.25),q2=RB*(B*1.25),q3=RC*(C*1.25);
  vec3 q=mix(mix(mix(q0,q1,a),q2,b),q3,d);
  float go=4.*(b*(1.-b)+d*(1.-d));
  vec3 w=normalize(r.xyz-.5+.001);
  float an=go*(1.4+2.2*r.x);float ca=cos(an),sa=sin(an);
  q.xz=mat2(ca,-sa,sa,ca)*q.xz;
  q+=w*go*(.3+.8*r.x)+vec3(0.,0.,go*step(.62,r.y)*r.y*2.9);
  q+=w*.006*sin(T*1.7+r.w*40.);
  float z=CAM-q.z;
  if(z<.2){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;c=vec4(0.);return;}
  vec2 p=vec2(q.x*FOV/asp,q.y*FOV)*K/z+off;
  vec2 e=(p-m)*vec2(asp,1.);float f=exp(-dot(e,e)*16.)*hot;
  p+=normalize(e+.0001)/vec2(asp,1.)*f*.13;
  vec2 k=(p-shock.xy)*vec2(asp,1.);float l=length(k),g=exp(-pow((l-shock.z)*5.,2.))*shock.w;
  p+=k/(l+.02)/vec2(asp,1.)*g*.34;
  gl_Position=vec4(p,0.,1.);
  vec3 n1=RA*na,n3=RC*nc;vec3 v=normalize(vec3(-q.xy,z));
  float in1=1.-step(.2,dot(na,na)),in3=1.-step(.2,dot(nc,nc));
  float f1=1.-abs(dot(n1,v)),f3=1.-abs(dot(n3,v));
  float i1=mix(.1+1.25*f1*f1,.62,in1);
  float front=smoothstep(-.25,.45,q2.z);
  float i2=mix(.09+.05*front,.1+.95*front,land);
  float i3=mix((.09+1.1*f3*f3)*(1.+.7*lit),mix(.5,2.4,lit),in3);
  float i=mix(mix(mix(.42,i1,a),i2,b),i3,d);
  vec3 blue=vec3(.16,.55,1.),ice=vec3(.78,.9,1.),warm=vec3(1.,.72,.36);
  vec3 h=mix(blue,ice,clamp(i*.85,0.,1.));
  vec3 h3=mix(h,mix(warm,vec3(1.,.95,.84),max(in3,f3*f3*.5)),lit);
  h=mix(h,h3,d);
  float depth=mix(1.,clamp(1.25-(z-CAM)*.32,.35,1.6),step(.5,s));
  i=i*depth+go*.35+(f+g)*.8;
  c=vec4(h*i,i);
  gl_PointSize=min(26.*D,sz*D*(.75+.6*r.w)*CAM/z*(1.+f*.8+g*1.2+in3*d*(.1*lit-.22)));
}`.replace(/CAM/g, CAM.toFixed(1)).replace(/FOV/g, FOV.toFixed(1))
const POINT_FS = `precision mediump float;varying vec4 c;void main(){float l=length(gl_PointCoord-.5);float k=smoothstep(.5,.12,l);gl_FragColor=vec4(c.rgb,min(1.,c.a)*.6)*k;}`

// Star streaks flying past the camera; longer and brighter the faster the page moves.
const WARP_VS = `
attribute vec4 a;attribute vec2 e;uniform float go,len,pow_,asp,D;uniform vec2 off;varying float v;varying float k;
void main(){
  float z=-16.+mod(a.z+go,20.);float zz=z-len*(.5+a.w)*e.x;
  float w=CAM-z,ww=CAM-zz;w=max(w,.12);ww=max(ww,.12);
  vec2 dir=normalize(a.xy);vec2 p=a.xy*FOV/ww;p+=vec2(-dir.y,dir.x)*e.y*(.0035+.009/ww);
  gl_Position=vec4(p.x/asp+off.x*.35,p.y+off.y*.35,0.,1.);
  v=pow_*smoothstep(-16.,-7.,z)*(1.-e.x*.96)*smoothstep(.1,.9,CAM-z)*(.35+.65*a.w);k=e.y;
}`.replace(/CAM/g, CAM.toFixed(1)).replace(/FOV/g, FOV.toFixed(1))
const WARP_FS = `precision mediump float;varying float v,k;void main(){float x=v*(1.-k*k);gl_FragColor=vec4(vec3(.62,.82,1.)*x,x*.5);}`

// Light routes between the cities our clients are in.
const ARC_VS = `
attribute vec4 a;attribute float u;uniform mat3 RB;uniform float T,asp,D,show,K;uniform vec2 off;varying float v;
void main(){vec3 q=RB*a.xyz;float z=CAM-q.z;gl_Position=vec4(vec2(q.x*FOV/asp,q.y*FOV)*K/z+off,0.,1.);
  float h=fract(u-T*.3-a.w);float hide=smoothstep(-.35,.1,q.z);
  float grow=smoothstep(u-.02,u+.06,show*1.3);v=(.16+1.5*pow(h,9.))*hide*grow*step(.02,show);
  gl_PointSize=D*(1.5+4.6*pow(h,9.))*CAM/z;}`.replace(/CAM/g, CAM.toFixed(1)).replace(/FOV/g, FOV.toFixed(1))
const ARC_FS = `precision mediump float;varying float v;void main(){float k=smoothstep(.5,.05,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(1.,.86,.62)*v,v*.6)*k;}`

// Glow behind the shape, and the lamp's beams once it is on.
const GLOW_VS = `attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(a,0.,1.);}`
const GLOW_FS = `precision highp float;varying vec2 p;uniform vec2 c;uniform float asp,T,lit,base,flash;
void main(){
  vec2 d=(p-c)*vec2(asp,1.);float r=length(d),a=atan(d.y,d.x);
  float y=pow(.5+.5*sin(a*7.+T*.23),3.)*.55+pow(.5+.5*sin(a*13.-T*.19+1.7),4.)*.4+pow(.5+.5*sin(a*23.+T*.15),6.)*.35;
  float g=.11/(r*r*3.+.11);
  vec3 o=vec3(.05,.24,.55)*base*exp(-r*r*2.2);
  o+=vec3(1.,.66,.3)*lit*(g*.62+y*exp(-r*1.25)*smoothstep(.12,.5,r)*.42);
  o+=vec3(1.,.9,.74)*flash*exp(-r*1.1);
  o+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  o=max(o,0.);gl_FragColor=vec4(o,min(1.,max(o.r,max(o.g,o.b))*.75));
}`

const rad = Math.PI / 180
const sphere = (lat: number, lon: number, k = 1): [number, number, number] => [
  k * Math.cos(lat * rad) * Math.sin(lon * rad), k * Math.sin(lat * rad), k * Math.cos(lat * rad) * Math.cos(lon * rad),
]
/** Same order as the city labels in LightStory. */
export const CITIES = [sphere(37.55, 127), sphere(40.8, -74), sphere(33.95, -84.2), sphere(21.3, -157.85)]
const ROUTES = [[0, 1], [0, 2], [0, 3], [3, 1]]

/** Column-major Rx(pitch) · Ry(yaw). */
const turn = (yaw: number, pitch: number) => {
  const c = Math.cos(yaw), s = Math.sin(yaw), k = Math.cos(pitch), h = Math.sin(pitch)
  return [c, h * s, -k * s, 0, k, h, s, -h * c, k * c]
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const span = (p: number, a: number, b: number) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t) }

/** Scroll progress → which shape, and when the lamp comes on. */
const MORPHS = [[0.05, 0.19], [0.37, 0.48], [0.65, 0.76]]
const LAMP_AT = 0.81
/** Height kept free for the text at the bottom of a phone screen (see .ls-text). */
const TEXT_PHONE = 270
const CHAPTERS = [0.1, 0.425, 0.705]

export type LightView = {
  /** 0 = title, 1..3 = chapters. */
  chapter: (i: number) => void
  lamp: (on: boolean) => void
  /** Every frame: overall progress and progress inside the current chapter. */
  frame: (p: number, local: number, chapter: number) => void
}

export async function mountLight(story: HTMLElement, stage: HTMLElement, canvas: HTMLCanvasElement, cities: (HTMLElement | null)[], view: LightView) {
  const small = matchMedia('(max-width: 820px)').matches
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches
  const file = small ? FILES.small : FILES.big
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, depth: false })
  if (!gl) return null
  const res = await fetch(file.url)
  if (!res.ok) return null
  const data = await res.arrayBuffer()
  const N = file.n
  if (data.byteLength !== N * 25) return null

  const program = (vs: string, fs: string) => {
    const pr = gl.createProgram()!
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(pr, sh)
    }
    gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      if (process.env.NODE_ENV !== 'production') console.error(gl.getAttachedShaders(pr)?.map((x) => gl.getShaderInfoLog(x)).join('\n'))
      throw new Error('light scene: shader')
    }
    const seen = new Map<string, WebGLUniformLocation | null>()
    const u = (n: string) => { if (!seen.has(n)) seen.set(n, gl.getUniformLocation(pr, n)); return seen.get(n)! }
    return { pr, u, a: (n: string) => gl.getAttribLocation(pr, n) }
  }
  const buffer = (d: BufferSource) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b }
  let P: ReturnType<typeof program>, W: typeof P, R: typeof P, G: typeof P
  try { P = program(POINT_VS, POINT_FS); W = program(WARP_VS, WARP_FS); R = program(ARC_VS, ARC_FS); G = program(GLOW_VS, GLOW_FS) } catch { return null }

  const cloud = buffer(data)
  const seed = new Uint8Array(N * 4)
  for (let i = 0; i < seed.length; i++) seed[i] = Math.random() * 256
  const seeds = buffer(seed)
  const STREAKS = small ? 260 : 620
  const wv = new Float32Array(STREAKS * 6 * 6)
  for (let i = 0; i < STREAKS; i++) {
    const an = Math.random() * 6.2832, d = 0.35 + Math.sqrt(Math.random()) * 5.4, z = Math.random() * 20, k = Math.random()
    ;[[0, -1], [0, 1], [1, -1], [1, -1], [0, 1], [1, 1]].forEach((e, j) => wv.set([Math.cos(an) * d, Math.sin(an) * d, z, k, ...e], (i * 6 + j) * 6))
  }
  const warp = buffer(wv)
  const SEG = 120
  const av = new Float32Array(ROUTES.length * SEG * 5)
  ROUTES.forEach(([a, b], i) => {
    const A = CITIES[a], B = CITIES[b], om = Math.acos(clamp(A[0] * B[0] + A[1] * B[1] + A[2] * B[2], -1, 1))
    for (let j = 0; j < SEG; j++) {
      const t = j / (SEG - 1), x = Math.sin((1 - t) * om) / Math.sin(om), y = Math.sin(t * om) / Math.sin(om), h = 1.004 + Math.sin(Math.PI * t) * 0.13 * om
      av.set([(A[0] * x + B[0] * y) * h, (A[1] * x + B[1] * y) * h, (A[2] * x + B[2] * y) * h, i * 0.27, t], (i * SEG + j) * 5)
    }
  })
  const arcs = buffer(av)
  const quad = buffer(new Float32Array([-1, -1, 3, -1, -1, 3]))
  const attr = (loc: number, size: number, type: number, norm: boolean, stride: number, at: number) => {
    if (loc < 0) return
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, type, norm, stride, at)
  }
  const drop = () => { for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i) }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE)

  // ── Size ──
  let w = 0, h = 0, D = 1, top = 0, pin = 1, wide = true, K = 1, lift = 0, labels: number[] = [], quality = 1, count = N, lastW = 0
  const size = () => {
    w = stage.clientWidth; h = stage.clientHeight; wide = w > 820; lastW = innerWidth
    D = Math.min(devicePixelRatio || 1, small ? 2 : 1.5, Math.sqrt(3.4e6 / Math.max(1, w * h))) * quality
    canvas.width = Math.round(w * D); canvas.height = Math.round(h * D)
    gl.viewport(0, 0, canvas.width, canvas.height)
    top = story.getBoundingClientRect().top + scrollY; pin = Math.max(1, story.offsetHeight - h)
    labels = cities.map((c) => (c?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0)
    // On a desktop the shape fills the height, right of the text. On a phone it fits between the header and the text.
    const room = h - TEXT_PHONE - 64
    K = wide ? 1.24 : Math.min(w * 0.45, room * 0.49) / (0.34 * h)
    lift = wide ? 0.02 : 1 - (2 * (64 + room / 2)) / h
  }

  // ── State ──
  let raf = 0, last = 0, T = 0, seen = false, dead = false
  let p = -1, s = 0, vel = 0, y0 = scrollY, go = 0, lit = 0, flash = 0, lampOn = false, forced: boolean | null = null, chapter = -1
  let mx = 9, my = 9, hot = 0, hotTo = 0, tx = 0, ty = 0, cx = 0, cy = 0, spin = 0, vs = 0, drag = false
  const shock = { x: 0, y: 0, r: 0, a: 0 }
  let frames = 0, t0 = 0
  const setLamp = (on: boolean) => { if (on === lampOn) return; lampOn = on; if (on) flash = 1; view.lamp(on) }

  const draw = (now: number) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
    last = now; T += dt
    const y = scrollY, to = clamp((y - top) / pin)
    vel += (Math.abs(y - y0) / Math.max(dt, 0.001) / 2600 - vel) * (1 - Math.exp(-dt * 6)); y0 = y
    p = p < 0 ? to : p + (to - p) * (1 - Math.exp(-dt * 13))
    s = span(p, MORPHS[0][0], MORPHS[0][1]) + span(p, MORPHS[1][0], MORPHS[1][1]) + span(p, MORPHS[2][0], MORPHS[2][1])
    const ch = p < CHAPTERS[0] ? 0 : p < CHAPTERS[1] ? 1 : p < CHAPTERS[2] ? 2 : 3
    if (ch !== chapter) { chapter = ch; view.chapter(ch) }
    if (ch !== 3 || p < LAMP_AT - 0.04) forced = null
    setLamp(forced ?? p > LAMP_AT)
    const edges = [0, ...CHAPTERS, 1]
    view.frame(p, clamp((p - edges[ch]) / (edges[ch + 1] - edges[ch])), ch)

    lit += ((lampOn ? 1 : 0) - lit) * (1 - Math.exp(-dt * (lampOn ? 7 : 9)))
    flash *= Math.exp(-dt * 2.4)
    hot += (hotTo - hot) * (1 - Math.exp(-dt * 7))
    const e = 1 - Math.exp(-dt * 5)
    cx += (tx - cx) * e; cy += (ty - cy) * e
    if (!drag) { spin += vs; vs *= Math.exp(-dt * 3.2); spin *= Math.exp(-dt * (Math.abs(vs) < 0.002 ? 0.7 : 0)) }
    shock.r += dt * 1.9; shock.a *= Math.exp(-dt * 2.1)

    // How hard we are flying: full at the start, a surge on every change of shape, more when the page moves fast.
    const change = 4 * MORPHS.reduce((k, [a, b]) => { const t = span(p, a, b); return k + t * (1 - t) }, 0)
    const fly = clamp(1 - span(p, 0.04, 0.2) + change * 0.75 + vel * 0.35, 0, 1.5)
    go += dt * (0.5 + fly * 15)

    const asp = w / h, breathe = Math.sin(T * 0.5) * 0.012
    const ox = wide ? 0.34 * span(p, 0.05, 0.2) : 0, oy = lift * span(p, 0.05, 0.2) + breathe
    const px = cx * 0.32 + spin, py = -cy * 0.2
    const globe = span(p, 0.37, 0.57)
    const RA = turn((p - 0.27) * 6.2 + Math.sin(T * 0.4) * 0.14 + px, 0.24 + py)
    const RB = turn((20 - globe * 225) * rad + px + Math.sin(T * 0.25) * 0.05, (12 + globe * 36) * rad + py)
    const RC = turn(0.35 + (p - 0.8) * 2.4 + Math.sin(T * 0.35) * 0.22 + px, 0.14 + py)

    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    // Glow
    drop(); gl.useProgram(G.pr); gl.bindBuffer(gl.ARRAY_BUFFER, quad); attr(G.a('a'), 2, gl.FLOAT, false, 0, 0)
    gl.uniform2f(G.u('c'), ox, oy + 0.1 * K); gl.uniform1f(G.u('asp'), asp); gl.uniform1f(G.u('T'), T); gl.uniform1f(G.u('lit'), lit * (wide ? 1 : 0.85)); gl.uniform1f(G.u('base'), 0.34 + change * 0.3); gl.uniform1f(G.u('flash'), flash * 0.75)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    // Streaks
    if (fly > 0.02) {
      drop(); gl.useProgram(W.pr); gl.bindBuffer(gl.ARRAY_BUFFER, warp); attr(W.a('a'), 4, gl.FLOAT, false, 24, 0); attr(W.a('e'), 2, gl.FLOAT, false, 24, 16)
      gl.uniform1f(W.u('go'), go); gl.uniform1f(W.u('len'), 0.12 + fly * 2.6); gl.uniform1f(W.u('pow_'), Math.min(1, fly) * 0.95); gl.uniform1f(W.u('asp'), asp); gl.uniform2f(W.u('off'), ox, oy)
      gl.drawArrays(gl.TRIANGLES, 0, STREAKS * 6)
    }
    // Cloud
    drop(); gl.useProgram(P.pr); gl.bindBuffer(gl.ARRAY_BUFFER, cloud)
    attr(P.a('A'), 3, gl.SHORT, true, 0, 0); attr(P.a('B'), 3, gl.SHORT, true, 0, N * 6); attr(P.a('C'), 3, gl.SHORT, true, 0, N * 12)
    attr(P.a('na'), 3, gl.BYTE, true, 0, N * 18); attr(P.a('nc'), 3, gl.BYTE, true, 0, N * 21); attr(P.a('land'), 1, gl.UNSIGNED_BYTE, false, 0, N * 24)
    gl.bindBuffer(gl.ARRAY_BUFFER, seeds); attr(P.a('r'), 4, gl.UNSIGNED_BYTE, true, 0, 0)
    gl.uniform1f(P.u('s'), s); gl.uniform1f(P.u('T'), T); gl.uniform1f(P.u('D'), D); gl.uniform1f(P.u('asp'), asp); gl.uniform1f(P.u('lit'), lit); gl.uniform1f(P.u('hot'), hot)
    gl.uniform1f(P.u('sz'), wide ? clamp(h / 330, 2.1, 3.4) : 2)
    gl.uniform1f(P.u('K'), K)
    gl.uniformMatrix3fv(P.u('RA'), false, RA); gl.uniformMatrix3fv(P.u('RB'), false, RB); gl.uniformMatrix3fv(P.u('RC'), false, RC)
    gl.uniform2f(P.u('off'), ox, oy); gl.uniform2f(P.u('m'), mx, my); gl.uniform4f(P.u('shock'), shock.x, shock.y, shock.r, shock.a)
    gl.drawArrays(gl.POINTS, 0, count)
    // Routes and city labels
    const show = span(p, 0.48, 0.56) * (1 - span(p, 0.64, 0.68))
    if (show > 0.001) {
      drop(); gl.useProgram(R.pr); gl.bindBuffer(gl.ARRAY_BUFFER, arcs); attr(R.a('a'), 4, gl.FLOAT, false, 20, 0); attr(R.a('u'), 1, gl.FLOAT, false, 20, 16)
      gl.uniformMatrix3fv(R.u('RB'), false, RB); gl.uniform1f(R.u('T'), T); gl.uniform1f(R.u('asp'), asp); gl.uniform1f(R.u('D'), D); gl.uniform1f(R.u('show'), show); gl.uniform2f(R.u('off'), ox, oy); gl.uniform1f(R.u('K'), K)
      gl.drawArrays(gl.POINTS, 0, ROUTES.length * SEG)
    }
    cities.forEach((el, i) => {
      if (!el) return
      const c = CITIES[i], X = RB[0] * c[0] + RB[3] * c[1] + RB[6] * c[2], Y = RB[1] * c[0] + RB[4] * c[1] + RB[7] * c[2], Z = RB[2] * c[0] + RB[5] * c[1] + RB[8] * c[2], q = CAM - Z
      const o = show * span(Z, 0.02, 0.3)
      el.style.opacity = o.toFixed(2)
      const left = ((X * FOV * K) / asp / q + ox + 1) * 0.5 * w
      el.toggleAttribute('data-flip', left + labels[i] + 24 > w)
      if (o > 0) el.style.transform = `translate3d(${left.toFixed(1)}px,${((1 - ((Y * FOV * K) / q + oy)) * 0.5 * h).toFixed(1)}px,0)`
    })
  }

  // A machine that cannot keep up gets fewer pixels and fewer particles instead of a slow page.
  const loop = (now: number) => {
    draw(now)
    if (++frames === 10) t0 = now
    if (frames === 55) {
      const ms = (now - t0) / 45
      if (ms > 22 && quality > 0.5) { quality *= 0.7; count = Math.round(count * 0.7); size() }
      frames = 0
    }
    raf = requestAnimationFrame(loop)
  }
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting
    if (seen && !raf) { last = 0; frames = 0; y0 = scrollY; raf = requestAnimationFrame(loop) }
    if (!seen && raf) { cancelAnimationFrame(raf); raf = 0 }
  }, { rootMargin: '10% 0px' })

  // ── Pointer: the cloud parts around the mouse, a press sends a wave through it, a sideways drag turns it ──
  const ndc = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2] }
  let lx = 0, sx = 0, sy = 0, id = -1
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') { [mx, my] = ndc(e); hotTo = 1; tx = mx; ty = my }
    if (e.pointerId !== id) return
    if (!drag && Math.abs(e.clientX - sx) > 8) { drag = true; lx = e.clientX; stage.setPointerCapture(id); stage.dataset.drag = '' }
    if (drag) { vs = (e.clientX - lx) * 0.007; spin += vs; lx = e.clientX }
  }
  const down = (e: PointerEvent) => { if (e.button || (e.target as Element).closest('a,button')) return; id = e.pointerId; sx = lx = e.clientX; sy = e.clientY }
  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return
    id = -1
    const tap = !drag && e.type === 'pointerup' && Math.hypot(e.clientX - sx, e.clientY - sy) < 8
    drag = false; delete stage.dataset.drag
    if (tap) {
      const [x, y] = ndc(e); shock.x = x; shock.y = y; shock.r = 0; shock.a = 1
      if (chapter === 3) { forced = !lampOn; setLamp(forced) }
    }
  }
  const leave = () => { hotTo = 0; tx = ty = 0 }
  stage.addEventListener('pointermove', move, { passive: true }); stage.addEventListener('pointerdown', down); stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up); stage.addEventListener('pointerleave', leave)
  const resize = () => { if (!mouse && innerWidth === lastW) return; size() }
  addEventListener('resize', resize)
  // Content above can change height after load (fonts, images), which moves the story.
  const ro = new ResizeObserver(() => { top = story.getBoundingClientRect().top + scrollY }); ro.observe(document.body)
  const lost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; io.disconnect(); canvas.style.display = 'none' }
  canvas.addEventListener('webglcontextlost', lost)
  size(); io.observe(stage)

  return {
    lamp: () => { forced = !lampOn; setLamp(forced); shock.x = wide ? 0.34 : 0; shock.y = 0.15; shock.r = 0; shock.a = 0.6 },
    dispose: () => {
      if (dead) return
      dead = true
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('resize', resize)
      stage.removeEventListener('pointermove', move); stage.removeEventListener('pointerdown', down); stage.removeEventListener('pointerup', up); stage.removeEventListener('pointercancel', up); stage.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('webglcontextlost', lost)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
