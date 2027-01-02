'use client'

import { useEffect, useRef, useState } from 'react'
import DotField from './DotField'
import { SAMPLE, SITE_CHECK } from '@/data/siteCheck'

/** The 556 dots with a picker. Goes through the checks by itself until someone picks one. */
export default function StudyDots({ locale, className = 'h-[240px] sm:h-[320px]' }: { locale: 'en' | 'ko'; className?: string }) {
  const t = SITE_CHECK[locale].dots
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(false)
  const [seen, setSeen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setAuto(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 })
    if (box.current) io.observe(box.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!auto || !seen) return
    const id = setInterval(() => setI((x) => (x + 1) % t.chips.length), 3600)
    return () => clearInterval(id)
  }, [auto, seen, t.chips.length])
  const [, name, count] = t.chips[i]
  return (
    <div ref={box}>
      <div className={className}><DotField total={SAMPLE} lit={seen ? count : 0} label={`${name}: ${t.caption(count)}`} /></div>
      <p className="mt-5 flex items-baseline gap-3 text-ink" aria-live={auto ? 'off' : 'polite'}>
        <span className="text-[17px] font-semibold tracking-[-0.02em]">{name}</span>
        <span className="text-[17px] tabular-nums text-graphite">{t.caption(count)}</span>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {t.chips.map(([id, l], k) => (
          <button key={id} type="button" className="zl-chip" aria-pressed={k === i} onClick={() => { setAuto(false); setI(k) }}>{l}</button>
        ))}
      </div>
      <p className="mt-4 text-[13px] leading-[1.6] text-ash [word-break:keep-all]">{t.note}</p>
    </div>
  )
}
