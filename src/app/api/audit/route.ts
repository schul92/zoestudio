import { NextResponse } from 'next/server'
import { FetchError, checkUrl, decode, getPage } from '@/lib/siteCheck/fetchPage'
import { analyze, isWall, nextHop } from '@/lib/siteCheck/analyze'
import type { SiteResult } from '@/lib/siteCheck/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

/**
 * Website check for /audit. Opens the visitor's home page once, like the study in scripts/seo/clinic-study did for 556
 * dental websites, and answers with the same checks. Nothing is stored besides a short in-memory cache.
 */
const TTL = 10 * 60_000
const cache = new Map<string, { at: number; data: SiteResult }>()
const hits = new Map<string, number[]>()

function tooMany(ip: string) {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 5000) hits.clear()
  return list.length > 20
}

async function run(host: string, path: string): Promise<SiteResult> {
  // Start from http://, the way a visitor types an address, to see whether the site moves them to https by itself.
  let page, httpOk = true
  try { page = await getPage(`http://${host}${path}`) } catch (e) {
    if (e instanceof FetchError && e.code === 'blocked-address') throw e
    httpOk = false
    page = await getPage(`https://${host}${path}`)
  }
  let html = decode(page.body, page.type)
  for (let i = 0; i < 3; i++) {
    const n = nextHop(html, page.url)
    if (!n) break
    try { const p = await getPage(n); page = { ...p, certBad: p.certBad || page.certBad }; html = decode(p.body, p.type) } catch { break }
  }
  if (isWall(html, page.status)) throw new Error('wall')
  if (!/html|xml|^$/i.test(page.type) && !/<html|<body|<title/i.test(html)) throw new FetchError('not-html')
  const u = new URL(page.url)
  const [robots, secure] = await Promise.all([
    getPage(`${u.origin}/robots.txt`, { limit: 60_000, ms: 6000 }).then((r) => (r.status < 400 ? decode(r.body, r.type) : null)).catch(() => null),
    u.protocol === 'http:' && httpOk ? getPage(`https://${u.hostname}/`, { limit: 2000, ms: 6000 }).then((r) => r.status < 400 && !r.certBad && r.url.startsWith('https:')).catch(() => false) : false,
  ])
  return analyze({ html, finalUrl: page.url, certBad: page.certBad, httpsWithoutRedirect: secure, robots: robots && /^\s*user-agent\s*:/im.test(robots) ? robots : null })
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const raw = String(body?.url ?? '').trim().slice(0, 300)
  let u: URL
  try {
    u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
    checkUrl(u)
  } catch {
    return NextResponse.json({ error: 'invalid-url' }, { status: 400 })
  }
  const path = u.pathname + u.search
  const key = `${u.hostname}${path}`
  cache.forEach((v, k) => { if (Date.now() - v.at > TTL) cache.delete(k) })
  const hit = cache.get(key)
  if (hit) return NextResponse.json(hit.data)
  if (tooMany(req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown')) return NextResponse.json({ error: 'rate-limited' }, { status: 429 })
  try {
    const data = await run(u.hostname, path)
    if (cache.size > 300) cache.clear()
    cache.set(key, { at: Date.now(), data })
    return NextResponse.json(data)
  } catch (e) {
    const code = e instanceof FetchError ? (e.code === 'blocked-address' ? 'invalid-url' : e.code) : e instanceof Error && e.message === 'wall' ? 'wall' : 'unreachable'
    return NextResponse.json({ error: code }, { status: code === 'invalid-url' ? 400 : 502 })
  }
}
