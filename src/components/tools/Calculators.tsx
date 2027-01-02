'use client'

import Link from 'next/link'
import { useState } from 'react'
import { draftToContact, toolUsed } from '@/lib/tools/client'

type Cur = 'KRW' | 'USD'
const money = (n: number, c: Cur, locale: string) => (!isFinite(n) ? '–' : c === 'KRW' ? `${Math.round(n).toLocaleString(locale === 'ko' ? 'ko-KR' : 'en-US')}${locale === 'ko' ? '원' : ' KRW'}` : `$${n.toLocaleString('en-US', { maximumFractionDigits: n < 100 ? 2 : 0 })}`)
const num = (s: string) => { const n = parseFloat(s.replace(/[^\d.]/g, '')); return isFinite(n) ? n : 0 }

function Num({ label, value, onChange, unit, hint }: { label: string; value: string; onChange: (v: string) => void; unit?: string; hint?: string }) {
  return (
    <label className="block">
      <span className="tl-label">{label}</span>
      <span className="relative mt-2 block">
        <input inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ''))} onBlur={(e) => { const n = num(e.target.value); onChange(n ? n.toLocaleString('en-US') : '') }} className="zl-field tl-input !mt-0 tabular-nums" style={{ paddingRight: unit ? '3.5rem' : undefined }} />
        {unit && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[15px] text-ash">{unit}</span>}
      </span>
      {hint && <span className="mt-2 block text-[13px] leading-[1.5] text-ash [word-break:keep-all]">{hint}</span>}
    </label>
  )
}
const Stat = ({ label, value, big, note }: { label: string; value: string; big?: boolean; note?: string }) => (
  <div className="border-b border-hairline py-5">
    <p className="text-[15px] text-ash [word-break:keep-all]">{label}</p>
    <p className={`mt-1 font-display tabular-nums tracking-luxury text-ink ${big ? 'text-display-lg' : 'text-display-sm'}`}>{value}</p>
    {note && <p className="mt-1 text-[13px] leading-[1.5] text-ash [word-break:keep-all]">{note}</p>}
  </div>
)
const CurPick = ({ cur, set }: { cur: Cur; set: (c: Cur) => void }) => (
  <span className="flex gap-2">{(['KRW', 'USD'] as Cur[]).map((c) => <button key={c} type="button" className="zl-chip" aria-pressed={cur === c} onClick={() => set(c)}>{c === 'KRW' ? '₩' : '$'}</button>)}</span>
)

const P = {
  ko: {
    example: '예시 숫자입니다. 우리 병원 숫자로 바꿔 보세요.', spend: '한 달 광고비', inq: '한 달 문의 수', inqHint: '전화, 카카오톡, 예약, 홈페이지 문의를 모두 더한 수', pat: '새로 오신 환자 수', patHint: '문의 후 실제로 내원한 분', rev: '신환 1명의 평균 첫 진료비 (선택)',
    unitInq: '건', unitPat: '명', cpp: '신환 1명당 광고비', cpi: '문의 1건당 광고비', rate: '문의가 내원으로 이어진 비율', back: '광고비 1 대비 첫 진료 매출', backNote: '첫 진료비만 센 것입니다. 이후 진료는 넣지 않았습니다.',
    what: '문의가 내원으로 더 이어진다면', whatLabel: (r: number) => `문의 100건 중 ${r}건이 내원`, whatOut: (p: string, c: string, d: string) => `같은 광고비로 신환 ${p}명, 1명당 ${c}. 지금보다 ${d} 줄어듭니다.`, whatSame: '지금과 같습니다. 오른쪽으로 움직여 보세요.',
    over: '신환 수가 문의 수보다 많습니다. 숫자를 확인해 주세요.', consult: '이 숫자로 상담하기', funnel: ['문의', '내원'],
    draft: (a: string, b: string, c: string) => `신환 광고비 계산 결과로 문의합니다.\n신환 1명당 광고비: ${a}\n문의 1건당 광고비: ${b}\n문의 중 내원 비율: ${c}\n`,
  },
  en: {
    example: 'These are sample numbers. Replace them with your own.', spend: 'Ad spend for the month', inq: 'Inquiries in the month', inqHint: 'Calls, messages, bookings and website forms together', pat: 'New patients', patHint: 'People who came in after asking', rev: 'Average first-visit fee per new patient (optional)',
    unitInq: '', unitPat: '', cpp: 'Ad cost per new patient', cpi: 'Ad cost per inquiry', rate: 'Inquiries that became visits', back: 'First-visit revenue per 1 of ad spend', backNote: 'Counts the first visit only, not later treatment.',
    what: 'If more inquiries became visits', whatLabel: (r: number) => `${r} of 100 inquiries come in`, whatOut: (p: string, c: string, d: string) => `Same ad spend, ${p} new patients at ${c} each. That is ${d} less than now.`, whatSame: 'Same as now. Move it to the right.',
    over: 'New patients are more than inquiries. Please check the numbers.', consult: 'Talk to us about these numbers', funnel: ['Inquiries', 'Visits'],
    draft: (a: string, b: string, c: string) => `I used your cost per new patient calculator.\nAd cost per new patient: ${a}\nAd cost per inquiry: ${b}\nInquiries that became visits: ${c}\n`,
  },
}

