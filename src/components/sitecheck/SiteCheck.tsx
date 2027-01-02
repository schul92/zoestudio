'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import CheckForm from './CheckForm'
import StudyDots from './StudyDots'
import { EXTRA, FOUND, PASS, PRIORITY, SITE_CHECK } from '@/data/siteCheck'
import { BASICS, type CheckId, type SiteResult, type State } from '@/lib/siteCheck/types'
import { draftToContact, saveSite } from '@/lib/tools/client'
import { HUB, TOOL, toolHref, type ToolId } from '@/data/tools'
import { trackGAEvent } from '@/utils/analytics'

/** A missing check that one of our other tools fixes or explains. */
const FIX_TOOL: Partial<Record<CheckId, ToolId>> = { jsonld: 'schema', clinic: 'schema', aibot: 'crawler' }

const Mark = ({ s, t }: { s: State; t: { ok: string; missing: string } }) => (
  <span className="sc-mark" data-s={s}>
    <svg viewBox="0 0 20 20" aria-hidden width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{s === 'ok' ? <path d="M4.5 10.5l3.6 3.6 7.4-8.2" /> : <path d="M6 6l8 8M14 6l-8 8" />}</svg>
    <span className="sr-only">{s === 'ok' ? t.ok : t.missing}</span>
  </span>
)

