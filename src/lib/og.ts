import { SITE_URL } from '@/lib/siteUrl'

const BRAND_SUFFIX = /\s*[|—–-]\s*(ZOE LUMOS|Zoe Lumos|조이루모스|ZOE STUDIO)\s*$/

/**
 * Default social image for pages without their own artwork:
 * the branded /api/og card with the page title on it (1200×630).
 */
export function ogImage(title?: string, subtitle?: string) {
  const clean = (title || 'ZOE LUMOS').replace(BRAND_SUFFIX, '').trim()
  const isKo = /[가-힣]/.test(clean)
  const sub = subtitle || (isKo ? '웹사이트 · 검색 · AI 검색' : 'Websites, search and AI visibility')
  return {
    url: `${SITE_URL}/api/og?title=${encodeURIComponent(clean)}&subtitle=${encodeURIComponent(sub)}`,
    width: 1200,
    height: 630,
    alt: clean,
  }
}
