'use client'

import { useEffect, useRef, useState } from 'react'
import AiOrbit from '@/components/ui/AiOrbit'

/**
 * The orbit with a job picker: choose a job (a chip, or its label in orbit) and it lights up, feeds the core, and the
 * three cards below play what comes in, what the AI does and what comes out. Moves on by itself until someone picks.
 */
export default function AiJobDemo({ labels, core, jobs, t }: {
  labels: string[]
  core: string
  jobs: [string, string, string][]
  t: { title: string; example: string; heads: string[]; pause: string; play: string }
}) {
  const box = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [seen, setSeen] = useState(false)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
    const io = new IntersectionObserver(([e]) => { setSeen(e.isIntersecting); if (e.isIntersecting) setRun((r) => r + 1) }, { threshold: 0.25 })
    if (box.current) io.observe(box.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!playing || !seen) return
    const id = setInterval(() => setActive((a) => (a + 1) % labels.length), 5200)
    return () => clearInterval(id)
  }, [playing, seen, labels.length])

  const pick = (i: number) => { setPlaying(false); setActive(i); setRun((r) => r + 1) }
  const job = jobs[active]

  return (
    <div ref={box}>
      <div className="mx-auto max-w-[460px] lg:max-w-[390px]"><AiOrbit labels={labels} core={core} active={active} onPick={pick} /></div>
      <div className="mt-1 flex items-center justify-between gap-4">
        <p className="text-[15px] font-semibold text-ink">{t.title} <span className="ml-1 text-[13px] font-normal text-ash">{t.example}</span></p>
        <button type="button" onClick={() => setPlaying((p) => !p)} className="min-h-[44px] text-[13px] font-medium text-ash hover:text-ink">{playing ? t.pause : t.play}</button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {labels.map((l, i) => (
          <button key={l} type="button" className="zl-chip" aria-pressed={i === active} onClick={() => pick(i)}>{l}</button>
        ))}
      </div>
      <div key={`${active}-${run}`} className="aj-steps mt-4">
        {job.map((text, k) => (
          <div key={k} className="aj-step" data-ai={k === 1 ? '' : undefined} style={{ ['--k' as string]: k }}>
            {k > 0 && <span className="aj-wire" aria-hidden />}
            <small>{t.heads[k]}</small>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