export default function SiteCheck({ locale }: { locale: 'en' | 'ko' }) {
  const t = SITE_CHECK[locale]
  const p = locale === 'ko' ? '/ko' : ''
  const [url, setUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [r, setR] = useState<SiteResult | null>(null)
  const [copied, setCopied] = useState(false)
  const out = useRef<HTMLDivElement>(null)
  const turn = useRef(0)

  const check = useCallback(async (raw: string, scroll = true) => {
    const q = raw.trim()
    if (!q) return
    const me = ++turn.current
    setUrl(q); setBusy(true); setErr(''); setCopied(false)
    let code = 'other'
    try {
      const res = await fetch('/api/audit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: q }) })
      const d = await res.json()
      if (me !== turn.current) return
      if (res.ok) {
        setR(d); setBusy(false)
        saveSite({ host: d.host, url: d.url, name: d.facts.name, phone: d.facts.phone, address: d.facts.address })
        trackGAEvent('site_check_complete', { category: 'tool', value: d.basics })
        if (scroll) requestAnimationFrame(() => out.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }))
        return
      }
      code = String(d?.error || 'other')
    } catch { /* offline or cut off */ }
    if (me !== turn.current) return
    setR(null); setBusy(false); setErr(t.errors[code] ?? t.errors.other)
  }, [t])

  // A shared link, or the box on the home page, arrives with ?u=address. The head script (lib/analyticsBoot) has
  // already taken it out of the URL so that analytics never records which website somebody checked.
  useEffect(() => {
    const w = window as unknown as { __zlu?: string }
    const u = w.__zlu
    delete w.__zlu
    if (u) check(u)
  }, [check])

  const missing = r ? PRIORITY.filter((k) => r.checks[k] !== 'ok') : []
  const why = (k: CheckId) => (k === 'https' && r?.httpsNote === 'cert' ? t.httpsCert : k === 'https' && r?.httpsNote === 'no-redirect' ? t.httpsNoRedirect : t.rows[k].no)

  const share = async () => {
    const link = `${location.origin}${p}/audit?u=${encodeURIComponent(r!.host)}`
    trackGAEvent('site_check_share', { category: 'tool' })
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: `${r!.host} · ${t.crumb[1]}`, url: link }) } catch { /* closed the sheet */ } return }
    try { await navigator.clipboard.writeText(link); setCopied(true) } catch { prompt(t.share, link) }
  }
  const consult = () => {
    trackGAEvent('site_check_contact', { category: 'tool' })
    draftToContact(t.draft(r!.host, missing.map((k) => t.rows[k].todo)))
  }
  const toolLink = (k: CheckId) => (r!.checks[k] !== 'ok' && FIX_TOOL[k] ? <Link href={toolHref(locale, FIX_TOOL[k]!)} className="btn-ghost !min-h-0 !px-0 !py-1">{TOOL[FIX_TOOL[k]!][locale].name} ›</Link> : null)

  const row = (k: CheckId, i: number) => {
    const s = r!.checks[k], pass = PASS[k]
    return (
      <li key={k} className="sc-row" style={{ ['--i' as string]: i }}>
        <Mark s={s} t={t} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-5">
            <p className="text-[17px] font-semibold tracking-[-0.02em] text-ink [word-break:keep-all]">{t.rows[k].label}</p>
            {pass && <p className="text-[13px] tabular-nums text-ash">{t.of(pass.pct)}</p>}
          </div>
          {s !== 'ok' && why(k) && <p className="mt-1 text-[15px] leading-[1.6] text-graphite [word-break:keep-all]">{why(k)}</p>}
          {toolLink(k)}
          {pass && <div className="sc-bar" aria-hidden><i style={{ width: `${pass.pct}%` }} /></div>}
        </div>
      </li>
    )
  }
  const h2 = 'font-display text-display-sm tracking-luxury text-ink [word-break:keep-all]'
  const facts = r ? ([['name', r.facts.name], ['phone', r.facts.phone], ['address', r.facts.address], ['hours', r.facts.hours === 'schema' ? t.facts.schema : r.facts.hours]] as const) : []

  return (
    <>
      <section className="container-edge pt-28 md:pt-36 pb-16 md:pb-20">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-ash">
          <Link href={p || '/'} className="hover:text-ink">{t.crumb[0]}</Link><span className="opacity-50">/</span><span className="text-ink">{t.crumb[1]}</span>
        </nav>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h1 className="font-display text-display-lg tracking-luxury text-ink text-balance [word-break:keep-all]"><span className="block">{t.h1[0]}</span><span className="block">{t.h1[1]}</span></h1>
            <p className="mt-6 max-w-xl text-body-lg text-graphite [word-break:keep-all]">{t.lead}</p>
            <div className="mt-8 max-w-xl" data-busy={busy ? '' : undefined}>
              <CheckForm locale={locale} id="audit-url" value={url} onChange={setUrl} onSubmit={() => check(url)} busy={busy} />
              <div aria-live="polite">{err && <p className="mt-4 text-[15px] leading-[1.6] text-[#FF8A80] [word-break:keep-all]">{err}</p>}</div>
              <button type="button" disabled={busy} onClick={() => check('www.zoelumos.com')} className="btn-ghost mt-2">{t.own} ›</button>
            </div>
          </div>
          <div className="lg:col-span-6"><StudyDots locale={locale} /></div>
        </div>
      </section>

      <div ref={out} className="scroll-mt-16" aria-live="polite" aria-busy={busy}>
        {r && (
          <section key={r.url} className="border-t border-hairline" aria-label={r.host} style={{ opacity: busy ? 0.4 : 1 }}>
            <div className="container-edge py-16 md:py-20">
              <p className="break-all text-[15px] text-ash">{r.host}</p>
              <div className="mt-4 grid items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-[17px] font-semibold text-ink">{t.basicsTitle}</p>
                  <p className="mt-2 font-display text-mega tabular-nums text-ink">{r.basics}<span className="text-ash"> / 6</span></p>
                </div>
                <div className="lg:col-span-7">
                  <div className="sc-bulbs" aria-hidden>{BASICS.map((k, i) => <i key={k} data-on={r.checks[k] === 'ok' ? '' : undefined} style={{ ['--i' as string]: i }} />)}</div>
                  <p className="mt-6 max-w-2xl text-body-lg text-graphite [word-break:keep-all]">{t.verdict(r.basics)}</p>
                  {!r.clinicLike && <p className="mt-2 max-w-2xl text-[15px] text-ash [word-break:keep-all]">{t.ref}</p>}
                </div>
              </div>

              <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
                <div className="min-w-0 lg:col-span-7">
                  <ul>{BASICS.map(row)}</ul>
                  <h2 className={`${h2} mt-14`}>{t.foundTitle}</h2>
                  <ul className="mt-4">{FOUND.map((k, i) => row(k, i + 6))}</ul>
                  <h2 className={`${h2} mt-14`}>{t.extraTitle}</h2>
                  <p className="mt-2 text-[15px] text-ash [word-break:keep-all]">{t.extraNote}</p>
                  <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                    {EXTRA.map((k) => (
                      <li key={k} className="flex items-baseline justify-between gap-4 border-b border-hairline py-3 text-[15px]"><span className="text-graphite [word-break:keep-all]">{t.rows[k].label}</span><span className={r.checks[k] === 'ok' ? 'font-semibold text-ink' : 'text-ash'}>{r.checks[k] === 'ok' ? t.ok : t.missing}</span></li>
                    ))}
                  </ul>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <div className="lg:sticky lg:top-24">
                    <h2 className={h2}>{t.aiTitle}</h2>
                    <p className="mt-2 text-[15px] text-ash [word-break:keep-all]">{t.aiNote}</p>
                    <div className="sc-read">
                      <p className="break-words">{r.sample || t.aiEmpty}</p>
                    </div>
                    <dl className="mt-5">
                      {facts.map(([k, v]) => (
                        <div key={k} className="flex items-baseline gap-5 border-b border-hairline py-3 text-[15px]">
                          <dt className="w-[5rem] shrink-0 text-ash">{t.facts[k]}</dt>
                          <dd className={`min-w-0 break-words [word-break:keep-all] ${v ? 'text-ink' : 'text-[#FF8A80]'}`}>{v ?? t.facts.none}</dd>
                        </div>
                      ))}
                    </dl>
                    {r.words.length > 0 && (
                      <div className="mt-10">
                        <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-ink [word-break:keep-all]">{t.wordsTitle}</h2>
                        <ul className="mt-3">{r.words.map((w) => <li key={w.word} className="border-b border-hairline py-3 text-[15px]"><b className="font-semibold text-ink">{w.word}</b><span className="ml-3 break-words text-graphite">{w.context}</span></li>)}</ul>
                        <p className="mt-3 text-[13px] leading-[1.6] text-ash [word-break:keep-all]">{t.wordsNote}</p>
                        <Link href={toolHref(locale, 'ad')} className="btn-ghost !px-0">{TOOL.ad[locale].name} ›</Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-16 border-t border-hairline pt-12">
                {missing.length > 0 && <h2 className={h2}>{t.fixTitle}</h2>}
                {missing.length ? (
                  <ol className="mt-6 grid gap-x-12 gap-y-7 md:grid-cols-3">
                    {missing.slice(0, 3).map((k) => <li key={k}><p className="text-[17px] font-semibold tracking-[-0.02em] text-ink [word-break:keep-all]">{t.rows[k].todo}</p><p className="mt-2 text-[15px] leading-[1.65] text-graphite [word-break:keep-all]">{t.rows[k].fix}</p>{toolLink(k)}</li>)}
                  </ol>
                ) : <p className="max-w-2xl text-body-lg text-graphite [word-break:keep-all]">{t.fixNone}</p>}
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href={`${p}/contact`} onClick={consult} className="btn-ink">{t.consult}<span className="arrow">→</span></Link>
                  <button type="button" onClick={share} className="btn-ghost">{copied ? t.shared : t.share}</button>
                  <a href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(r.url)}`} target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.speed} ↗</a>
                  <button type="button" className="btn-ghost" onClick={() => { setUrl(''); const i = document.getElementById('audit-url'); i?.scrollIntoView({ block: 'center' }); i?.focus({ preventScroll: true }) }}>{t.again}</button>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      <section className="border-t border-hairline">
        <div className="container-edge grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className={h2}>{t.howTitle}</h2>
            <p className="mt-5 leading-[1.75] text-graphite [word-break:keep-all]">{t.how}</p>
            <p className="mt-3 flex flex-wrap gap-x-7"><Link href={`${p}/korean-dental-website-study-2026`} className="btn-ghost">{t.studyLink} ›</Link><Link href={`${p}/tools`} className="btn-ghost">{HUB[locale].all} ›</Link></p>
          </div>
          <div className="lg:col-span-7">
            <h2 className={h2}>{t.faqTitle}</h2>
            <dl className="mt-4">{t.faq.map(([q, a]) => <div key={q} className="border-b border-hairline py-5"><dt className="text-[17px] font-semibold tracking-[-0.02em] text-ink [word-break:keep-all]">{q}</dt><dd className="mt-2 leading-[1.7] text-graphite [word-break:keep-all]">{a}</dd></div>)}</dl>
          </div>
        </div>
      </section>
    </>
  )
}
