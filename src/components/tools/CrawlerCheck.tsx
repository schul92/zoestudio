'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import CheckForm from '@/components/sitecheck/CheckForm'
import { BOTS, type BotKind, type CrawlerResult } from '@/lib/siteCheck/crawlers'
import { SITE_CHECK } from '@/data/siteCheck'
import { copyText, draftToContact, lastSite, toolUsed } from '@/lib/tools/client'

const T = {
  ko: {
    kinds: { search: ['검색에 나오는 데 필요한 로봇', '막혀 있으면 그 검색에 나오기 어렵습니다.'], train: ['AI 학습용 로봇', '막아도 검색 노출과는 별개입니다. 병원이 정하면 됩니다.'], user: ['사용자가 직접 열 때 오는 로봇', 'robots.txt를 따르지 않을 수 있어 참고로만 보세요.'] } as Record<BotKind, [string, string]>,
    ok: '들어올 수 있음', no: '막혀 있음', named: '이름을 직접 적음', byDefault: '기본 규칙',
    good: '검색에 필요한 로봇 6가지가 모두 들어올 수 있습니다.', bad: (n: string[]) => `검색에 필요한 로봇 ${n.length}가지가 막혀 있습니다: ${n.join(', ')}`,
    facts: { robots: ['robots.txt 파일', '있음', '없음 (모든 로봇 허용으로 봄)'], sitemap: ['사이트맵 주소 안내', '있음', '없음'], llms: ['llms.txt (AI용 소개 파일, 제안 단계)', '있음', '없음'], noindex: ['첫 화면 검색 제외 표시(noindex)', '있음. 검색 결과에서 빠질 수 있습니다', '없음'] },
    wall: '첫 화면이 자동 접속을 막는 보안 화면을 보냈습니다. 로봇도 같은 화면을 받을 수 있습니다.',
    snippet: 'robots.txt에 넣을 문장', presets: ['검색은 허용, AI 학습은 차단', '모두 허용'], copy: '복사', copied: '복사했습니다',
    snippetNote: '이름을 따로 적은 로봇은 * 규칙을 따르지 않습니다. 이미 막아 둔 폴더가 있으면 같은 줄을 각 로봇 아래에도 적어 주세요.',
    consult: '대신 설정 맡기기', draft: (h: string, n: string[]) => `AI 검색 로봇 확인 결과로 문의합니다.\n주소: ${h}\n${n.length ? `막힌 검색 로봇: ${n.join(', ')}` : '검색 로봇은 모두 허용되어 있습니다.'}\n`,
    fromCheck: (h: string) => `방금 점검한 ${h}로 확인했습니다.`, moved: (a: string, b: string) => `${a}는 ${b}로 넘어갑니다. 로봇이 도착하는 ${b}의 파일을 읽었습니다.`, full: '홈페이지 전체 점검하기',
  },
  en: {
    kinds: { search: ['Crawlers you need for search', 'If one is blocked, you are unlikely to appear in that search.'], train: ['Crawlers for AI training', 'Blocking these is separate from search. It is your choice.'], user: ['Fetchers sent when a user asks', 'They may not follow robots.txt, so treat this as a guide.'] } as Record<BotKind, [string, string]>,
    ok: 'May enter', no: 'Blocked', named: 'Named in the file', byDefault: 'Default rule',
    good: 'All six crawlers you need for search may enter.', bad: (n: string[]) => `${n.length} search crawler${n.length > 1 ? 's are' : ' is'} blocked: ${n.join(', ')}`,
    facts: { robots: ['robots.txt file', 'Found', 'None (all crawlers allowed)'], sitemap: ['Sitemap address listed', 'Yes', 'No'], llms: ['llms.txt (intro file for AI, still a proposal)', 'Found', 'None'], noindex: ['Home page marked noindex', 'Yes. It can drop out of search results', 'No'] },
    wall: 'The home page answered with a security screen that stops automatic visits. Crawlers may get the same screen.',
    snippet: 'Lines for your robots.txt', presets: ['Allow search, block AI training', 'Allow everything'], copy: 'Copy', copied: 'Copied',
    snippetNote: 'A crawler that is named does not follow the * rules. If you already block some folders, repeat those lines under each crawler.',
    consult: 'Have us set it up', draft: (h: string, n: string[]) => `I used your AI crawler check.\nAddress: ${h}\n${n.length ? `Blocked search crawlers: ${n.join(', ')}` : 'All search crawlers are allowed.'}\n`,
    fromCheck: (h: string) => `Checked ${h}, the site you just tested.`, moved: (a: string, b: string) => `${a} forwards to ${b}. We read the files on ${b}, where crawlers end up.`, full: 'Run the full website check',
  },
}
const SNIPPETS = [
  ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot'].map((b) => `User-agent: ${b}\nDisallow: /`).concat(['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'].map((b) => `User-agent: ${b}\nAllow: /`)).join('\n\n'),
  'User-agent: *\nAllow: /',
]

