'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { copyText, draftToContact, lastSite, toolUsed } from '@/lib/tools/client'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const
const TYPES = ['Dentist', 'MedicalClinic', 'Hospital', 'Physician', 'LocalBusiness'] as const
type Hours = { open: string; close: string }

const T = {
  ko: {
    types: { Dentist: '치과', MedicalClinic: '의원 · 클리닉', Hospital: '병원', Physician: '개인 진료실', LocalBusiness: '병원이 아닌 업체' } as Record<string, string>,
    days: ['월', '화', '수', '목', '금', '토', '일'],
    f: { type: '종류', name: '이름', url: '홈페이지 주소', phone: '전화번호', street: '도로명 주소', city: '시 · 군 · 구', region: '시 · 도 (미국은 주)', zip: '우편번호', country: '나라', image: '대표 사진 주소 (선택)', langs: '진료 가능한 언어 (선택)', same: '다른 공식 페이지 주소 (선택, 한 줄에 하나)', hours: '진료시간' },
    ph: { name: '우리치과의원', url: 'https://ourclinic.com', phone: '+82-2-000-0000', street: '영등포로 130, 2층', city: '영등포구', region: '서울특별시', zip: '07300', image: 'https://ourclinic.com/photo.jpg', langs: 'Korean, English', same: '네이버 플레이스, 인스타그램, 카카오톡 채널 주소' },
    countries: { KR: '한국', US: '미국' }, closed: '쉬는 날은 비워 두세요.', copyDay: '월요일 시간을 평일에 모두 넣기',
    out: '만들어진 정보표', copy: '코드 복사', copied: '복사했습니다', need: '이름과 주소는 꼭 넣어 주세요.', test: '구글 리치 결과 테스트', validator: 'Schema.org 검사기',
    from: (h: string) => `방금 점검한 ${h}에서 찾은 정보로 채웠습니다. 맞는지 확인해 주세요.`,
    consult: '대신 넣어 달라고 하기', draft: (n: string) => `병원 정보표(JSON-LD)를 만들었습니다.\n이름: ${n || '(미입력)'}\n홈페이지에 넣는 작업을 문의합니다.\n`,
  },
  en: {
    types: { Dentist: 'Dental office', MedicalClinic: 'Clinic', Hospital: 'Hospital', Physician: 'Doctor\'s office', LocalBusiness: 'Not a medical business' } as Record<string, string>,
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    f: { type: 'Type', name: 'Name', url: 'Website address', phone: 'Phone', street: 'Street address', city: 'City', region: 'State or province', zip: 'Postal code', country: 'Country', image: 'Main photo address (optional)', langs: 'Languages spoken (optional)', same: 'Other official pages (optional, one per line)', hours: 'Opening hours' },
    ph: { name: 'Our Dental Care', url: 'https://ourclinic.com', phone: '+1-201-000-0000', street: '306 Broad Ave, Suite 2C', city: 'Palisades Park', region: 'NJ', zip: '07650', image: 'https://ourclinic.com/photo.jpg', langs: 'English, Korean', same: 'Google Maps, Instagram or Facebook page address' },
    countries: { KR: 'South Korea', US: 'United States' }, closed: 'Leave closed days empty.', copyDay: 'Use Monday\'s hours for all weekdays',
    out: 'Your structured data', copy: 'Copy the code', copied: 'Copied', need: 'Name and address are required.', test: 'Google Rich Results Test', validator: 'Schema.org validator',
    from: (h: string) => `Filled in from ${h}, the site you just checked. Please confirm each line.`,
    consult: 'Have us add it', draft: (n: string) => `I made clinic structured data (JSON-LD) with your tool.\nName: ${n || '(not entered)'}\nI would like help adding it to the website.\n`,
  },
}

