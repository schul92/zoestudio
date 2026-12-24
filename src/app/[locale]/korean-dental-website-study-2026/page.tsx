import type { Metadata } from 'next'
import ClinicStudyPage, { STUDY_META, STUDY_COVER } from '@/components/ClinicStudyPage'
import { CLINIC_STUDY_PATH } from '@/data/clinicStudy'
import { SITE_URL } from '@/lib/siteUrl'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = params.locale === 'ko' ? 'ko' : 'en'
  const en = `${SITE_URL}${CLINIC_STUDY_PATH}`
  const ko = `${SITE_URL}/ko${CLINIC_STUDY_PATH}`
  const url = locale === 'ko' ? ko : en
  const { title, description } = STUDY_META[locale]
  const images = [{ url: `${SITE_URL}${STUDY_COVER}`, width: 1376, height: 768, alt: title }]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { 'x-default': en, en, ko } },
    openGraph: { title, description, url, siteName: 'ZOE LUMOS', locale: locale === 'ko' ? 'ko_KR' : 'en_US', type: 'article', images },
    twitter: { card: 'summary_large_image', title, description, images: [images[0].url] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  }
}

export default function Page({ params }: { params: { locale: string } }) {
  return <ClinicStudyPage locale={params.locale === 'ko' ? 'ko' : 'en'} />
}
