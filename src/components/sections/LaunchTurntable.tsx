'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export type LaunchItem = {
  name: string
  meta: string
  body: string
  chips: string[]
  url: string
  domain: string
  caseStudy?: string
  b2b?: boolean
  image: string
}

/** Where a screen sits when it is `d` places away from the front of a turntable that holds `n` screens. */
const place = (d: number, n: number, far = 0) => {
  const a = (d / n) * Math.PI * 2
  const x = Math.sin(a)
  const back = 1 - Math.cos(a)
  return {
    transform: `translate3d(calc(var(--lt-r) * ${(x * (1 + far * 0.9)).toFixed(4)}), ${(-far * 120).toFixed(1)}px, calc(var(--lt-r) * ${(-back - far * 3.4).toFixed(4)})) rotateY(${(-x * 30 + far * 150).toFixed(2)}deg)`,
    shade: Math.min(0.92, back * 0.42 + far),
    front: Math.max(0, 1 - Math.abs(d) * 2.4) * (1 - Math.min(1, far * 3)),
  }
}
const wrap = (v: number, n: number) => ((((v + n / 2) % n) + n) % n) - n / 2

/**
 * Newly launched sites on a 3D turntable: drag or swipe it, tap a side screen, or use the buttons. Only transforms and
 * opacity change, and the frame loop stops as soon as everything is at rest or off screen.
 */
