/**
 * Crawler names for robots.txt and what each is for, from the companies' own pages (read 2027-01-02):
 * OpenAI developers.openai.com/api/docs/bots · Anthropic support.claude.com article 8896518 · Perplexity
 * docs.perplexity.ai/guides/bots · Google developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers.
 */
export type BotKind = 'search' | 'train' | 'user'
export type Bot = { token: string; owner: string; kind: BotKind; ko: string; en: string }

export const BOTS: Bot[] = [
  { token: 'Googlebot', owner: 'Google', kind: 'search', ko: '구글 검색 전체', en: 'All of Google Search' },
  { token: 'Yeti', owner: 'Naver', kind: 'search', ko: '네이버 검색', en: 'Naver search' },
  { token: 'Bingbot', owner: 'Microsoft', kind: 'search', ko: '빙 검색', en: 'Bing search' },
  { token: 'OAI-SearchBot', owner: 'OpenAI', kind: 'search', ko: 'ChatGPT 검색 답변에 나오려면 필요', en: 'Needed to appear in ChatGPT search answers' },
  { token: 'Claude-SearchBot', owner: 'Anthropic', kind: 'search', ko: 'Claude의 검색 결과', en: 'Search results in Claude' },
  { token: 'PerplexityBot', owner: 'Perplexity', kind: 'search', ko: 'Perplexity 검색 결과', en: 'Search results on Perplexity' },
  { token: 'GPTBot', owner: 'OpenAI', kind: 'train', ko: 'OpenAI 모델 학습', en: 'Training OpenAI models' },
  { token: 'ClaudeBot', owner: 'Anthropic', kind: 'train', ko: 'Anthropic 모델 학습', en: 'Training Anthropic models' },
  { token: 'Google-Extended', owner: 'Google', kind: 'train', ko: '구글 AI용 제어 이름 (검색은 Googlebot을 따름)', en: 'Control name for Google AI (Search follows Googlebot)' },
  { token: 'CCBot', owner: 'Common Crawl', kind: 'train', ko: '공개 웹 수집 (여러 AI 학습에 쓰임)', en: 'Open web archive, used to train many models' },
  { token: 'ChatGPT-User', owner: 'OpenAI', kind: 'user', ko: '사용자가 ChatGPT에서 페이지를 열 때', en: 'When a ChatGPT user opens a page' },
  { token: 'Claude-User', owner: 'Anthropic', kind: 'user', ko: '사용자가 Claude에게 물을 때', en: 'When a Claude user asks about a page' },
  { token: 'Perplexity-User', owner: 'Perplexity', kind: 'user', ko: '사용자가 Perplexity에서 물을 때', en: 'When a Perplexity user asks about a page' },
]

type Rules = Record<string, [string, string][]>
function groups(robots: string): Rules {
  const rules: Rules = {}
  let cur: string[] = [], last = false
  for (const l of robots.split(/\r?\n/)) {
    const m = l.match(/^\s*(user-agent|allow|disallow)\s*:\s*([^#]*)/i)
    if (!m) continue
    const k = m[1].toLowerCase(), v = m[2].trim()
    if (k === 'user-agent') { if (!last) cur = []; cur.push(v.toLowerCase()); rules[v.toLowerCase()] ??= []; last = true }
    else { last = false; for (const c of cur) rules[c].push([k, v]) }
  }
  return rules
}

/** Is the home page open to this crawler, and did the file name the crawler itself? */
export function botAccess(robots: string | null, token: string): { blocked: boolean; named: boolean } {
  if (!robots) return { blocked: false, named: false }
  const r = groups(robots), own = r[token.toLowerCase()]
  const rs = own ?? r['*'] ?? []
  const blocked = rs.some(([k, v]) => k === 'disallow' && (v === '/' || v === '/*')) && !rs.some(([k, v]) => k === 'allow' && (v === '/' || v === '/*' || v === '/$'))
  return { blocked, named: !!own }
}
export type CrawlerResult = {
  host: string
  /** The address that was typed, when it forwards to a different host whose files were read instead. */
  movedFrom: string | null
  robots: 'found' | 'none'
  bots: Record<string, { blocked: boolean; named: boolean }>
  sitemap: boolean
  llms: boolean
  noindex: boolean
  wall: boolean
}
