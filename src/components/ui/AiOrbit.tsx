'use client'

import { useEffect, useRef } from 'react'

/**
 * Interactive 3D scene for the AI-search page: a particle core (the answer) with the sources it reads orbiting it.
 * Plain WebGL, no library. Starts after page load, runs only while on screen, draws one still frame when motion is
 * reduced, and leaves the CSS glow behind it if WebGL is missing. Drag to turn it.
 */
const VS = `attribute vec3 p;attribute float s;uniform mat3 r;uniform float t,a,d,k;varying float v;
void main(){vec3 q=p;if(k>.5){float n=sin(p.x*5.+t*.9)*sin(p.y*6.-t*.7)*sin(p.z*5.+t*.8);q*=1.+n*.13;}
q=r*q;float z=4.2-q.z;gl_Position=vec4(q.x/a*2.6,q.y*2.6,0.,z);gl_PointSize=s*d*4.2/z;v=clamp((q.z+1.5)/2.6,.08,1.);}`
const FS = `precision highp float;uniform vec3 c;uniform float o,k;varying float v;
void main(){float m=1.;if(k>-.5){float l=length(gl_PointCoord-.5);m=smoothstep(.5,.08,l);}gl_FragColor=vec4(mix(c,vec3(1.),v*v*.55),1.)*m*v*o;}`

