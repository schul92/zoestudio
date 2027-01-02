'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { LAW_URL, RULES, findHits, type RuleId } from '@/lib/tools/adRules'
import { draftToContact, toolUsed } from '@/lib/tools/client'

const SAMPLE = `○○치과 오픈 이벤트! 임플란트 전문 병원에서 국내 최고 의료진이 통증 없는 시술을 약속합니다.
타 병원보다 저렴한 가격, 선착순 50% 할인. 100% 만족 보장, 부작용 없는 시술.
실제 환자 치료 후기를 확인하세요. 2026 고객만족 브랜드 대상 수상.`

const T = {
  ko: {
    input: '확인할 글', placeholder: '광고 문구, 블로그 글, 홈페이지 소개 글을 붙여 넣으세요.', sample: '예시 글로 해보기', clear: '지우기', sampleNote: '예시는 설명을 위해 지어낸 글입니다.',
    result: '표시된 글', empty: '글을 넣으면 여기에 표시됩니다.',
    count: (n: number, k: number) => `다시 볼 표현 ${n}곳, ${k}가지 유형`, none: '표시할 표현을 찾지 못했습니다. 사진과 글 전체의 흐름은 직접 확인해 주세요.',
    all: '전체', item: (n: number[]) => `의료법 제56조 제2항 제${n.join('호 · 제')}호`, tryLabel: '이렇게 바꿔 보세요', law: '법 조문 보기', private: '글은 이 브라우저 안에서만 확인합니다.',
    consult: '문구 검토 맡기기', draft: (labels: string[]) => `의료광고 문구 점검을 해봤습니다.\n다시 볼 유형: ${labels.join(', ')}\n문구 검토를 문의합니다.\n`,
  },
  en: {
    input: 'Copy to check (Korean)', placeholder: 'Paste Korean ad copy, a blog post or website text.', sample: 'Try a sample', clear: 'Clear', sampleNote: 'The sample is made up for this demo.',
    result: 'Marked text', empty: 'Your text appears here with marks.',
    count: (n: number, k: number) => `${n} places to read again, ${k} kinds`, none: 'Nothing was marked. Please still check the photos and the text as a whole.',
    all: 'All', item: (n: number[]) => `Medical Service Act Art. 56(2), item ${n.join(' and ')}`, tryLabel: 'Try this', law: 'Read the law', private: 'The text is checked in this browser only.',
    consult: 'Ask us to review the copy', draft: (labels: string[]) => `I used your Korean medical ad checker.\nKinds to read again: ${labels.join(', ')}\nI would like a copy review.\n`,
  },
}

export default function AdChecker({ locale }: { locale: 'en' | 'ko' }) {
  const t = T[locale]
  const [text, setText] = useState('')
  const [only, setOnly] = useState<RuleId | null>(null)
  const hits = useMemo(() => findHits(text), [text])
  const found = RULES.filter((r) => hits.some((h) => h.rule === r.id))
  const show = only && found.some((r) => r.id === only) ? only : null
  useEffect(() => { if (hits.length) toolUsed('ad') }, [hits.length])

  const parts: React.ReactNode[] = []
  let at = 0
  hits.forEach((h, i) => {
    if (h.start > at) parts.push(text.slice(at, h.start))
    parts.push(<mark key={i} className="tl-mark" data-dim={show && show !== h.rule ? '' : undefined} title={RULES.find((r) => r.id === h.rule)![locale].label}>{text.slice(h.start, h.end)}</mark>)
    at = h.end
  })
  parts.push(text.slice(at))

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="ad-text" className="text-[15px] font-semibold text-ink">{t.input}</label>
            <span className="flex gap-5">
              <button type="button" className="btn-ghost !min-h-0 !py-1" onClick={() => { setText(SAMPLE); setOnly(null) }}>{t.sample}</button>
              {text && <button type="button" className="btn-ghost !min-h-0 !py-1" onClick={() => setText('')}>{t.clear}</button>}
            </span>
          </div>
          <textarea id="ad-text" value={text} onChange={(e) => setText(e.target.value.slice(0, 20000))} placeholder={t.placeholder} lang="ko" spellCheck={false} className="zl-field tl-area mt-3" />
          <p className="mt-3 text-[13px] leading-[1.6] text-ash [word-break:keep-all]">{t.private}{text === SAMPLE ? ` ${t.sampleNote}` : ''}</p>
        </div>
        <div>
          <p className="text-[15px] font-semibold text-ink" aria-live="polite">{text ? (hits.length ? t.count(hits.length, found.length) : t.none) : t.result}</p>
          <div className="tl-panel tl-area mt-3 whitespace-pre-wrap break-words" lang="ko">{text ? parts : <span className="text-ash">{t.empty}</span>}</div>
        </div>
      </div>

      {found.length > 0 && (
        <div className="mt-12">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="zl-chip" aria-pressed={!show} onClick={() => setOnly(null)}>{t.all} {hits.length}</button>
            {found.map((r) => <button key={r.id} type="button" className="zl-chip" aria-pressed={show === r.id} onClick={() => setOnly(show === r.id ? null : r.id)}>{r[locale].label} {hits.filter((h) => h.rule === r.id).length}</button>)}
          </div>
          <ul className="mt-6">
            {found.filter((r) => !show || r.id === show).map((r) => {
              const words = Array.from(new Set(hits.filter((h) => h.rule === r.id).map((h) => h.text)))
              return (
                <li key={r.id} className="grid gap-x-12 gap-y-3 border-b border-hairline py-7 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-[19px] font-semibold tracking-[-0.02em] text-ink [word-break:keep-all]">{r[locale].label}</p>
                    <p className="mt-1 text-[13px] text-ash">{t.item(r.item)}</p>
                    <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[15px] text-[#FFE2A0]" lang="ko">{words.map((w) => <span key={w}>{w}</span>)}</p>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="leading-[1.7] text-graphite [word-break:keep-all]">{r[locale].why}</p>
                    <p className="mt-3 leading-[1.7] text-ink [word-break:keep-all]"><span className="mr-2 text-[13px] text-ash">{t.tryLabel}</span>{r[locale].try}</p>
                    <p className="mt-3 text-[13px] leading-[1.6] text-ash [word-break:keep-all]" lang="ko">{r.law}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={`${locale === 'ko' ? '/ko' : ''}/contact`} onClick={() => draftToContact(t.draft(found.map((r) => r[locale].label)))} className="btn-ink">{t.consult}<span className="arrow">→</span></Link>
            <a href={LAW_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.law} ↗</a>
          </div>
        </div>
      )}
    </div>
  )
}
