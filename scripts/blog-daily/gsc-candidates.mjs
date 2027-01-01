// Picks blog posts that Google already shows but few people click. Prints JSON (private: never commit the output).
// Run: cd ~/.cache/zoelumos-vz && vercel env run -e production -- node <this file>
const e = process.env
const tok = await (await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: e.GOOGLE_OAUTH_CLIENT_ID, client_secret: e.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: e.GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }) })).json()
if (!tok.access_token) { console.error('google token refused'); process.exit(1) }
const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10)
const res = await (await fetch(`https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent('sc-domain:zoelumos.com')}/searchAnalytics/query`, { method: 'POST', headers: { Authorization: 'Bearer ' + tok.access_token, 'content-type': 'application/json' }, body: JSON.stringify({ startDate: day(45), endDate: day(2), dimensions: ['page', 'query'], rowLimit: 25000 }) })).json()
if (res.error) { console.error(res.error.message); process.exit(1) }
const posts = {}
for (const r of res.rows ?? []) {
  if (r.keys[0].includes('#')) continue // jump links repeat the same impressions
  const m = r.keys[0].match(/\/blog\/([a-z0-9-]+)/)
  if (!m || /kakao/.test(m[1])) continue // KakaoTalk sign-up readers are not our customers
  const p = (posts[m[1]] ??= { slug: m[1], impressions: 0, clicks: 0, queries: {} })
  p.impressions += r.impressions; p.clicks += r.clicks
  const q = (p.queries[r.keys[1]] ??= { impressions: 0, pos: 0 })
  q.pos = (q.pos * q.impressions + r.position * r.impressions) / (q.impressions + r.impressions); q.impressions += r.impressions
}
const ctr = (pos) => (pos <= 3 ? 0.1 : pos <= 6 ? 0.05 : pos <= 10 ? 0.025 : pos <= 20 ? 0.01 : 0.002)
const out = Object.values(posts).map((p) => {
  const queries = Object.entries(p.queries).map(([query, v]) => ({ query, impressions: v.impressions, position: +v.pos.toFixed(1) })).sort((a, b) => b.impressions - a.impressions)
  const missed = queries.reduce((a, q) => a + q.impressions * ctr(q.position), 0) - p.clicks
  return { slug: p.slug, missed: +missed.toFixed(2), queries: queries.slice(0, 15) }
}).filter((p) => p.missed > 0).sort((a, b) => b.missed - a.missed)
console.log(JSON.stringify(out.slice(0, 60)))