export function PatientCost({ locale }: { locale: 'en' | 'ko' }) {
  const t = P[locale]
  const [cur, setCur] = useState<Cur>(locale === 'ko' ? 'KRW' : 'USD')
  const ex = (c: Cur) => (c === 'KRW' ? { spend: '3,000,000', inq: '60', pat: '20', rev: '' } : { spend: '3,000', inq: '60', pat: '20', rev: '' })
  const [v, setV] = useState(ex(cur))
  const [touched, setTouched] = useState(false)
  const [lift, setLift] = useState<number | null>(null)
  const set = (k: keyof typeof v) => (x: string) => { setV((s) => ({ ...s, [k]: x })); setTouched(true); setLift(null); toolUsed('patient') }
  const spend = num(v.spend), inq = num(v.inq), pat = num(v.pat), rev = num(v.rev)
  const rate = inq ? Math.min(100, Math.round((pat / inq) * 100)) : 0
  const r2 = Math.max(rate, lift ?? rate)
  const pat2 = (inq * r2) / 100, cpp = pat ? spend / pat : NaN, cpp2 = pat2 ? spend / pat2 : NaN
  const m = (n: number) => money(n, cur, locale)
  const pct = `${rate}%`
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="mb-6 flex items-center justify-between gap-4"><p className="text-[13px] leading-[1.5] text-ash [word-break:keep-all]">{touched ? '' : t.example}</p><CurPick cur={cur} set={(c) => { setCur(c); if (!touched) setV(ex(c)) }} /></div>
        <div className="grid gap-6">
          <Num label={t.spend} value={v.spend} onChange={set('spend')} unit={cur === 'KRW' ? '₩' : '$'} />
          <Num label={t.inq} value={v.inq} onChange={set('inq')} unit={t.unitInq} hint={t.inqHint} />
          <Num label={t.pat} value={v.pat} onChange={set('pat')} unit={t.unitPat} hint={t.patHint} />
          <Num label={t.rev} value={v.rev} onChange={set('rev')} unit={cur === 'KRW' ? '₩' : '$'} />
        </div>
      </div>
      <div className="min-w-0 lg:col-span-7" aria-live="polite">
        <Stat big label={t.cpp} value={m(cpp)} />
        <div className="grid gap-x-12 sm:grid-cols-2">
          <Stat label={t.cpi} value={m(inq ? spend / inq : NaN)} />
          <Stat label={t.rate} value={inq ? pct : '–'} />
        </div>
        {rev > 0 && spend > 0 && <Stat label={t.back} value={`${((pat * rev) / spend).toFixed(1)}`} note={t.backNote} />}
        {pat > inq && <p className="mt-4 text-[15px] text-[#FF8A80]">{t.over}</p>}
        <div className="mt-8" aria-hidden>
          {[[t.funnel[0], inq, 100], [t.funnel[1], pat2, r2]].map(([name, n, w]) => (
            <div key={name as string} className="mb-3 flex items-center gap-4 text-[15px]"><span className="w-12 shrink-0 text-ash">{name}</span><span className="tl-bar"><i style={{ width: `${inq ? w : 0}%` }} /></span><span className="w-14 shrink-0 text-right tabular-nums text-ink">{(Math.round((n as number) * 10) / 10).toLocaleString()}</span></div>
          ))}
        </div>
        {inq > 0 && pat > 0 && rate < 100 && (
          <div className="mt-8">
            <label htmlFor="pc-lift" className="text-[19px] font-semibold tracking-[-0.02em] text-ink [word-break:keep-all]">{t.what}</label>
            <input id="pc-lift" type="range" min={rate} max={100} step={1} value={r2} onChange={(e) => { setLift(+e.target.value); toolUsed('patient') }} className="tl-range mt-4" aria-valuetext={t.whatLabel(r2)} />
            <p className="mt-2 text-[15px] tabular-nums text-graphite">{t.whatLabel(r2)}</p>
            <p className="mt-2 text-body-lg text-ink [word-break:keep-all]">{r2 > rate ? t.whatOut((Math.round(pat2 * 10) / 10).toLocaleString(), m(cpp2), m(cpp - cpp2)) : t.whatSame}</p>
          </div>
        )}
        <Link href={`${locale === 'ko' ? '/ko' : ''}/contact`} onClick={() => draftToContact(t.draft(m(cpp), m(inq ? spend / inq : NaN), pct))} className="btn-ink mt-9">{t.consult}<span className="arrow">→</span></Link>
      </div>
    </div>
  )
}

