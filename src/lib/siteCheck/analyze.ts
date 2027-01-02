import { BASICS, type CheckId, type SiteResult, type State } from './types'

// The patterns match scripts/seo/clinic-study/audit.py, so a visitor's site is measured the way the 556 sites were.
const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '·', copy: '©', reg: '®', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', bull: '•' }
const point = (n: number) => { try { return String.fromCodePoint(n) } catch { return '' } }
export const unescapeHtml = (s: string) => s.replace(/&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi, (m, d, x, n) => (d ? point(+d) : x ? point(parseInt(x, 16)) : NAMED[n.toLowerCase()] ?? m))
export const toText = (h: string) => unescapeHtml(h.replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

/** Old sites often open an almost empty page that sends the browser on. Returns that next address. */
export function nextHop(h: string, base: string): string | null {
  const t = toText(h)
  if (t.length > 200) return null
  const pats = [/http-equiv=["']?refresh["']?[^>]*url=\s*["']?([^"'>\s]+)/i, /location(?:\.href)?\s*=\s*["']([^"']+)["']/i, /location\.replace\(\s*["']([^"']+)/i, /<frame\s[^>]*src=["']?([^"'>\s]+)/i]
  for (const p of pats) {
    const m = h.match(p)?.[1]
    if (!m || /^(javascript|about:|#)/i.test(m)) continue
    try {
      const n = new URL(unescapeHtml(m), base)
      if (/^https?:$/.test(n.protocol) && n.toString() !== base && !/googletagmanager|google\.com|facebook|doubleclick/.test(n.hostname)) return n.toString()
    } catch { /* not an address */ }
  }
  return null
}

export function robotBlocked(robots: string, bot: string): boolean {
  const rules: Record<string, [string, string][]> = {}
  let cur: string[] = [], last = false
  for (const l of robots.split(/\r?\n/)) {
    const m = l.match(/^\s*(user-agent|allow|disallow)\s*:\s*([^#]*)/i)
    if (!m) continue
    const k = m[1].toLowerCase(), v = m[2].trim()
    if (k === 'user-agent') {
      if (!last) cur = []
      cur.push(v.toLowerCase()); rules[v.toLowerCase()] ??= []; last = true
    } else { last = false; for (const c of cur) rules[c].push([k, v]) }
  }
  const rs = rules[bot] ?? rules['*'] ?? []
  return rs.some(([k, v]) => k === 'disallow' && v === '/') && !rs.some(([k, v]) => k === 'allow' && (v === '/' || v === '/*'))
}

// Words that Korean medical-ad reviewers often question. Same list as the study. A hit means "look at it", not "illegal".
const WATCH: [string, RegExp][] = [['후기', /후기/], ['이벤트', /이벤트/], ['무료', /무료/], ['할인', /할인/], ['최고', /최고/], ['최초', /최초/], ['유일', /유일/], ['완벽', /완벽/], ['100%', /100\s?%/], ['통증 · 부작용 없음', /(?:통증|부작용)\s?(?:이\s?)?없/]]

const CLINIC = new Set(['Dentist', 'MedicalClinic', 'MedicalOrganization', 'MedicalBusiness', 'Hospital', 'Physician', 'LocalBusiness'])

const GENERIC = /^(home|home ?page|index|main|홈|메인|untitled|welcome)$/i

type Node = Record<string, unknown>
function ldNodes(h: string): Node[] {
  const out: Node[] = []
  const walk = (x: unknown, depth: number) => {
    if (depth > 6 || out.length > 200) return
    if (Array.isArray(x)) x.forEach((y) => walk(y, depth + 1))
    else if (x && typeof x === 'object') { out.push(x as Node); Object.values(x).forEach((y) => walk(y, depth + 1)) }
  }
  for (const m of Array.from(h.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi))) { try { walk(JSON.parse(m[1]), 0) } catch { /* broken JSON */ } }
  return out
}
const typeOf = (n: Node) => ([] as unknown[]).concat(n['@type'] ?? []).map(String)
const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.replace(/\s+/g, ' ').trim().slice(0, 140) : null)

const meta = (h: string, key: string) => {
  const a = h.match(new RegExp(`<meta[^>]+(?:name|property)\\s*=\\s*["']?${key}["']?[^>]*content\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'))
  const b = a ?? h.match(new RegExp(`<meta[^>]+content\\s*=\\s*(?:"([^"]*)"|'([^']*)')[^>]*(?:name|property)\\s*=\\s*["']?${key}["']?`, 'i'))
  return unescapeHtml((b?.[1] ?? b?.[2] ?? '').trim()).replace(/\s+/g, ' ')
}

function findFacts(h: string, text: string, title: string): SiteResult['facts'] {
  const nodes = ldNodes(h)
  const org = nodes.find((n) => typeOf(n).some((t) => CLINIC.has(t) && t !== 'LocalBusiness')) ?? nodes.find((n) => typeOf(n).includes('LocalBusiness')) ?? nodes.find((n) => typeOf(n).includes('Organization'))
  const addr = org?.address ?? nodes.find((n) => typeOf(n).includes('PostalAddress'))
  let address: string | null = str(addr)
  if (!address && addr && typeof addr === 'object' && !Array.isArray(addr)) {
    const a = addr as Node
    const ko = /[가-힣]/.test(String(a.streetAddress ?? '') + String(a.addressLocality ?? ''))
    address = str((ko ? [a.addressRegion, a.addressLocality, a.streetAddress] : [a.streetAddress, a.addressLocality, [a.addressRegion, a.postalCode].filter((x) => typeof x === 'string').join(' ')]).filter((x) => typeof x === 'string' && x).join(ko ? ' ' : ', '))
  }
  address ??= str(text.match(/(?:서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충북|충남|충청|전북|전남|전라|경북|경남|경상|제주)[가-힣]{0,7}\s(?:[가-힣]{1,6}[시군구]\s){0,2}(?:[가-힣]{1,6}[읍면동]\s)?[가-힣\d·.]{1,14}(?:로|길|동)\s?\d+(?:-\d+)?/)?.[0])
    ?? str(text.match(/\b\d{1,6}\s[A-Z][\w.'# ,-]{4,70}?,?\s[A-Z]{2}\.?\s\d{5}\b/)?.[0])
  const tel = h.match(/href\s*=\s*["']?tel:([^"'>\s]+)/i)?.[1]
  const phone = str(text.match(/(?<![\d-])(?:0\d{1,2}[-.) ]{1,2}\d{3,4}[-. ]\d{4}|1[5-9]\d{2}[-. ]\d{4}|(?:\+?1[-. ])?\(?[2-9]\d{2}\)?[-. ]{1,2}\d{3}[-. ]\d{4})(?![\d-])/)?.[0]) ?? (tel ? str(decodeURIComponent(tel.replace(/%(?![\da-f]{2})/gi, ''))) : null) ?? str(org?.telephone)
  const hours = str(text.match(/(?:평\s?일|월\s?[~\-–∼]\s?[금토]|월요일|화요일|월\s?[·,]\s?[화수])[^.]{0,14}?\d{1,2}\s?[:시]\s?\d{0,2}[^.가-힣]{1,8}(?:오[전후]\s?)?\d{1,2}\s?[:시]\s?\d{0,2}/)?.[0])
    ?? str(text.match(/\b(?:Mon|Tue|Wed|Thu|Weekday)[a-z]*\b(?:(?!closed)[^.]){0,40}?\d{1,2}(?::\d{2}\s?(?:[ap]\.?m\.?)?|\s?[ap]\.?m\.?)\s?(?:-|–|—|~|to)\s?\d{1,2}(?::\d{2}\s?(?:[ap]\.?m\.?)?|\s?[ap]\.?m\.?)/i)?.[0])
    ?? str(text.match(/\b(?:Mon|Tue|Wed|Thu|Weekday)[a-z]*\b(?:(?!closed)[^.]){0,40}?\d{1,2}\s?(?:-|–|—|~|to)\s?\d{1,2}\s?[ap]\.?m\b/i)?.[0])
    ?? (org?.openingHours || org?.openingHoursSpecification ? 'schema' : null)
  const name = str(org?.name) ?? str(meta(h, 'og:site_name')) ?? (GENERIC.test(title) ? null : str(title.split(/\s[|\-–—:]\s/)[0]))
  return { name, phone, address, hours }
}

export function analyze({ html, finalUrl, certBad, httpsWithoutRedirect, robots }: { html: string; finalUrl: string; certBad: boolean; httpsWithoutRedirect: boolean; robots: string | null }): SiteResult {
  const g = (re: RegExp) => re.test(html)
  const text = toText(html)
  const title = unescapeHtml((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim()).replace(/\s+/g, ' ')
  const desc = meta(html, 'description')
  const types = new Set(Array.from(html.matchAll(/"@type"\s*:\s*(?:\[\s*)?"(\w+)"/g)).map((m) => m[1]))
  const https = finalUrl.startsWith('https:') && !certBad
  const korean = (text.match(/[가-힣]/g)?.length ?? 0) > 60 || /[가-힣]/.test(title)
  const s = (b: boolean): State => (b ? 'ok' : 'no')
  const checks: Record<CheckId, State> = {
    https: https ? 'ok' : !certBad && httpsWithoutRedirect ? 'warn' : 'no',
    viewport: s(g(/name\s*=\s*["']?viewport/i)),
    title: !title ? 'no' : GENERIC.test(title) ? 'warn' : 'ok',
    desc: s(desc.length >= 10),
    h1: s(g(/<h1[\s>]/i)),
    jsonld: s(g(/application\/ld\+json/i)),
    tel: s(g(/href\s*=\s*["']?tel:/i)),
    clinic: s(Array.from(types).some((t) => CLINIC.has(t))),
    text: s(text.length >= 200),
    aibot: s(!(robots && robotBlocked(robots, 'oai-searchbot'))),
    naver: s(g(/naver-site-verification/i)),
    kakao: s(g(/pf\.kakao/i)),
    hreflang: s(g(/hreflang/i)),
  }
  const words = !korean ? [] : WATCH.flatMap(([word, re]) => {
    const i = text.search(re)
    return i < 0 ? [] : [{ word, context: `${i > 14 ? '…' : ''}${text.slice(Math.max(0, i - 14), i + 22).trim()}…` }]
  })
  return {
    url: finalUrl, host: new URL(finalUrl).hostname.replace(/^www\./, ''), korean,
    clinicLike: /치과|병원|의원|한의원|클리닉|피부과|성형|dent|clinic|medical|ortho|implant|dermatolog|med\s?spa|doctor|physician/i.test(`${title} ${desc} ${text.slice(0, 1500)} ${finalUrl}`),
    checks, httpsNote: https ? null : certBad ? 'cert' : httpsWithoutRedirect ? 'no-redirect' : null,
    basics: BASICS.filter((k) => checks[k] === 'ok').length,
    title: title.slice(0, 120), desc: desc.slice(0, 200), chars: text.length, sample: text.slice(0, 900),
    facts: findFacts(html, text, title), words,
  }
}

/** A page that is a bot check, a parked domain or an error, so the checks would say nothing about the real site. */
export const isWall = (html: string, status: number) => {
  const t = toText(html)
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''
  return status >= 400 || (t.length < 900 && /Just a moment|Access denied|Attention Required|자동등록방지|보안절차|prove that you|are you a (human|robot)|captcha|checking your browser|cannot access the requested/i.test(`${title} ${t}`))
}
