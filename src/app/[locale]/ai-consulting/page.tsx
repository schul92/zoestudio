import type { Metadata } from 'next'
import AiConsultingPage from '@/components/AiConsultingPage'
import { aiConsulting, AI_CONSULTING_COVER, AI_CONSULTING_PATH } from '@/data/aiConsulting'
import { SITE_URL } from '@/lib/siteUrl'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = params.locale === 'ko' ? 'ko' : 'en'
  const en = `${SITE_URL}${AI_CONSULTING_PATH}`
  const ko = `${SITE_URL}/ko${AI_CONSULTING_PATH}`
  const url = locale === 'ko' ? ko : en
  const { title, description } = aiConsulting[locale].meta
  const images = [{ url: `${SITE_URL}${AI_CONSULTING_COVER}`, width: 1376, height: 768, alt: title }]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { 'x-default': en, en, ko } },
    openGraph: { title, description, url, siteName: 'ZOE LUMOS', locale: locale === 'ko' ? 'ko_KR' : 'en_US', type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images: [images[0].url] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  }
}

export default function Page({ params }: { params: { locale: string } }) {
  return <AiConsultingPage locale={params.locale === 'ko' ? 'ko' : 'en'} />
}
