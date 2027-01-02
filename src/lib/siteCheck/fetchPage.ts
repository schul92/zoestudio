import http from 'node:http'
import https from 'node:https'
import dns from 'node:dns'
import net from 'node:net'
import zlib from 'node:zlib'

/**
 * Reads a public web page that a visitor typed in. The address is untrusted, so every connection (also after a
 * redirect) is checked at the moment it is made: public IPs only, ports 80 and 443 only, limited time and size.
 */
export class FetchError extends Error {
  constructor(public code: 'blocked-address' | 'unreachable' | 'timeout' | 'certificate' | 'too-many-redirects' | 'not-html') { super(code) }
}

const priv = new net.BlockList()
for (const [a, p] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4]] as [string, number][]) priv.addSubnet(a, p, 'ipv4')
const pub6 = new net.BlockList()
pub6.addSubnet('2000::', 3, 'ipv6') // only global unicast is public; the tunnels below can carry a private IPv4 address
const bad6 = new net.BlockList()
for (const [a, p] of [['2001::', 32], ['2001:db8::', 32], ['2002::', 16]] as [string, number][]) bad6.addSubnet(a, p, 'ipv6')

export function isPublicIp(ip: string): boolean {
  const v = net.isIP(ip)
  if (v === 4) return !priv.check(ip, 'ipv4')
  if (v === 6) return pub6.check(ip, 'ipv6') && !bad6.check(ip, 'ipv6')
  return false
}

const lookup: net.LookupFunction = (hostname, options, cb) => {
  dns.lookup(hostname, { all: true }, (err, list) => {
    if (err) return cb(err, '', 0)
    if (!list.length || !list.every((x) => isPublicIp(x.address))) return cb(Object.assign(new Error('blocked-address'), { code: 'EBLOCKED' }), '', 0)
    if ((options as { all?: boolean }).all) return (cb as unknown as (e: null, l: dns.LookupAddress[]) => void)(null, list)
    cb(null, list[0].address, list[0].family)
  })
}

export function checkUrl(u: URL) {
  const host = u.hostname.replace(/^\[|\]$/g, '')
  if (!/^https?:$/.test(u.protocol) || u.username || u.password || u.port) throw new FetchError('blocked-address')
  if (net.isIP(host) ? !isPublicIp(host) : !host.includes('.') || /\.(local|internal|localhost|test|home|lan)$/i.test(host)) throw new FetchError('blocked-address')
}

const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 (compatible; ZoeLumosCheck/1.0; +https://www.zoelumos.com/audit)'

export type Raw = { url: string; status: number; type: string; body: Buffer; certBad: boolean }

function once(u: URL, { strict, limit, ms }: { strict: boolean; limit: number; ms: number }): Promise<{ status: number; location?: string; type: string; body: Buffer }> {
  checkUrl(u)
  return new Promise((resolve, reject) => {
    const secure = u.protocol === 'https:'
    const req = (secure ? https : http).request(u, {
      lookup, agent: false,
      headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml,text/plain,*/*;q=0.8', 'Accept-Language': 'ko-KR,ko;q=0.9,en;q=0.8', 'Accept-Encoding': 'gzip, deflate, br' },
      ...(secure ? (strict ? {} : { rejectUnauthorized: false, minVersion: 'TLSv1' as const, ciphers: 'DEFAULT@SECLEVEL=0' }) : {}),
    }, (res) => {
      const status = res.statusCode || 0
      const location = res.headers.location
      const done = (body: Buffer) => { clearTimeout(timer); resolve({ status, location, type: String(res.headers['content-type'] || ''), body }) }
      if (status >= 300 && status < 400 && location) { res.destroy(); return done(Buffer.alloc(0)) }
      const enc = String(res.headers['content-encoding'] || '').toLowerCase()
      const stream = enc === 'gzip' ? res.pipe(zlib.createGunzip()) : enc === 'br' ? res.pipe(zlib.createBrotliDecompress()) : enc === 'deflate' ? res.pipe(zlib.createInflate()) : res
      const parts: Buffer[] = []
      let size = 0
      stream.on('data', (c: Buffer) => { size += c.length; parts.push(c); if (size > limit) { done(Buffer.concat(parts)); res.destroy() } })
      stream.on('end', () => done(Buffer.concat(parts)))
      stream.on('error', (e) => (parts.length ? done(Buffer.concat(parts)) : fail(e)))
      res.on('error', () => {})
    })
    const fail = (e: Error) => { clearTimeout(timer); req.destroy(); reject(e) }
    const timer = setTimeout(() => fail(new FetchError('timeout')), ms)
    req.on('error', fail)
    req.end()
  })
}

const isTls = (code: string) => /CERT|SSL|TLS|SELF_SIGNED|UNABLE_TO_|EPROTO|HOSTNAME/i.test(code)

/** Follows redirects. A broken certificate is remembered and the page is still read. */
export async function getPage(start: string, { limit = 1_500_000, ms = 10_000 } = {}): Promise<Raw> {
  let u = new URL(start)
  let certBad = false
  for (let i = 0; i < 7; i++) {
    let r
    try {
      r = await once(u, { strict: true, limit, ms })
    } catch (e) {
      if (e instanceof FetchError) throw e
      const code = String((e as NodeJS.ErrnoException).code || '')
      if (code === 'EBLOCKED') throw new FetchError('blocked-address')
      if (u.protocol !== 'https:' || !isTls(code)) throw new FetchError('unreachable')
      certBad = true
      try { r = await once(u, { strict: false, limit, ms }) } catch { throw new FetchError('certificate') }
    }
    if (r.location && r.status >= 300 && r.status < 400) { u = new URL(r.location, u); continue }
    return { url: u.toString(), status: r.status, type: r.type, body: r.body, certBad: certBad && u.protocol === 'https:' }
  }
  throw new FetchError('too-many-redirects')
}

export function decode(body: Buffer, type: string): string {
  try { return new TextDecoder('utf-8', { fatal: true }).decode(body) } catch { /* not utf-8, or cut in the middle of a letter */ }
  const head = body.subarray(0, 3000).toString('latin1')
  const cs = (head.match(/charset=["']?([\w-]+)/i)?.[1] || type.match(/charset=([\w-]+)/i)?.[1] || 'utf-8').toLowerCase()
  const name = /^(euc-kr|ks_c_5601-1987|ksc5601|cp949|ms949)$/.test(cs) ? 'euc-kr' : cs
  try { return new TextDecoder(name).decode(body) } catch { return body.toString('utf8') }
}
