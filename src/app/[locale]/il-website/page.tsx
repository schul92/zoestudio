import { ogImage } from '@/lib/og'
import { Metadata } from 'next'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import Contact from '@/components/sections/Contact'
import Link from 'next/link'
import { Building2, Globe, Search } from 'lucide-react'
import { SITE_URL } from '@/lib/siteUrl'

export async function generateStaticParams() { return [{ locale: 'en' }, { locale: 'ko' }] }

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = params.locale as 'en' | 'ko'
  const baseUrl = SITE_URL
  if (locale === 'ko') {
    return {
      title: '일리노이 웹사이트 제작 전문 | 시카고 한인 비즈니스 웹개발 | ZOE LUMOS',
      description: '일리노이 웹사이트 제작 전문. 시카고, 글렌뷰, 나일스, 마운트프로스펙트 한인 비즈니스를 위한 전문 웹사이트 개발.',
      keywords: '일리노이 웹사이트, 시카고 웹사이트 제작, 글렌뷰 웹사이트, 나일스 웹사이트, 일리노이 SEO',
      openGraph: { images: [ogImage('일리노이 웹사이트 제작 전문 - ZOE LUMOS')], title: '일리노이 웹사이트 제작 전문 - ZOE LUMOS', url: `${baseUrl}/ko/일리노이-웹사이트`, siteName: 'ZOE LUMOS', locale: 'ko_KR', type: 'website' },
      alternates: { canonical: `${baseUrl}/ko/일리노이-웹사이트`, languages: { 'x-default': `${baseUrl}/il-website`, 'en': `${baseUrl}/il-website`, 'ko': `${baseUrl}/ko/일리노이-웹사이트` } },
      robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
    }
  }
  return {
    title: 'Illinois Website Design & Development | Chicago Korean Web Agency | ZOE LUMOS',
    description: 'Professional website development in Illinois. Web design for Chicago, Glenview, Niles Korean businesses. IL SEO, Google optimization.',
    keywords: 'Illinois website, IL web design, Chicago Korean website, Glenview website, Niles website, IL SEO',
    openGraph: { images: [ogImage('Illinois Website Design - ZOE LUMOS')], title: 'Illinois Website Design - ZOE LUMOS', url: `${baseUrl}/il-website`, siteName: 'ZOE LUMOS', locale: 'en_US', type: 'website' },
    alternates: { canonical: `${baseUrl}/il-website`, languages: { 'x-default': `${baseUrl}/il-website`, 'en': `${baseUrl}/il-website`, 'ko': `${baseUrl}/ko/일리노이-웹사이트` } },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
  }
}

export default function ILWebsitePage({ params }: { params: { locale: string } }) {
  const locale = params.locale as 'en' | 'ko'
  const baseUrl = SITE_URL
  const ko = locale === 'ko'
  const schema = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'ZOE LUMOS - Illinois Website Design', description: ko ? '일리노이 한인 비즈니스를 위한 웹사이트 제작 전문' : 'Website design for Korean-American businesses in Illinois', url: `${baseUrl}/${ko ? 'ko/' : ''}il-website`, email: 'info@zoelumos.com', areaServed: [{ '@type': 'City', name: 'Chicago' }, { '@type': 'City', name: 'Glenview' }, { '@type': 'City', name: 'Niles' }, { '@type': 'City', name: 'Mount Prospect' }], priceRange: '$900-$4,500' }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeaderWrapper locale={locale} />
      <main className="min-h-screen">
        <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-rose-50 to-white">
          <div className="max-w-7xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-gray-900">{ko ? '일리노이 웹사이트 제작 전문' : 'Illinois Website Design & Development'}</h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">{ko ? '시카고, 글렌뷰, 나일스 - 일리노이 전 지역 한인 비즈니스를 위한 웹사이트' : 'Web development for Chicago, Glenview, Niles Korean businesses.'}</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href={`/${ko ? 'ko/' : ''}pricing`} className="px-8 py-4 bg-black text-white rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors">{ko ? '가격 보기' : 'View Pricing'}</Link>
              <Link href="#contact" className="px-8 py-4 bg-white text-black border-2 border-black rounded-lg font-bold text-lg hover:bg-gray-50 transition-colors">{ko ? '무료 상담' : 'Free Consultation'}</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
              {[{ name: ko ? '시카고' : 'Chicago' }, { name: ko ? '글렌뷰' : 'Glenview' }, { name: ko ? '나일스' : 'Niles' }, { name: ko ? '마운트프로스펙트' : 'Mount Prospect' }, { name: ko ? '링컨우드' : 'Lincolnwood' }, { name: ko ? '스코키' : 'Skokie' }].map((city) => (
                <div key={city.name} className="bg-white p-4 rounded-lg border-2 border-gray-200 text-center"><p className="font-bold text-gray-900">{city.name}</p><p className="text-sm text-gray-600">{ko ? '서비스 지역' : 'Service Area'}</p></div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-20 px-4 bg-white text-gray-900">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{ko ? '왜 일리노이 비즈니스들이 저희를 선택할까요?' : 'Why IL Businesses Choose Us'}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center"><div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4"><Search className="w-8 h-8 text-rose-600" /></div><h3 className="text-xl font-bold mb-2">{ko ? '일리노이 SEO 전문' : 'IL SEO Experts'}</h3><p className="text-gray-600">{ko ? '"시카고 [업종]" 검색에서 찾을 수 있도록' : 'Show up when customers search "Chicago [your business]"'}</p></div>
              <div className="text-center"><div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"><Globe className="w-8 h-8 text-blue-600" /></div><h3 className="text-xl font-bold mb-2">{ko ? '한영 이중언어' : 'Bilingual Korean-English'}</h3><p className="text-gray-600">{ko ? '시카고 한인 고객과 미국 고객 모두를 위한 이중언어 웹사이트' : 'Bilingual websites for Korean and American customers in IL'}</p></div>
              <div className="text-center"><div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"><Building2 className="w-8 h-8 text-orange-600" /></div><h3 className="text-xl font-bold mb-2">{ko ? '화상 미팅 & 카카오톡' : 'Video & KakaoTalk'}</h3><p className="text-gray-600">{ko ? '시차 1시간. 화상 미팅과 카카오톡 상담' : 'Only 1 hour time difference. Video and KakaoTalk consultations'}</p></div>
            </div>
          </div>
        </section>
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  )
}
