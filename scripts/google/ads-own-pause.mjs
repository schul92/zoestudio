// Pause every ENABLED campaign in our own Google Ads account 169-497-4047 (Steve, 2026-12-01: "광고 당분간 멈춰라").
// Undo = set the same campaigns back to ENABLED. Touches status only.
const e = process.env, V = 'v24', D = '1694974047'
const tok = await (await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ client_id: e.GOOGLE_OAUTH_CLIENT_ID, client_secret: e.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: e.GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }) })).json()
if (!tok.access_token) { console.log('token error', tok.error); process.exit(1) }
const H = { Authorization: `Bearer ${tok.access_token}`, 'developer-token': e.GADS_DEVELOPER_TOKEN, 'content-type': 'application/json' }
const q = async query => { const r = await fetch(`https://googleads.googleapis.com/${V}/customers/${D}/googleAds:searchStream`, { method: 'POST', headers: H, body: JSON.stringify({ query }) }); const t = await r.text(); return r.ok ? JSON.parse(t).flatMap(b => b.results || []) : (console.log('Q ERR', t.slice(0, 300)), []) }
const before = await q("SELECT campaign.id, campaign.name, campaign.status FROM campaign WHERE campaign.status = 'ENABLED'")
console.log('enabled before:', JSON.stringify(before.map(r => [r.campaign.id, r.campaign.name])))
if (before.length) {
  const ops = before.map(r => ({ update: { resourceName: `customers/${D}/campaigns/${r.campaign.id}`, status: 'PAUSED' }, updateMask: 'status' }))
  const m = await fetch(`https://googleads.googleapis.com/${V}/customers/${D}/campaigns:mutate`, { method: 'POST', headers: H, body: JSON.stringify({ operations: ops }) })
  console.log('mutate http', m.status, m.ok ? 'OK' : (await m.text()).slice(0, 400))
}
const after = await q("SELECT campaign.id, campaign.name, campaign.status FROM campaign WHERE campaign.status != 'REMOVED'")
console.log('after:', JSON.stringify(after.map(r => [r.campaign.name, r.campaign.status])))