export default function CrawlerCheck({ locale }: { locale: 'en' | 'ko' }) {
  const t = T[locale], err = SITE_CHECK[locale].errors
  const [url, setUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [r, setR] = useState<CrawlerResult | null>(null)
  const [hint, setHint] = useState('')
  const [preset, setPreset] = useState(0)
  const [copied, setCopied] = useState(false)
  const turn = useRef(0)

  const check = useCallback(async (raw: string) => {
    const q = raw.trim()
    if (!q) return
    const me = ++turn.current
    setUrl(q); setBusy(true); setMsg('')
    let code = 'other'
    try {
      const res = await fetch('/api/crawler-check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: q }) })
      const d = await res.json()
      if (me !== turn.current) return
      if (res.ok) { setR(d); setBusy(false); toolUsed('crawler'); return }
      code = String(d?.error || 'other')
    } catch { /* offline */ }
    if (me !== turn.current) return
    setR(null); setBusy(false); setMsg(err[code] ?? err.other)
  }, [err])

  useEffect(() => {
    const w = window as unknown as { __zlu?: string }
    const u = w.__zlu
    delete w.__zlu
    const s = lastSite()
    if (u) check(u)
    else if (s?.host) { setHint(s.host); check(s.host) }
  }, [check])

  const blocked = r ? BOTS.filter((b) => b.kind === 'search' && r.bots[b.token]?.blocked).map((b) => b.token) : []
  const p = locale === 'ko' ? '/ko' : ''

  return (
    <div>
      <div className="max-w-xl" data-busy={busy ? '' : undefined}>
        <CheckForm locale={locale} id="crawler-url" value={url} onChange={setUrl} onSubmit={() => { setHint(''); check(url) }} busy={busy} />
        <div aria-live="polite">{msg && <p className="mt-4 text-[15px] leading-[1.6] text-[#FF8A80] [word-break:keep-all]">{msg}</p>}</div>
      </div>

      <div aria-live="polite" aria-busy={busy}>
        {r && (
          <div key={r.host} className="mt-12" style={{ opacity: busy ? 0.4 : 1 }}>
            <p className="break-all text-[15px] text-ash">{hint && (hint === r.host || hint === r.movedFrom) ? t.fromCheck(hint) : r.host}</p>
            <p className="mt-3 max-w-3xl font-display text-display-sm tracking-luxury text-ink [word-break:keep-all]">{blocked.length ? t.bad(blocked) : t.good}</p>
            {r.movedFrom && <p className="mt-4 max-w-3xl break-words text-[15px] leading-[1.6] text-[#FFE2A0] [word-break:keep-all]">{t.moved(r.movedFrom, r.host)}</p>}
            {r.wall && <p className="mt-4 max-w-3xl text-[15px] leading-[1.6] text-[#FF8A80] [word-break:keep-all]">{t.wall}</p>}

            <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
              {(['search', 'train', 'user'] as BotKind[]).map((kind, gi) => (
                <div key={kind} className={kind === 'search' ? 'lg:row-span-2' : ''}>
                  <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-ink [word-break:keep-all]">{t.kinds[kind][0]}</h2>
                  <p className="mt-1 text-[15px] text-ash [word-break:keep-all]">{t.kinds[kind][1]}</p>
                  <ul className="mt-3">
                    {BOTS.filter((b) => b.kind === kind).map((b, i) => {
                      const a = r.bots[b.token]
                      return (
                        <li key={b.token} className="sc-row !py-4" style={{ ['--i' as string]: gi * 4 + i }}>
                          <span className="sc-mark" data-s={a.blocked ? 'no' : 'ok'}><svg viewBox="0 0 20 20" aria-hidden width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{a.blocked ? <path d="M6 6l8 8M14 6l-8 8" /> : <path d="M4.5 10.5l3.6 3.6 7.4-8.2" />}</svg></span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-5">
                              <p className="text-[17px] font-semibold tracking-[-0.02em] text-ink">{b.token} <span className="ml-1 text-[13px] font-normal text-ash">{b.owner}</span></p>
                              <p className={`text-[13px] ${a.blocked ? 'text-[#FF8A80]' : 'text-ash'}`}>{a.blocked ? t.no : t.ok} · {a.named ? t.named : t.byDefault}</p>
                            </div>
                            <p className="mt-1 text-[15px] leading-[1.6] text-graphite [word-break:keep-all]">{b[locale]}</p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <dl className="mt-12 grid gap-x-16 md:grid-cols-2">
              {([['robots', r.robots === 'found'], ['sitemap', r.sitemap], ['llms', r.llms], ['noindex', r.noindex]] as const).map(([k, on]) => (
                <div key={k} className="flex items-baseline justify-between gap-5 border-b border-hairline py-3 text-[15px]">
                  <dt className="text-graphite [word-break:keep-all]">{t.facts[k][0]}</dt>
                  <dd className={`text-right [word-break:keep-all] ${k === 'noindex' && on ? 'text-[#FF8A80]' : on ? 'font-semibold text-ink' : 'text-ash'}`}>{t.facts[k][on ? 1 : 2]}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 className="font-display text-display-sm tracking-luxury text-ink [word-break:keep-all]">{t.snippet}</h2>
                <div className="mt-5 flex flex-wrap gap-2">{t.presets.map((x, i) => <button key={x} type="button" className="zl-chip" aria-pressed={preset === i} onClick={() => { setPreset(i); setCopied(false) }}>{x}</button>)}</div>
                <p className="mt-5 text-[15px] leading-[1.65] text-ash [word-break:keep-all]">{t.snippetNote}</p>
              </div>
              <div className="lg:col-span-7">
                <pre className="tl-panel tl-code">{SNIPPETS[preset]}</pre>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button type="button" className="btn-ink" onClick={async () => setCopied(await copyText(SNIPPETS[preset]))}>{copied ? t.copied : t.copy}</button>
                  <Link href={`${p}/contact`} onClick={() => draftToContact(t.draft(r.host, blocked))} className="btn-ghost">{t.consult} ›</Link>
                  <Link href={`${p}/audit?u=${encodeURIComponent(r.host)}`} className="btn-ghost">{t.full} ›</Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