const K = {
  ko: {
    example: '예시 숫자입니다. 우리 일에 맞게 바꿔 보세요.', task: '하는 일', min: '한 번에 (분)', times: '일주일에 (번)', people: '사람 수', wage: '한 사람의 시급', add: '일 추가', remove: '빼기', names: ['문의 답변', '예약 확인', '문서 작성', '이메일', '재고 확인', '회계 정리', '보고서'],
    hours: '1년에 쓰는 시간', cost: '1년 비용', unitH: '시간', share: '이 가운데 줄어든다고 보는 비율 (직접 정하는 가정)', saved: (h: string, c: string) => `가정대로라면 1년에 ${h}시간, ${c}를 다른 일에 쓸 수 있습니다.`, zero: '비율을 움직여 보세요.',
    top: (n: string) => `가장 시간이 많이 드는 일: ${n}`, consult: '이 일을 AI로 줄일 수 있는지 물어보기',
    draft: (rows: string[], h: string) => `반복 업무 비용 계산 결과로 문의합니다.\n${rows.join('\n')}\n1년 합계: ${h}시간\nAI로 줄일 수 있는지 궁금합니다.\n`, row: (n: string, m: number, x: number, p: number) => `- ${n}: ${m}분, 주 ${x}번, ${p}명`,
  },
  en: {
    example: 'These are sample numbers. Change them to match your work.', task: 'Task', min: 'Minutes each time', times: 'Times a week', people: 'People', wage: 'Hourly pay per person', add: 'Add a task', remove: 'Remove', names: ['Answering inquiries', 'Confirming bookings', 'Writing documents', 'Email', 'Stock checks', 'Bookkeeping', 'Reports'],
    hours: 'Hours in a year', cost: 'Cost in a year', unitH: ' hours', share: 'Share you expect to save (your own assumption)', saved: (h: string, c: string) => `On that assumption, ${h} hours and ${c} a year go to other work.`, zero: 'Move the slider.',
    top: (n: string) => `Takes the most time: ${n}`, consult: 'Ask whether AI can take this over',
    draft: (rows: string[], h: string) => `I used your repeated task calculator.\n${rows.join('\n')}\nTotal in a year: ${h} hours\nCan AI reduce this?\n`, row: (n: string, m: number, x: number, p: number) => `- ${n}: ${m} min, ${x} times a week, ${p} people`,
  },
}
type Row = { name: string; min: string; times: string; people: string }

