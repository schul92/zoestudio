import type { Metadata } from 'next'
import VideoPage, { VIDEO_META } from '@/components/VideoPage'
import { VIDEO_PATH } from '@/data/clinicScope'
import { SITE_URL } from '@/lib/siteUrl'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = params.locale === 'ko' ? 'ko' : 'en'
  const en = `${SITE_URL}${VIDEO_PATH}`
  const ko = `${SITE_URL}/ko${VIDEO_PATH}`
  const url = locale === 'ko' ? ko : en
  const { title, description } = VIDEO_META[locale]
  const images = [{ url: `${SITE_URL}/shorts/og.jpg`, width: 1200, height: 630, alt: title }]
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
  return <VideoPage locale={params.locale === 'ko' ? 'ko' : 'en'} />
}
