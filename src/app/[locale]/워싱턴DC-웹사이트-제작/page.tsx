import { ogImage } from '@/lib/og'
import { Metadata } from 'next'
import KoreanCityPage from '@/components/templates/KoreanCityPage'
import { koreanCities } from '@/data/koreanCities'
import { SITE_URL } from '@/lib/siteUrl'

const cityData = koreanCities.find(c => c.slug === 'washington-dc-korean-web-design')!

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = 'ko' as 'ko'
  const baseUrl = SITE_URL
  const enUrl = `${baseUrl}/washington-dc-korean-web-design`
  const koUrl = `${baseUrl}/ko/워싱턴DC-웹사이트-제작`

  if (locale === 'ko') {
    return {
      title: `${cityData.city.ko} 한인 웹디자인 | ${cityData.city.en} Korean Web Design | ZOE LUMOS`,
      description: `${cityData.city.ko} 한인 비즈니스를 위한 웹디자인 에이전시. 한영 이중언어 웹사이트, 구글 SEO, 카카오톡 연동. ${cityData.neighborhoods.slice(0, 4).map(n => n.ko).join(', ')} 전역 서비스. 100% 한국어 상담.`,
      keywords: `${cityData.city.ko} 웹사이트 제작, ${cityData.city.ko} 한인 웹디자인, ${cityData.city.ko} 홈페이지 제작, ${cityData.city.ko} 한인 마케팅, ${cityData.city.ko} SEO, ${cityData.city.ko} 한인 쇼핑몰, ${cityData.region.ko} 한인 웹사이트, 미국 웹사이트 제작, 미국 한인 웹에이전시`,
      openGraph: { images: [ogImage(`${cityData.city.ko} 한인 웹디자인 - ZOE LUMOS`)], title: `${cityData.city.ko} 한인 웹디자인 - ZOE LUMOS`, description: cityData.hubDescription.ko, url: koUrl, siteName: 'ZOE LUMOS', locale: 'ko_KR', alternateLocale: 'en_US', type: 'website' },
      alternates: { canonical: koUrl, languages: { 'x-default': enUrl, en: enUrl, ko: koUrl } },
      robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large' as const, 'max-snippet': -1 } },
    }
  }

  return {
    title: `${cityData.city.en} Korean Web Design | Korean-American Web Agency | ZOE LUMOS`,
    description: `Korean web design agency for ${cityData.city.en} businesses. Bilingual Korean-English websites, local SEO, KakaoTalk integration. Serving ${cityData.neighborhoods.slice(0, 4).map(n => n.en).join(', ')} & all of ${cityData.region.en}.`,
    keywords: `korean web design ${cityData.city.en.toLowerCase()}, korean american web design ${cityData.city.en.toLowerCase()}, ${cityData.city.en.toLowerCase()} korean website, bilingual web design ${cityData.city.en.toLowerCase()}, korean marketing agency ${cityData.city.en.toLowerCase()}, korean business website ${cityData.region.en.toLowerCase()}, korean seo ${cityData.city.en.toLowerCase()}, korean web developer ${cityData.city.en.toLowerCase()}`,
    openGraph: { images: [ogImage(`${cityData.city.en} Korean Web Design - ZOE LUMOS`)], title: `${cityData.city.en} Korean Web Design - ZOE LUMOS`, description: cityData.hubDescription.en, url: enUrl, siteName: 'ZOE LUMOS', locale: 'en_US', alternateLocale: 'ko_KR', type: 'website' },
    alternates: { canonical: enUrl, languages: { 'x-default': enUrl, en: enUrl, ko: koUrl } },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large' as const, 'max-snippet': -1 } },
  }
}

export default function Page({ params }: { params: { locale: string } }) {
  const locale = 'ko' as 'ko'
  const baseUrl = SITE_URL
  return <KoreanCityPage data={cityData} locale={locale} baseUrl={baseUrl} />
}
