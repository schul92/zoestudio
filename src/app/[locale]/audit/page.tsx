import { ogImage } from '@/lib/og'
import type { Metadata } from 'next'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import SiteCheck from '@/components/sitecheck/SiteCheck'
import { SAMPLE, SITE_CHECK } from '@/data/siteCheck'
import { SITE_URL } from '@/lib/siteUrl'

const BASE = SITE_URL
const META = {
  ko: {
    title: `병원 홈페이지 무료 점검: 치과 ${SAMPLE}곳과 비교 | 조이루모스`,
    description: `홈페이지 주소를 넣으면 자물쇠(https), 휴대폰 화면, 검색 제목, ChatGPT 검색 로봇 허용 여부를 바로 확인하고, 직접 조사한 치과 ${SAMPLE}곳과 비교해 드립니다. 이메일 없이 무료입니다.`,
    og: `우리 병원 홈페이지, 어디쯤일까요?`,
  },
  en: {
    title: `Free Clinic Website Check: Compare with ${SAMPLE} Sites | ZOE LUMOS`,
    description: `Type your website address. See if it opens securely, fits a phone and can be read by Google and ChatGPT search, next to ${SAMPLE} dental websites we checked.`,
    og: 'Your clinic website. Where does it stand?',
  },
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const ko = params.locale === 'ko'
  const m = META[ko ? 'ko' : 'en']
  const url = `${BASE}${ko ? '/ko' : ''}/audit`
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: url, languages: { 'x-default': `${BASE}/audit`, en: `${BASE}/audit`, ko: `${BASE}/ko/audit` } },
    openGraph: { images: [ogImage(m.og, ko ? `치과 홈페이지 ${SAMPLE}곳과 비교 · 무료` : `Compared with ${SAMPLE} dental websites · Free`)], title: m.og, description: m.description, url, siteName: 'ZOE LUMOS', locale: ko ? 'ko_KR' : 'en_US', type: 'website' },
  }
}

export default function AuditPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'ko' ? 'ko' : 'en'
  const t = SITE_CHECK[locale]
  const url = `${BASE}${locale === 'ko' ? '/ko' : ''}/audit`
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[t.crumb[0], locale === 'ko' ? `${BASE}/ko` : BASE], [t.crumb[1], url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', '@id': `${url}#tool`, name: t.crumb[1], description: META[locale].description, url,
      applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, provider: { '@id': `${BASE}/#organization` }, inLanguage: locale === 'ko' ? 'ko-KR' : 'en-US',
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ]
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <HeaderWrapper locale={locale} />
      <main className="min-h-screen overflow-x-clip bg-ivory text-ink"><SiteCheck locale={locale} /></main>
      <Footer locale={locale} />
    </>
  )
}
