import Link from 'next/link'
import AiJobDemo from './AiJobDemo'
import { aiConsulting, AI_CONSULTING_PATH } from '@/data/aiConsulting'

/** Home page, right after the hero: AI consulting is more than half of the work (Steve, 2026-12-24), so it leads. */
export default function AiConsultingBand({ locale = 'en' }: { locale?: string }) {
  const ko = locale === 'ko'
  const t = aiConsulting[ko ? 'ko' : 'en']
  const p = ko ? '/ko' : ''
  return (
    <section id="ai-consulting" aria-labelledby="ai-consulting-title" className="relative overflow-hidden bg-ivory py-24 md:py-32 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 78% 45%, rgba(41,151,255,.16), transparent 70%)' }} />
      <div className="container-edge relative grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-[15px] font-semibold text-gold">{t.band.kicker}</p>
          <h2 id="ai-consulting-title" className="mt-3 font-display text-display-lg text-ink [word-break:keep-all]">
            {t.band.h2[0]} <em className="md:block">{t.band.h2[1]}</em>
          </h2>
          <p className="mt-6 max-w-xl text-body-lg text-graphite [word-break:keep-all]">{t.band.body}</p>
          <ul className="mt-8 max-w-xl border-t border-hairline">
            {t.ways.map((w) => (
              <li key={w.t} className="grid gap-x-6 gap-y-1 border-b border-hairline py-4 sm:grid-cols-[9.5rem_1fr]">
                <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">{w.t}</span>
                <span className="text-[15px] leading-[1.6] text-ash [word-break:keep-all]">{w.fit}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href={`${p}${AI_CONSULTING_PATH}`} className="btn-ink">{t.band.cta}<span className="arrow">→</span></Link>
            <Link href={`${p}/contact`} className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-link hover:underline">{t.band.cta2} ›</Link>
          </div>
        </div>
        <div className="lg:col-span-6"><AiJobDemo labels={t.labels} core={t.core} jobs={t.jobs} t={t.demo} /></div>
      </div>
    </section>
  )
}
