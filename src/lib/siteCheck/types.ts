export type CheckId = 'https' | 'viewport' | 'title' | 'desc' | 'h1' | 'jsonld' | 'tel' | 'clinic' | 'text' | 'aibot' | 'naver' | 'kakao' | 'hreflang'
export type State = 'ok' | 'no' | 'warn'
export type SiteResult = {
  url: string
  host: string
  korean: boolean
  clinicLike: boolean
  checks: Record<CheckId, State>
  httpsNote: 'cert' | 'no-redirect' | null
  basics: number
  title: string
  desc: string
  chars: number
  sample: string
  facts: { name: string | null; phone: string | null; address: string | null; hours: string | null }
  words: { word: string; context: string }[]
}
/** The same six basics as our study of 556 dental websites (scripts/seo/clinic-study). */
export const BASICS: CheckId[] = ['https', 'viewport', 'title', 'desc', 'h1', 'jsonld']