/** Splits one address line into parts when it has a familiar shape. Otherwise everything stays in the street line. */
function splitAddress(a: string) {
  const us = a.match(/^(.*?),?\s+([A-Za-z .'-]+?),?\s+([A-Z]{2})\.?\s+(\d{5})(?:-\d{4})?(?:[, ]+(?:USA|United States))?$/)
  if (us) {
    const street = us[1].replace(/,\s*$/, ''), i = street.lastIndexOf(',')
    return i > 0 ? { street: street.slice(0, i), city: `${street.slice(i + 1).trim()} ${us[2]}`.trim(), region: us[3], zip: us[4], country: 'US' } : { street, city: us[2].trim(), region: us[3], zip: us[4], country: 'US' }
  }
  const kr = a.match(/^([가-힣]+(?:특별시|광역시|특별자치시|특별자치도|도)|서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충북|충남|전북|전남|경북|경남|제주)\s+((?:[가-힣]+시\s+)?[가-힣]+[시군구])\s+(.+)$/)
  if (kr) return { street: kr[3], city: kr[2], region: kr[1], zip: '', country: 'KR' }
  return { street: a, city: '', region: '', zip: '', country: /[가-힣]/.test(a) ? 'KR' : 'US' }
}

export default function SchemaMaker({ locale }: { locale: 'en' | 'ko' }) {
  const t = T[locale]
  const [v, setV] = useState({ type: 'Dentist', name: '', url: '', phone: '', street: '', city: '', region: '', zip: '', country: locale === 'ko' ? 'KR' : 'US', image: '', langs: '', same: '' })
  const [hours, setHours] = useState<Hours[]>(DAYS.map(() => ({ open: '', close: '' })))
  const [from, setFrom] = useState('')
  const [copied, setCopied] = useState(false)
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setV((x) => ({ ...x, [k]: e.target.value })); setCopied(false); toolUsed('schema') }

  useEffect(() => {
    const s = lastSite()
    if (!s?.host || (!s.name && !s.phone && !s.address)) return
    setFrom(s.host)
    setV((x) => ({ ...x, name: s.name ?? '', phone: s.phone ?? '', url: s.url ? new URL(s.url).origin : `https://${s.host}`, ...(s.address ? splitAddress(s.address) : {}) }))
  }, [])

  const code = useMemo(() => {
    const spec: { days: string[]; open: string; close: string }[] = []
    hours.forEach((h, i) => {
      if (!h.open || !h.close) return
      const g = spec.find((x) => x.open === h.open && x.close === h.close)
      if (g) g.days.push(DAYS[i]); else spec.push({ days: [DAYS[i]], open: h.open, close: h.close })
    })
    const list = (s: string, sep: RegExp) => s.split(sep).map((x) => x.trim()).filter(Boolean)
    const addr = { '@type': 'PostalAddress', streetAddress: v.street.trim(), addressLocality: v.city.trim(), addressRegion: v.region.trim(), postalCode: v.zip.trim(), addressCountry: v.country }
    const data: Record<string, unknown> = {
      '@context': 'https://schema.org', '@type': v.type, name: v.name.trim(), url: v.url.trim(), telephone: v.phone.trim(), image: v.image.trim(),
      address: v.street.trim() || v.city.trim() ? Object.fromEntries(Object.entries(addr).filter(([, x]) => x)) : '',
      openingHoursSpecification: spec.map((g) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: g.days, opens: g.open, closes: g.close })),
      knowsLanguage: list(v.langs, /[,，、]/), sameAs: list(v.same, /\s+/).filter((x) => /^https?:\/\//i.test(x)),
    }
    const clean = Object.fromEntries(Object.entries(data).filter(([, x]) => (Array.isArray(x) ? x.length : x)))
    return `<script type="application/ld+json">\n${JSON.stringify(clean, null, 2).replace(/</g, '\\u003c')}\n</script>`
  }, [v, hours])

  const field = (k: keyof typeof t.ph, cls = '') => (
    <label className={`block ${cls}`}>
      <span className="tl-label">{t.f[k]}</span>
      {k === 'same' ? <textarea value={v.same} onChange={set('same')} placeholder={t.ph.same} rows={3} className="zl-field tl-input !h-auto py-3" /> : <input value={v[k]} onChange={set(k)} placeholder={t.ph[k]} className="zl-field tl-input" autoComplete="off" />}
    </label>
  )
  const ready = v.name.trim() && v.street.trim()

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-6">
        {from && <p className="mb-6 text-[15px] leading-[1.6] text-[#FFE2A0] [word-break:keep-all]">{t.from(from)}</p>}
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block sm:col-span-2"><span className="tl-label">{t.f.type}</span>
            <span className="mt-2 flex flex-wrap gap-2">{TYPES.map((x) => <button key={x} type="button" className="zl-chip" aria-pressed={v.type === x} onClick={() => { setV((s) => ({ ...s, type: x })); setCopied(false) }}>{t.types[x]}</button>)}</span>
          </label>
          {field('name', 'sm:col-span-2')}{field('url')}{field('phone')}{field('street', 'sm:col-span-2')}{field('city')}{field('region')}{field('zip')}
          <label className="block"><span className="tl-label">{t.f.country}</span>
            <select value={v.country} onChange={set('country')} className="zl-field tl-input">{Object.entries(t.countries).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>
          </label>
        </div>
        <fieldset className="mt-9">
          <legend className="tl-label">{t.f.hours}</legend>
          <div className="mt-2">
            {DAYS.map((d, i) => (
              <div key={d} className="flex items-center gap-3 border-b border-hairline py-2">
                <span className="w-10 shrink-0 text-[15px] text-graphite">{t.days[i]}</span>
                {(['open', 'close'] as const).map((k) => <input key={k} type="time" aria-label={`${t.days[i]} ${k}`} value={hours[i][k]} onChange={(e) => { setHours((h) => h.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x))); setCopied(false); toolUsed('schema') }} className="zl-field tl-input tl-time" />)}
              </div>
            ))}
          </div>
          <p className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[13px] text-ash"><span>{t.closed}</span>
            <button type="button" className="btn-ghost !min-h-0 !py-1 !text-[13px]" disabled={!hours[0].open || !hours[0].close} onClick={() => setHours((h) => h.map((x, j) => (j > 0 && j < 5 ? { ...h[0] } : x)))}>{t.copyDay}</button>
          </p>
        </fieldset>
        <div className="mt-9 grid gap-5">{field('image')}{field('langs')}{field('same')}</div>
      </div>

      <div className="min-w-0 lg:col-span-6">
        <div className="lg:sticky lg:top-24">
          <h2 className="text-[15px] font-semibold text-ink">{t.out}</h2>
          <pre className="tl-panel tl-code mt-3" aria-live="off">{code}</pre>
          {!ready && <p className="mt-3 text-[15px] text-[#FF8A80]">{t.need}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" className="btn-ink" disabled={!ready} onClick={async () => setCopied(await copyText(code))}>{copied ? t.copied : t.copy}</button>
            <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.test} ↗</a>
            <a href="https://validator.schema.org/" target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.validator} ↗</a>
          </div>
          <Link href={`${locale === 'ko' ? '/ko' : ''}/contact`} onClick={() => draftToContact(t.draft(v.name.trim()))} className="btn-ghost mt-2">{t.consult} ›</Link>
        </div>
      </div>
    </div>
  )
}
