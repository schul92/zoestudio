'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { lightStory } from '@/data/lightStory'

/**
 * Pinned scroll scene right after the hero: particles become a tooth (clinics), the globe (B2B) and a light bulb that
 * switches on (AI). The texts are ordinary HTML in the page; the WebGL part (lightScene.ts) loads when the reader gets
 * close. With reduced motion, or without WebGL, the three texts are a plain list.
 */
export default function LightStory({ locale = 'en' }: { locale?: string }) {
  const t = lightStory[locale === 'ko' ? 'ko' : 'en']
  const story = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const words = useRef<(HTMLSpanElement | null)[]>([])
  const cities = useRef<(HTMLSpanElement | null)[]>([])
  const api = useRef<{ lamp: () => void; dispose: () => void } | null>(null)
  const [chapter, setChapter] = useState(0)
  const [lamp, setLamp] = useState(false)
  const [plain, setPlain] = useState(false)

  useEffect(() => {
    const el = story.current, st = stage.current, cv = canvas.current
    if (!el || !st || !cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let gone = false, passed = false
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      near.disconnect()
      import('./lightScene').then(({ mountLight }) => mountLight(el, st, cv, cities.current, {
        chapter: setChapter,
        lamp: setLamp,
        frame: (p, local, ch) => {
          const h = title.current
          if (h && (ch <= 1 || !passed)) {
            passed = ch > 1
            // The title comes at the reader and passes them as the flight starts.
            const k = Math.min(1, Math.max(0, p / 0.1)), z = k * k
            h.style.opacity = String(Math.round((1 - Math.max(0, (k - 0.45) / 0.55)) * 100) / 100)
            h.style.transform = `scale(${(0.92 + z * 1.5).toFixed(3)})`
          }
          const w = words.current[ch - 1]
          if (w) w.style.transform = `translate3d(${(4 - local * 11).toFixed(2)}%,0,0) scale(${(1 + local * 0.08).toFixed(3)})`
        },
      })).then((a) => {
        if (gone) { a?.dispose(); return }
        if (a) api.current = a
        else setPlain(true)
      }).catch(() => { if (!gone) setPlain(true) })
    }, { rootMargin: '150% 0px' })
    near.observe(el)
    return () => { gone = true; near.disconnect(); api.current?.dispose(); api.current = null }
  }, [])

  return (
    <section ref={story} id="what-we-do" className="ls" data-plain={plain ? '' : undefined} aria-labelledby="light-title">
      <div ref={stage} className="ls-stage" data-ch={chapter} data-lit={lamp ? '' : undefined}>
        <h2 ref={title} id="light-title" className="ls-title">
          <span className="block">{t.title[0]}</span>
          <span className="block ls-title-2">{t.title[1]}</span>
        </h2>
        <div className="ls-words" aria-hidden>
          {t.chapters.map((c, i) => (
            <span key={c.word} className="ls-word" data-on={chapter === i + 1 ? '' : undefined}>
              <span ref={(e) => { words.current[i] = e }} style={{ ['--n' as string]: Math.max(2, Array.from(c.word).reduce((n, ch) => n + (ch > '\u1100' ? 1 : 0.62), 0)) }}>{c.word}</span>
            </span>
          ))}
        </div>
        <canvas ref={canvas} className="ls-canvas" aria-hidden />
        <div aria-hidden className="ls-cities">
          {t.cities.map((c, i) => <span key={c} ref={(e) => { cities.current[i] = e }}><b>{c}</b></span>)}
        </div>
        <div className="ls-texts">
          {t.chapters.map((c, i) => (
            <div key={c.word} className="ls-text" data-on={chapter === i + 1 ? '' : undefined}>
              <h3>{c.word}</h3>
              <p>{c.body}</p>
              <div className="ls-row">
                <Link href={c.href} className="ls-link">{c.link} <span aria-hidden>→</span></Link>
                {i === 2 && (
                  <button type="button" className="ls-switch" role="switch" aria-checked={lamp} onClick={() => api.current?.lamp()}>
                    <i aria-hidden /> {t.lamp}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="ls-hint" aria-hidden><span className="ls-hint-mouse">{t.hint}</span><span className="ls-hint-touch">{t.hintTouch}</span></p>
      </div>
    </section>
  )
}
