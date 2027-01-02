'use client'

import { useEffect, useRef } from 'react'

/**
 * One dot per dental website we checked. `lit` of them glow. The dots stand for counts, not for particular clinics.
 * The canvas only draws while something changes, so it costs nothing while people scroll.
 */
export default function DotField({ total, lit, label }: { total: number; lit: number; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const api = useRef<(lit: number) => void>(() => {})

  useEffect(() => {
    const cv = ref.current!
    const g = cv.getContext('2d')!
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    // A fixed shuffle, so the lit dots are spread out and never jump between visits.
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const order = Array.from({ length: total }, (_, i) => i)
    for (let i = total - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]] }
    const rank = new Array<number>(total)
    order.forEach((dot, r) => { rank[dot] = r })

    const now = new Float32Array(total), goal = new Float32Array(total), wait = new Float32Array(total)
    let w = 0, h = 0, step = 0, cols = 0, x0 = 0, y0 = 0, raf = 0, visible = false, last = 0
    let px = -1e4, py = -1e4
    const glow = document.createElement('canvas')

    const size = () => {
      const r = cv.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      if (!w || !h) return
      cv.width = w * dpr; cv.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      const pad = 16, iw = w - pad * 2, ih = h - pad * 2 // room for the glow of the outer dots
      step = Math.sqrt((iw * ih) / total) * 1.06
      do { step *= 0.985; cols = Math.floor(iw / step) + 1 } while ((Math.ceil(total / cols) - 1) * step > ih)
      x0 = (w - (cols - 1) * step) / 2; y0 = (h - (Math.ceil(total / cols) - 1) * step) / 2
      const s = Math.ceil(step * 2 * dpr)
      glow.width = glow.height = s
      const q = glow.getContext('2d')!, k = q.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
      k.addColorStop(0, 'rgba(255,248,228,1)'); k.addColorStop(0.2, 'rgba(255,232,176,1)'); k.addColorStop(0.3, 'rgba(255,206,120,.34)'); k.addColorStop(0.6, 'rgba(255,190,90,.08)'); k.addColorStop(1, 'rgba(255,180,70,0)')
      q.fillStyle = k; q.fillRect(0, 0, s, s)
    }
    const draw = (t: number) => {
      const dt = Math.min(64, t - last || 16)
      last = t
      let busy = false
      g.clearRect(0, 0, w, h)
      for (let i = 0; i < total; i++) {
        if (wait[i] > 0) { wait[i] -= dt; busy = true } else if (Math.abs(goal[i] - now[i]) > 0.004) { now[i] += (goal[i] - now[i]) * Math.min(1, dt / 130); busy = true } else now[i] = goal[i]
        const x = x0 + (i % cols) * step, y = y0 + Math.floor(i / cols) * step
        const near = Math.max(0, 1 - Math.hypot(x - px, y - py) / 90)
        g.globalAlpha = 1
        g.fillStyle = `rgba(160,170,190,${0.2 + near * 0.5})`
        g.beginPath(); g.arc(x, y, step * (0.1 + near * 0.05), 0, 6.283); g.fill()
        if (now[i] > 0.01) { const r = step * (1 + near * 0.4); g.globalAlpha = now[i]; g.drawImage(glow, x - r, y - r, r * 2, r * 2) }
      }
      g.globalAlpha = 1
      raf = busy && visible ? requestAnimationFrame(draw) : 0
    }
    const kick = () => { if (!raf && visible) { last = 0; raf = requestAnimationFrame(draw) } }
    api.current = (n) => {
      for (let i = 0; i < total; i++) {
        const on = rank[i] < n ? 1 : 0
        if (on !== goal[i]) { goal[i] = on; wait[i] = calm ? 0 : ((i % cols) / Math.max(1, cols)) * 420 + Math.random() * 180; if (calm) now[i] = on }
      }
      kick()
    }
    size()
    const ro = new ResizeObserver(() => { size(); kick() })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() })
    io.observe(cv)
    const move = (e: PointerEvent) => { if (e.pointerType === 'touch') return; const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; kick() }
    const leave = () => { px = py = -1e4; kick() }
    cv.addEventListener('pointermove', move, { passive: true })
    cv.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerleave', leave) }
  }, [total])

  useEffect(() => { api.current(lit) }, [lit])

  return <canvas ref={ref} role="img" aria-label={label} className="block h-full w-full" />
}
