'use client'

import { useEffect, useRef } from 'react'

/**
 * Hairline-style line drawing: a browser window and a phone in thin strokes that draw in once,
 * then tilt a few degrees toward the cursor. Static under reduced motion and on touch screens.
 */
export default function HairlineSketch() {
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover)').matches) return
    let raf = 0
    let tx = 0, ty = 0, x = 0, y = 0
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2
      ty = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 2
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const tick = () => {
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      el.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`)
      el.style.setProperty('--px', `${(x * 14).toFixed(1)}px`)
      el.style.setProperty('--py', `${(y * 10).toFixed(1)}px`)
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={wrap} className="pp-sketch" aria-hidden="true">
      <svg viewBox="0 0 420 380" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        {/* browser window */}
        <g className="pp-draw" style={{ ['--len' as string]: 1400 }}>
          <rect x="20" y="40" width="320" height="230" rx="10" />
          <path d="M20 70 H340" />
          <circle cx="40" cy="55" r="4" />
          <circle cx="54" cy="55" r="4" />
          <circle cx="68" cy="55" r="4" />
          <rect x="110" y="49" width="160" height="12" rx="6" />
        </g>
        {/* page content */}
        <g className="pp-draw pp-d2" style={{ ['--len' as string]: 900 }}>
          <path d="M44 100 H210" />
          <path d="M44 120 H180" />
          <path d="M44 146 H150" strokeWidth="0.75" />
          <path d="M44 158 H170" strokeWidth="0.75" />
          <path d="M44 170 H130" strokeWidth="0.75" />
          <rect x="44" y="190" width="72" height="22" rx="11" />
          <path d="M44 236 H316" strokeDasharray="2 4" />
          <path d="M44 250 H316" strokeDasharray="2 4" />
          {/* tooth outline */}
          <path d="M240 100 c-14 0 -24 9 -24 24 c0 20 6 30 9 50 c2 14 5 22 11 22 c6 0 7 -16 12 -16 c5 0 6 16 12 16 c6 0 9 -8 11 -22 c3 -20 9 -30 9 -50 c0 -15 -10 -24 -24 -24 c-6 0 -10 3 -16 3 z" />
        </g>
        {/* phone, offset with parallax */}
        <g className="pp-phone">
          <g className="pp-draw pp-d3" style={{ ['--len' as string]: 900 }}>
            <rect x="300" y="150" width="96" height="190" rx="16" fill="var(--paper)" />
            <path d="M336 162 H360" />
            <path d="M314 190 H380" />
            <path d="M314 204 H366" />
            <rect x="314" y="222" width="68" height="44" rx="4" />
            <path d="M314 282 H382" strokeDasharray="2 4" />
            <rect x="314" y="300" width="40" height="18" rx="9" />
          </g>
          <circle cx="372" cy="309" r="4" className="pp-red-dot" />
        </g>
        {/* map pin */}
        <g className="pp-draw pp-d4" style={{ ['--len' as string]: 300 }}>
          <path d="M70 330 c0 -16 12 -26 24 -26 c12 0 24 10 24 26 c0 18 -24 38 -24 38 c0 0 -24 -20 -24 -38 z" />
          <circle cx="94" cy="330" r="7" />
          <path d="M130 352 H260" strokeDasharray="2 4" />
        </g>
      </svg>
      <p className="pp-sketch-cap">fig. 01 — page, phone, place</p>
    </div>
  )
}
