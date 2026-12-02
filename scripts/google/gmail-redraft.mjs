// Rebuild cold-email drafts whose links the Gmail connector wrapped in google.com/url?q=… redirects.
// For each draft to one of the recipients in RECIPIENTS: read it, unwrap every redirect back to the real URL,
// create a clean plain-text draft (same To/Subject/body) through the Gmail API, then delete the old draft.
// Also deletes the "[link test] ignore" draft. Never sends anything.
import { readFileSync } from 'node:fs'
const e = process.env
const tok = await (await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ client_id: e.GOOGLE_OAUTH_CLIENT_ID, client_secret: e.GOOGLE_OAUTH_CLIENT_SECRET, refresh_token: e.GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }) })).json()
if (!tok.access_token) { console.log('token error', tok.error); process.exit(1) }
const H = { Authorization: 'Bearer ' + tok.access_token, 'content-type': 'application/json' }
const G = 'https://gmail.googleapis.com/gmail/v1/users/me'
const RECIPIENTS = new Set(JSON.parse(readFileSync(e.COLDMAIL_LIST, 'utf8')).map(p => p.email.toLowerCase()))
const b64d = s => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')
const b64u = s => Buffer.from(s, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const unwrap = t => t.replace(/https:\/\/www\.google\.com\/url\?q=([^\s&]+)&(?:amp;)?source=gmail&(?:amp;)?ust=\d+&(?:amp;)?sa=E/g, (_, u) => {
  u = decodeURIComponent(u)
  // bare domains (no path) were written without a scheme in the original text
  const m = u.match(/^http:\/\/([^/]+)\/?$/); return m ? m[1] : u
})
const hdr = (m, n) => m.payload.headers.find(h => h.name.toLowerCase() === n)?.value ?? ''
const plain = p => { if (p.mimeType === 'text/plain' && p.body?.data) return b64d(p.body.data); for (const c of p.parts ?? []) { const r = plain(c); if (r) return r } return '' }
const encSubj = s => '=?UTF-8?B?' + Buffer.from(s, 'utf8').toString('base64') + '?='
let list = [], pt = ''
do { const r = await (await fetch(`${G}/drafts?maxResults=100${pt ? '&pageToken=' + pt : ''}`, { headers: H })).json(); if (r.error) { console.log('LIST ERR', r.error.code, r.error.message); process.exit(1) } list = list.concat(r.drafts ?? []); pt = r.nextPageToken } while (pt)
let fixed = 0, removed = 0
for (const d of list) {
  const full = await (await fetch(`${G}/drafts/${d.id}?format=full`, { headers: H })).json()
  const m = full.message, to = hdr(m, 'to').toLowerCase().trim(), subj = hdr(m, 'subject')
  if (subj === '[link test] ignore') { await fetch(`${G}/drafts/${d.id}`, { method: 'DELETE', headers: H }); removed++; continue }
  if (!RECIPIENTS.has(to)) continue
  const body = unwrap(plain(m))
  if (/google\.com\/url\?q=/.test(body)) { console.log('STILL WRAPPED, skipped', to); continue }
  const raw = [`To: ${hdr(m, 'to')}`, `Subject: ${encSubj(subj)}`, 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', Buffer.from(body, 'utf8').toString('base64').replace(/.{76}/g, '$&\r\n')].join('\r\n')
  const c = await (await fetch(`${G}/drafts`, { method: 'POST', headers: H, body: JSON.stringify({ message: { raw: b64u(raw) } }) })).json()
  if (c.error) { console.log('CREATE ERR', to, c.error.message); continue }
  await fetch(`${G}/drafts/${d.id}`, { method: 'DELETE', headers: H })
  fixed++; console.log('fixed', to, '|', (body.match(/https?:\/\/\S+|\b[\w.-]+\.(?:com|center)\b/g) ?? []).slice(0, 3).join(' '))
}
console.log(`done: ${fixed} drafts rebuilt, ${removed} test draft removed`)
