import { ogImage } from '@/lib/og'
import { Metadata } from 'next'
import { SITE_URL } from '@/lib/siteUrl'

// The pricing route renders a client "Start a project" flow, so it cannot
// export metadata itself. This server layout supplies the SEO metadata,
// canonical, and hreflang for /pricing and /ko/pricing.
export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const locale: 'en' | 'ko' = params?.locale === 'ko' ? 'ko' : 'en'
  const baseUrl = SITE_URL
  const enUrl = `${baseUrl}/pricing`
  const koUrl = `${baseUrl}/ko/pricing`
  const url = locale === 'ko' ? koUrl : enUrl

  const meta = {
    en: {
      title: 'Pricing — Transparent Website & Care Plans | Zoe Lumos',
      description:
        'Website pricing in plain numbers: monthly care plans from $59 (Basic, Care $149, Grow $249, Scale $599) and one-time builds from $900 to $4,500.',
    },
    ko: {
      title: '가격 — 투명한 웹사이트 제작·관리 비용 | ZOE LUMOS',
      description:
        '홈페이지 제작 · 관리 가격표. 월 관리 플랜 $59부터 (Care $149 · Grow $249 · Scale $599), 일회성 제작 $900–$4,500. 12개월 약정 시 셋업비 면제.',
    },
  }[locale]

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages: { 'x-default': enUrl, en: enUrl, ko: koUrl },
    },
    openGraph: {
      images: [ogImage(meta.title)],
      title: meta.title,
      description: meta.description,
      url,
      siteName: 'ZOE LUMOS',
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  }
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children
}