export function TaskCost({ locale }: { locale: 'en' | 'ko' }) {
  const t = K[locale]
  const [cur, setCur] = useState<Cur>(locale === 'ko' ? 'KRW' : 'USD')
  const [rows, setRows] = useState<Row[]>([{ name: t.names[0], min: '10', times: '40', people: '1' }])
  const [wage, setWage] = useState(cur === 'KRW' ? '20,000' : '25')
  const [share, setShare] = useState(0)
  const [touched, setTouched] = useState(false)
  const touch = () => { setTouched(true); toolUsed('task') }
  const edit = (i: number, k: keyof Row, x: string) => { setRows((r) => r.map((row, j) => (j === i ? { ...row, [k]: x } : row))); touch() }
  const hrs = rows.map((r) => (num(r.min) * num(r.times) * Math.max(1, num(r.people)) * 52) / 60)
  const total = hrs.reduce((a, b) => a + b, 0), cost = total * num(wage)
  const top = hrs.indexOf(Math.max(...hrs))
  const h = (n: number) => Math.round(n).toLocaleString()
  const free = t.names.filter((n) => !rows.some((r) => r.name === n))
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <div className="mb-6 flex items-center justify-between gap-4"><p className="text-[13px] leading-[1.5] text-ash [word-break:keep-all]">{touched ? '' : t.example}</p><CurPick cur={cur} set={(c) => { setCur(c); if (!touched) setWage(c === 'KRW' ? '20,000' : '25') }} /></div>
        <ul>
          {rows.map((r, i) => (
            <li key={i} className="border-b border-hairline py-5">
              <div className="flex items-end gap-3">
                <label className="block min-w-0 flex-1"><span className="tl-label">{t.task}</span><input value={r.name} onChange={(e) => edit(i, 'name', e.target.value)} className="zl-field tl-input" /></label>
                {rows.length > 1 && <button type="button" className="btn-ghost shrink-0" onClick={() => setRows((x) => x.filter((_, j) => j !== i))}>{t.remove}</button>}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <Num label={t.min} value={r.min} onChange={(x) => edit(i, 'min', x)} /><Num label={t.times} value={r.times} onChange={(x) => edit(i, 'times', x)} /><Num label={t.people} value={r.people} onChange={(x) => edit(i, 'people', x)} />
              </div>
              <div className="mt-4 flex items-center gap-4 text-[15px]" aria-hidden><span className="tl-bar"><i style={{ width: `${total ? (hrs[i] / Math.max(...hrs)) * 100 : 0}%` }} /></span><span className="w-24 shrink-0 text-right tabular-nums text-ink">{h(hrs[i])}{t.unitH}</span></div>
            </li>
          ))}
        </ul>
        {rows.length < 5 && free.length > 0 && (
          <div className="mt-5"><p className="tl-label">{t.add}</p><div className="mt-2 flex flex-wrap gap-2">{free.map((n) => <button key={n} type="button" className="zl-chip" onClick={() => { setRows((r) => [...r, { name: n, min: '', times: '', people: '1' }]); touch() }}>+ {n}</button>)}</div></div>
        )}
        <div className="mt-8 max-w-[16rem]"><Num label={t.wage} value={wage} onChange={(x) => { setWage(x); touch() }} unit={cur === 'KRW' ? '₩' : '$'} /></div>
      </div>
      <div className="min-w-0 lg:col-span-5" aria-live="polite">
        <div className="lg:sticky lg:top-24">
          <Stat big label={t.hours} value={`${h(total)}${t.unitH}`} note={rows.length > 1 && total > 0 ? t.top(rows[top].name) : undefined} />
          <Stat label={t.cost} value={money(cost, cur, locale)} />
          <div className="mt-8">
            <label htmlFor="tc-share" className="text-[15px] text-graphite [word-break:keep-all]">{t.share}</label>
            <input id="tc-share" type="range" min={0} max={90} step={5} value={share} onChange={(e) => { setShare(+e.target.value); toolUsed('task') }} className="tl-range mt-4" aria-valuetext={`${share}%`} />
            <p className="mt-2 text-[15px] tabular-nums text-graphite">{share}%</p>
            <p className="mt-2 text-body-lg text-ink [word-break:keep-all]">{share > 0 ? t.saved(h((total * share) / 100), money((cost * share) / 100, cur, locale)) : t.zero}</p>
          </div>
          <Link href={`${locale === 'ko' ? '/ko' : ''}/contact`} onClick={() => draftToContact(t.draft(rows.map((r) => t.row(r.name, num(r.min), num(r.times), Math.max(1, num(r.people)))), h(total)))} className="btn-ink mt-9">{t.consult}<span className="arrow">→</span></Link>
        </div>
      </div>
    </div>
  )
}
