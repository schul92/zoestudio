'use client'

import { useEffect, useRef } from 'react'

/**
 * Muted looping clip that costs nothing until it is close to the screen: the file is requested when it is about
 * to scroll in, it plays only while visible, and visitors who prefer reduced motion keep the still poster.
 */
export default function VideoLoop({ src, poster, label, className = '' }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.muted = true
    // The two observers can fire in either order, so both go through the same check.
    let visible = false
    const sync = () => {
      if (visible && v.src) v.play().catch(() => {})
      else v.pause()
    }
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      near.disconnect()
      v.src = src
      sync()
    }, { rootMargin: '300px' })
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    }, { threshold: 0.2 })
    near.observe(v)
    seen.observe(v)
    return () => { near.disconnect(); seen.disconnect() }
  }, [src])

  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={label} width={540} height={960} className={className} />
}
