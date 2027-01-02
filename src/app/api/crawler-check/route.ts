import { NextResponse } from 'next/server'
import { FetchError, checkUrl, decode, getPage } from '@/lib/siteCheck/fetchPage'
import { isWall } from '@/lib/siteCheck/analyze'
import { BOTS, botAccess, type CrawlerResult } from '@/lib/siteCheck/crawlers'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 30

/** Reads a site's robots.txt, llms.txt and home page once and says which search and AI crawlers may come in. */
const cache = new Map<string, { at: number; data: CrawlerResult }>()
const hits = new Map<string, number[]>()

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const raw = String(body?.url ?? '').trim().slice(0, 300)
  let u: URL
  try { u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`); checkUrl(u) } catch { return NextResponse.json({ error: 'invalid-url' }, { status: 400 }) }
  const now = Date.now()
  cache.forEach((v, k) => { if (now - v.at > 10 * 60_000) cache.delete(k) })
  const hit = cache.get(u.hostname)
  if (hit) return NextResponse.json(hit.data)
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  list.push(now); hits.set(ip, list)
  if (hits.size > 5000) hits.clear()
  if (list.length > 20) return NextResponse.json({ error: 'rate-limited' }, { status: 429 })
  try {
    let home
    try { home = await getPage(`https://${u.hostname}/`, { limit: 400_000 }) } catch (e) {
      if (e instanceof FetchError && e.code === 'blocked-address') throw e
      home = await getPage(`http://${u.hostname}/`, { limit: 400_000 })
    }
    const origin = new URL(home.url).origin
    const text = (path: string) => getPage(`${origin}${path}`, { limit: 200_000, ms: 6000 }).then((r) => (r.status < 400 ? decode(r.body, r.type) : null)).catch(() => null)
    const [rb, ll] = await Promise.all([text('/robots.txt'), text('/llms.txt')])
    const robots = rb && /^\s*user-agent\s*:/im.test(rb) ? rb : null
    const html = decode(home.body, home.type)
    const host = new URL(home.url).hostname.replace(/^www\./, ''), typed = u.hostname.replace(/^www\./, '')
    const data: CrawlerResult = {
      host, movedFrom: host === typed ? null : typed,
      robots: robots ? 'found' : 'none',
      bots: Object.fromEntries(BOTS.map((b) => [b.token, botAccess(robots, b.token)])),
      sitemap: !!robots && /^\s*sitemap\s*:/im.test(robots),
      llms: !!ll && ll.trim().length > 20 && !/<html|<!doctype/i.test(ll.slice(0, 600)),
      noindex: /<meta[^>]+name\s*=\s*["']?(?:robots|googlebot)["']?[^>]*content\s*=\s*["'][^"']*noindex/i.test(html),
      wall: isWall(html, home.status),
    }
    if (cache.size > 300) cache.clear()
    cache.set(u.hostname, { at: now, data })
    return NextResponse.json(data)
  } catch (e) {
    const code = e instanceof FetchError ? (e.code === 'blocked-address' ? 'invalid-url' : e.code) : 'unreachable'
    return NextResponse.json({ error: code }, { status: code === 'invalid-url' ? 400 : 502 })
  }
}
