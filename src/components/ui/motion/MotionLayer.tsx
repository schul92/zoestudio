'use client'

import { useEffect } from 'react'

/**
 * Site-wide depth that answers the mouse: the starfield shifts a little with the pointer, and linked cards
 * (a.kn-card, or anything with data-tilt) lean toward it with a light that follows. One delegated listener, one frame
 * loop that stops when nothing moves, transforms only. Touch screens and reduced motion get none of it.
 */
export default function MotionLayer() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const stars = document.querySelector<HTMLElement>('.zl-stars')
    type Card = { el: HTMLElement; img: HTMLElement | null; lit: HTMLElement; spot: HTMLElement; x: number; y: number; w: number; h: number; tx: number; ty: number; cx: number; cy: number; on: boolean }
    const cards = new Map<HTMLElement, Card>()
    let raf = 0, last = 0, px = 0, py = 0, sx = 0, sy = 0

    const enter = (el: HTMLElement) => {
      const r = el.getBoundingClientRect()
      const lit = document.createElement('i')
      const spot = document.createElement('b')
      lit.className = 'zl-lit'; lit.setAttribute('aria-hidden', 'true'); lit.appendChild(spot)
      el.appendChild(lit)
      el.dataset.lit = ''
      const c: Card = { el, img: el.querySelector<HTMLElement>('[data-tilt-img]'), lit, spot, x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, tx: 0, ty: 0, cx: 0, cy: 0, on: true }
      cards.set(el, c)
      return c
    }
    const loop = (now: number) => {
      const e = 1 - Math.exp(-Math.min(64, last ? now - last : 16) / 90)
      last = now
      sx += (px - sx) * e * 0.5; sy += (py - sy) * e * 0.5
      let busy = Math.abs(px - sx) + Math.abs(py - sy) > 0.004
      if (stars) stars.style.translate = `${(-sx * 16).toFixed(1)}px ${(-sy * 12).toFixed(1)}px`
      cards.forEach((c) => {
        c.cx += (c.tx - c.cx) * e; c.cy += (c.ty - c.cy) * e
        const rest = Math.abs(c.tx - c.cx) + Math.abs(c.ty - c.cy) < 0.004
        if (rest && !c.on) {
          c.el.style.transform = ''; if (c.img) c.img.style.translate = ''
          c.lit.remove(); delete c.el.dataset.lit; cards.delete(c.el)
          return
        }
        if (!rest) busy = true
        const k = Math.min(1, 420 / c.w) // wide cards lean less
        c.el.style.transform = `perspective(1000px) rotateX(${(-c.cy * 7 * k).toFixed(2)}deg) rotateY(${(c.cx * 9 * k).toFixed(2)}deg) translateZ(${c.on ? 10 : 0}px)`
        c.spot.style.transform = `translate3d(${((c.cx + 1) * 0.5 * c.w).toFixed(1)}px,${((c.cy + 1) * 0.5 * c.h).toFixed(1)}px,0)`
        if (c.img) c.img.style.translate = `${(-c.cx * 10).toFixed(1)}px ${(-c.cy * 8).toFixed(1)}px`
      })
      raf = busy ? requestAnimationFrame(loop) : 0
      if (!raf) last = 0
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      px = (e.clientX / innerWidth - 0.5) * 2; py = (e.clientY / innerHeight - 0.5) * 2
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('a.kn-card, [data-tilt]') ?? null
      cards.forEach((c) => { if (c.el !== el && c.on) { c.on = false; c.tx = c.ty = 0; c.lit.dataset.off = '' } })
      if (el) {
        const c = cards.get(el) ?? enter(el)
        if (!c.on) { c.on = true; delete c.lit.dataset.off }
        c.tx = Math.max(-1, Math.min(1, ((e.clientX + scrollX - c.x) / c.w - 0.5) * 2))
        c.ty = Math.max(-1, Math.min(1, ((e.clientY + scrollY - c.y) / c.h - 0.5) * 2))
      }
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const out = () => { cards.forEach((c) => { c.on = false; c.tx = c.ty = 0; c.lit.dataset.off = '' }); if (!raf) raf = requestAnimationFrame(loop) }
    document.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', out)
    return () => { cancelAnimationFrame(raf); document.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', out) }
  }, [])
  return null
}