export default function LaunchTurntable({ items, isKo, prefix }: { items: LaunchItem[]; isKo: boolean; prefix: string }) {
  const count = items.length
  // Two screens would hide one behind the other, so they are repeated to fill four places.
  const slots = count === 2 ? [...items, ...items] : items
  const n = slots.length
  const stage = useRef<HTMLDivElement>(null)
  const tilt = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const api = useRef<{ go: (i: number) => void; step: (by: number) => void } | null>(null)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [auto, setAuto] = useState(false)
  const play = useRef(true)
  play.current = playing

  useEffect(() => {
    const el = stage.current
    const tl = tilt.current
    if (!el || !tl) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches
    setAuto(!still)
    let pos = 0, target = 0, v = 0, raf = 0, last = 0, seen = false, hover = false, shown = 0
    let tx = 0, ty = 0, cx = 0, cy = 0
    // Entrance: `far` runs from 1 (deep in the dark) to 0 once, the first time the stage is properly in view.
    let far = 0, coming = false
    if (!still && el.getBoundingClientRect().top > innerHeight) far = 1
    const beams = Array.from(el.querySelectorAll<HTMLElement>('.lt-beam'))

    const render = () => {
      for (let i = 0; i < n; i++) {
        const c = cards.current[i]
        if (!c) continue
        const s = place(wrap(i - pos + far * 1.6, n), n, far)
        c.style.transform = s.transform
        c.style.setProperty('--shade', s.shade.toFixed(3))
        c.style.setProperty('--front', s.front.toFixed(3))
      }
      tl.style.transform = `rotateX(${(-cy * 7).toFixed(2)}deg) rotateY(${(cx * 11).toFixed(2)}deg)`
      beams.forEach((b, i) => { b.style.transform = `rotate(${((i ? 17 : -17) + cx * 9 + v * 5).toFixed(2)}deg)`; b.style.opacity = (1 - far).toFixed(2) })
    }
    const settle = () => {
      const i = ((Math.round(target) % n) + n) % n
      if (i !== shown) { shown = i; setActive(i) }
    }
    const loop = (now: number) => {
      const dt = Math.min(0.032, last ? (now - last) / 1000 : 0.016)
      last = now
      if (coming) { far *= Math.exp(-dt * 3.1); if (far < 0.002) { far = 0; coming = false } }
      if (!drag) { v += ((target - pos) * 70 - v * 14.5) * dt; pos += v * dt }
      const e = 1 - Math.exp(-dt * 8)
      cx += (tx - cx) * e; cy += (ty - cy) * e
      const rest = !drag && !coming && Math.abs(target - pos) < 0.0006 && Math.abs(v) < 0.002 && Math.abs(tx - cx) + Math.abs(ty - cy) < 0.002
      if (rest) { pos = target; v = 0 }
      render()
      raf = rest || !seen ? 0 : requestAnimationFrame(loop)
      if (!raf) last = 0
    }
    const kick = () => { if (!raf && seen) raf = requestAnimationFrame(loop) }
    const turn = (to: number) => { target = to; if (still) pos = to; settle(); if (still || !seen) { pos = to; render() } else kick() }
    api.current = { step: (by) => turn(Math.round(target) + by), go: (i) => turn(Math.round(target) + Math.round(wrap(i - target, n))) }

    // Dragging. The pointer is captured only once it has really moved sideways, so links stay clickable.
    let drag = false, id = -1, sx = 0, from = 0, lx = 0, lt = 0, speed = 0, moved = false
    const down = (e: PointerEvent) => { if (e.button) return; id = e.pointerId; sx = lx = e.clientX; lt = e.timeStamp; from = pos; speed = 0; moved = false }
    const move = (e: PointerEvent) => {
      if (mouse && !drag) {
        const r = el.getBoundingClientRect()
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; kick()
      }
      if (e.pointerId !== id) return
      const dx = e.clientX - sx
      if (!drag && Math.abs(dx) > 7) { drag = moved = true; from = pos; sx = e.clientX; el.setPointerCapture(id); el.dataset.drag = ''; setPlaying(false); kick(); return }
      if (!drag) return
      const unit = el.clientWidth * (mouse ? 0.42 : 0.6)
      const dtm = Math.max(1, e.timeStamp - lt)
      speed = speed * 0.5 + (-(e.clientX - lx) / unit / dtm) * 1000 * 0.5
      lx = e.clientX; lt = e.timeStamp
      pos = from - dx / unit
      target = pos
    }
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      id = -1
      if (!drag) return
      drag = false; delete el.dataset.drag
      v = Math.max(-4, Math.min(4, speed))
      target = Math.round(pos + Math.max(-1, Math.min(1, speed * 0.22)))
      settle(); kick()
    }
    const click = (e: MouseEvent) => {
      if (moved) { e.preventDefault(); moved = false; return }
      const c = (e.target as HTMLElement).closest<HTMLElement>('[data-slot]')
      if (!c) return
      const i = Number(c.dataset.slot)
      if (i !== shown) { e.preventDefault(); setPlaying(false); api.current?.go(i) }
    }
    const enter = () => { hover = true }
    const leave = () => { hover = false; tx = ty = 0; kick() }
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    el.addEventListener('click', click)
    if (mouse) { el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave) }

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      el.dataset.live = seen ? '1' : ''
      if (far === 1 && e.intersectionRatio > 0.3) coming = true
      if (seen) kick()
    }, { threshold: [0.15, 0.32] })
    io.observe(el)
    const timer = still ? 0 : window.setInterval(() => { if (seen && play.current && !hover && !drag && !document.hidden) turn(Math.round(target) + 1) }, 4600)
    return () => {
      cancelAnimationFrame(raf); clearInterval(timer); io.disconnect(); api.current = null
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click); el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave)
    }
  }, [n])

  const cur = active % count
  const pick = (i: number) => { setPlaying(false); api.current?.go(i) }
  const round = 'zl-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[17px] text-ink hover:border-white/40'

  return (
    <div className="lt">
      <div ref={stage} className="lt-stage">
        <div className="lt-floor" aria-hidden />
        <div className="lt-beam" aria-hidden /><div className="lt-beam" aria-hidden />
        <div className="lt-float">
          <div ref={tilt} className="lt-tilt">
            {slots.map((l, i) => {
              const s = place(wrap(i, n), n)
              const copy = i >= count
              return (
                <div
                  key={i}
                  ref={(e) => { cards.current[i] = e }}
                  data-slot={i}
                  className="lt-card"
                  aria-hidden={copy || undefined}
                  style={{ transform: s.transform, ['--shade' as string]: s.shade, ['--front' as string]: s.front }}
                >
                  <a href={l.url} target="_blank" rel="noopener noreferrer" draggable={false} tabIndex={i === active && !copy ? 0 : -1} className="lt-face" aria-label={`${l.domain} — ${l.name}`}>
                    <span className="lt-bar" aria-hidden><i /><i /><i /><b>{l.domain}</b></span>
                    <span className="lt-shot">
                      <Image src={l.image} alt={`${l.name} — ${l.meta}`} fill draggable={false} sizes="(max-width: 768px) 82vw, 760px" className="object-cover object-top" />
                    </span>
                    <span className="lt-shade" aria-hidden />
                  </a>
                  <span className="lt-mirror" aria-hidden>
                    <Image src={l.image} alt="" fill draggable={false} sizes="(max-width: 768px) 82vw, 760px" className="object-cover object-top" />
                  </span>
                  <span className="lt-edge lt-edge-l" aria-hidden />
                  <span className="lt-edge lt-edge-r" aria-hidden />
                  {l.chips.map((c, j) => <span key={c} aria-hidden className={`lt-chip lt-chip-${j}`}>{c}</span>)}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button type="button" className={round} onClick={() => { setPlaying(false); api.current?.step(-1) }} aria-label={isKo ? '이전 사이트' : 'Previous site'}>←</button>
        {auto && (
          <button type="button" className={round} onClick={() => setPlaying((x) => !x)} aria-label={playing ? (isKo ? '자동 회전 멈추기' : 'Pause rotation') : (isKo ? '자동 회전 켜기' : 'Play rotation')}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>{playing ? <path d="M3 2h3v10H3zM8 2h3v10H8z" /> : <path d="M3 1.5v11l9-5.5z" />}</svg>
          </button>
        )}
        <button type="button" className={round} onClick={() => { setPlaying(false); api.current?.step(1) }} aria-label={isKo ? '다음 사이트' : 'Next site'}>→</button>
      </div>

      <ul className={`lt-info ${count === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
        {items.map((l, i) => (
          <li key={l.url} data-on={i === cur ? '' : undefined}>
            <button type="button" onClick={() => pick(i)} aria-pressed={i === cur} className="block w-full text-left">
              <span className="lt-line" aria-hidden />
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-ink">{l.name}</span>
                {l.b2b && <span className="rounded-full border border-white/25 px-2 py-0.5 text-[11px] font-bold tracking-[0.06em] text-ink">B2B</span>}
              </span>
              <span className="mt-2 block text-[13px] text-ash">{l.meta}</span>
            </button>
            <p className="mt-4 text-[15px] leading-relaxed text-graphite">{l.body}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5">
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1 text-[15px] font-semibold text-link hover:underline">
                {isKo ? '사이트 보기' : 'Visit the site'} <span aria-hidden>↗</span>
              </a>
              {l.caseStudy && (
                <Link href={`${prefix}/blog/${l.caseStudy}`} className="inline-flex min-h-[44px] items-center gap-1 text-[15px] font-semibold text-link hover:underline">
                  {isKo ? '제작 사례 읽기' : 'Read the case study'} <span aria-hidden>›</span>
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