export default function AiOrbit({ labels, core }: { labels: string[]; core: string }) {
  const box = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const tags = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    // Set up only once the page has loaded and the browser is idle, so the scene never delays the text.
    let dispose: (() => void) | undefined, idle = 0
    const start = () => { dispose = mount() }
    const wait = () => { idle = 'requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 2500 }) : (setTimeout(start, 300) as unknown as number) }
    if (document.readyState === 'complete') wait(); else addEventListener('load', wait, { once: true })
    return () => { removeEventListener('load', wait); 'cancelIdleCallback' in window ? cancelIdleCallback(idle) : clearTimeout(idle); dispose?.() }

    function mount(): (() => void) | undefined {
    const el = box.current!, canvas = cv.current!
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' })
    if (!gl) return
    const sh = (type: number, src: string) => { const x = gl.createShader(type)!; gl.shaderSource(x, src); gl.compileShader(x); return x }
    const pr = gl.createProgram()!
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
    gl.useProgram(pr)
    const U = (n: string) => gl.getUniformLocation(pr, n)
    const u = { r: U('r'), t: U('t'), a: U('a'), d: U('d'), k: U('k'), c: U('c'), o: U('o') }
    const P = gl.getAttribLocation(pr, 'p'), Z = gl.getAttribLocation(pr, 's')
    gl.enableVertexAttribArray(P); gl.enableVertexAttribArray(Z)
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE)

    const N = 2600, sphere = new Float32Array(N * 4)
    for (let i = 0; i < N; i++) {
      const y = 1 - (2 * (i + 0.5)) / N, w = Math.sqrt(1 - y * y), f = i * 2.399963
      sphere.set([0.62 * w * Math.cos(f), 0.62 * y, 0.62 * w * Math.sin(f), 2.2 + ((i * 7919) % 13) / 9], i * 4)
    }
    const RING = 160, n = labels.length
    // Each source sits on its own tilted circle.
    const orbit = (i: number, ang: number): [number, number, number] => {
      const R = 1.12 + (i % 3) * 0.13, tilt = -0.55 + (i * 1.15) / Math.max(1, n - 1), x = R * Math.cos(ang), z = R * Math.sin(ang)
      return [x * Math.cos(tilt), x * Math.sin(tilt) + z * 0.18, z]
    }
    const rings = new Float32Array(n * RING * 2 * 4)
    for (let i = 0, o = 0; i < n; i++) for (let j = 0; j < RING; j++) for (const e of [0, 1]) {
      rings.set([...orbit(i, ((j + e) / RING) * Math.PI * 2), 1], o); o += 4
    }
    const buf = (data: Float32Array) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b }
    const bs = buf(sphere), br = buf(rings), bd = gl.createBuffer(), dyn = new Float32Array(n * 15 * 4)
    const use = (b: WebGLBuffer | null) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(P, 3, gl.FLOAT, false, 16, 0); gl.vertexAttribPointer(Z, 1, gl.FLOAT, false, 16, 12) }

    let W = 0, H = 0, dpr = 1, half: number[] = []
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2); W = el.clientWidth; H = el.clientHeight
      half = tags.current.map((x) => (x ? x.offsetWidth / 2 + 4 : 0))
      canvas.width = W * dpr; canvas.height = H * dpr; gl.viewport(0, 0, canvas.width, canvas.height)
    }
    let yaw = 1.5, pitch = 0.58, vy = 0, drag = false, lx = 0, ly = 0, raf = 0, last = 0, T = 3
    const draw = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now; T += dt
      if (!drag) { yaw += dt * 0.12 + vy; vy *= 0.94 }
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch)
      const m = [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]
      const asp = W / H, fit = Math.max(asp, asp < 1 ? 1 : 0)
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniformMatrix3fv(u.r, false, m); gl.uniform1f(u.t, T); gl.uniform1f(u.a, fit); gl.uniform1f(u.d, dpr)
      use(br); gl.uniform1f(u.k, -1); gl.uniform3f(u.c, 0.16, 0.45, 1); gl.uniform1f(u.o, 0.5); gl.drawArrays(gl.LINES, 0, n * RING * 2)
      use(bs); gl.uniform1f(u.k, 1); gl.uniform3f(u.c, 0.1, 0.48, 1); gl.uniform1f(u.o, 1); gl.drawArrays(gl.POINTS, 0, N)
      // Sources and the packets travelling from them into the core.
      let o = 0
      for (let i = 0; i < n; i++) {
        const p = orbit(i, T * (0.16 + 0.03 * (i % 4)) + (i * Math.PI * 2) / n)
        dyn.set([...p, 15], o); o += 4
        for (let j = 0; j < 14; j++) { const f = (j / 14 + T * 0.22 + i * 0.13) % 1, g = 1 - f * 0.55; dyn.set([p[0] * g, p[1] * g, p[2] * g, 1.5 + 3 * (1 - f)], o); o += 4 }
        const x = m[0] * p[0] + m[3] * p[1] + m[6] * p[2], y = m[1] * p[0] + m[4] * p[1] + m[7] * p[2], z = m[2] * p[0] + m[5] * p[1] + m[8] * p[2], w = 4.2 - z
        const tag = tags.current[i]
        if (tag) {
          const px = Math.max(half[i], Math.min(W - half[i], ((x / fit) * 2.6 / w + 1) * 0.5 * W))
          tag.style.transform = `translate(-50%,-50%) translate(${px}px,${(1 - (y * 2.6) / w) * 0.5 * H - 20}px)`
          tag.style.opacity = String(Math.max(0.3, Math.min(1, (z + 1.5) / 2)))
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, bd); gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW); use(bd)
      gl.uniform1f(u.k, 0); gl.uniform3f(u.c, 0.35, 0.72, 1); gl.uniform1f(u.o, 1); gl.drawArrays(gl.POINTS, 0, n * 15)
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    // A device that cannot hold about 22 frames a second keeps a still picture (dragging still turns it).
    let slow = false, count = 0, t0 = 0
    const loop = (now: number) => {
      if (!count++) t0 = now
      if (count === 16) { slow = (now - t0) / 15 > 45; if (slow) { raf = 0; return } }
      draw(now); raf = requestAnimationFrame(loop)
    }
    const stop = () => { cancelAnimationFrame(raf); raf = 0; last = 0 }
    size(); draw(0)
    const io = new IntersectionObserver(([e]) => { if (still || slow) return; if (e.isIntersecting && !raf) raf = requestAnimationFrame(loop); if (!e.isIntersecting) stop() })
    io.observe(el)
    const ro = new ResizeObserver(() => { size(); if (!raf) draw(0) }); ro.observe(el)
    const down = (e: PointerEvent) => { drag = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => {
      if (!drag) return
      vy = (e.clientX - lx) * 0.005; yaw += vy; pitch = Math.max(-0.9, Math.min(0.9, pitch + (e.clientY - ly) * 0.004)); lx = e.clientX; ly = e.clientY
      if (!raf) draw(0)
    }
    const up = () => { drag = false }
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up)
    return () => {
      stop(); io.disconnect(); ro.disconnect()
      canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', up)
      gl.deleteBuffer(bs); gl.deleteBuffer(br); gl.deleteBuffer(bd); gl.deleteProgram(pr)
    }
    }
  }, [labels])

  return (
    <div ref={box} aria-hidden className="relative w-full aspect-square max-h-[620px] select-none overflow-hidden">
      <div className="absolute inset-[18%] rounded-full" style={{ background: 'radial-gradient(circle, rgba(41,151,255,.34), rgba(41,151,255,.08) 45%, transparent 70%)' }} />
      <canvas ref={cv} className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />
      <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[15px] font-medium text-white [text-shadow:0_0_14px_#000,0_0_4px_#000]">{core}</span>
      {labels.map((l, i) => (
        <span key={l} ref={(n) => { tags.current[i] = n }} className="pointer-events-none absolute left-0 top-0 whitespace-nowrap text-[12px] text-[#F5F5F7] opacity-0 [text-shadow:0_0_8px_#000]">{l}</span>
      ))}
    </div>
  )
}
