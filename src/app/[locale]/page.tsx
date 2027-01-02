import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import HeroNew from '@/components/HeroNew'
import LightStory from '@/components/home/LightStory'
import AiConsultingBand from '@/components/sections/AiConsultingBand'
import SiteCheckBand from '@/components/sitecheck/SiteCheckBand'
import HomeContactStrip from '@/components/sections/HomeContactStrip'
import TrustRibbon from '@/components/sections/TrustRibbon'
import NewLaunch from '@/components/sections/NewLaunch'
import ClinicScope from '@/components/sections/ClinicScope'
import CaseScroll from '@/components/sections/CaseScroll'
import AtAGlance, { atAGlanceFaqSchema } from '@/components/sections/AtAGlance'
import { seoConfig, structuredData } from '@/config/seo'
import {
  breadcrumbList,
  webPage,
  selectedWorkItemList,
  baseUrl,
} from '@/config/schemas'
import { SITE_URL } from '@/lib/siteUrl'



const Services = dynamic(() => import('@/components/sections/Services'), {
  ssr: true,
  loading: () => <div className="min-h-[600px] bg-ivory" />
})

const SelectedWork = dynamic(() => import('@/components/sections/SelectedWork'), {
  ssr: true,
  loading: () => <div className="min-h-[600px] bg-ivory" />
})

const Process = dynamic(() => import('@/components/sections/Process'), {
  ssr: true,
  loading: () => <div className="min-h-[600px] bg-bone" />
})

const Proof = dynamic(() => import('@/components/sections/Proof'), {
  ssr: true,
  loading: () => <div className="min-h-[600px] bg-ivory" />
})

const ContactWrapper = dynamic(() => import('@/components/sections/ContactWrapper'), {
  ssr: true,
  loading: () => <div className="min-h-[600px] bg-ivory" />
})

const LocationLinks = dynamic(() => import('@/components/sections/LocationLinks'), {
  ssr: true,
  loading: () => <div className="min-h-[400px] bg-bone" />
})

const BlogRail = dynamic(() => import('@/components/sections/BlogRail'), {
  ssr: true,
  loading: () => <div className="min-h-[600px] bg-ivory" />
})

const PricingTeaser = dynamic(() => import('@/components/sections/PricingTeaser'), {
  ssr: true,
  loading: () => <div className="min-h-[400px] bg-bone" />
})

export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ko' }
  ]
}

// Only /en and /ko are homes. Paths the middleware skips (any *.md, *.txt) land here as a "locale" and used to
// render the homepage with a 200 — a soft 404 that fails Lighthouse's llms-txt and ARD checks.
export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const locale: 'en' | 'ko' = params?.locale === 'ko' ? 'ko' : 'en'
  const seo = seoConfig[locale]
  const baseUrl = SITE_URL

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: locale === 'en' ? baseUrl : `${baseUrl}/ko`,
      languages: {
        'x-default': baseUrl,
        'en': baseUrl,
        'ko': `${baseUrl}/ko`,
      },
    },
    openGraph: {
      title: seo.openGraph.title,
      description: seo.openGraph.description,
      url: locale === 'en' ? baseUrl : `${baseUrl}/ko`,
      siteName: 'ZOE LUMOS',
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      alternateLocale: locale === 'ko' ? 'en_US' : 'ko_KR',
      type: 'website',
      // A page-level openGraph replaces the layout's whole object, so the image has to be restated here.
      // Naver reads og:image as the result thumbnail.
      images: [
        {
          url: `${baseUrl}/api/og?title=${encodeURIComponent(seo.openGraph.title)}&subtitle=${encodeURIComponent(locale === 'ko' ? 'AI 자문 · 병원 · B2B 웹사이트 · 한·영 이중언어' : 'AI consulting & websites for doctors & B2B')}`,
          width: 1200,
          height: 630,
          alt: seo.openGraph.title,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default function Home({ params }: { params: { locale: string } }) {
  const locale: 'en' | 'ko' = params?.locale === 'ko' ? 'ko' : 'en'
  const seo = seoConfig[locale]
  const base = baseUrl()
  const pageUrl = locale === 'ko' ? `${base}/ko` : base

  // Breadcrumbs
  const crumbs = breadcrumbList([
    { name: locale === 'ko' ? '홈' : 'Home', url: locale === 'ko' ? '/ko' : '/' },
  ])

  // WebPage
  const webPageSchema = webPage({
    url: pageUrl,
    name: seo.title,
    description: seo.description,
    inLanguage: locale === 'ko' ? 'ko-KR' : 'en-US',
    breadcrumb: crumbs,
  })

  // Selected Work ItemList
  const worksSchema = selectedWorkItemList([
    {
      name: 'Seoul Choice Dental',
      url: 'https://www.seoulchoicedent.com/',
      image: '/portfolio/seoul-choice-dental-live.jpg',
      year: '2026',
      location: 'Seoul, Korea',
      industry: 'Dental clinic',
      disciplines: ['Web design', '4 languages (KO/EN/JA/ZH)', 'Naver & Google SEO'],
    },
    {
      name: 'TopSkin Clinic Med Spa',
      url: 'https://www.topskinclinicmedspa.com/',
      image: '/portfolio/topskin-clinic-live.jpg',
      year: '2026',
      location: 'Duluth, GA',
      industry: 'Med spa',
      disciplines: ['Web design', '3 languages (EN/KO/VI)', 'Before & after gallery', 'Local SEO'],
    },
    {
      name: 'Nailism',
      url: 'https://www.nailismusa.com/',
      image: '/portfolio/nailism-live.jpg',
      year: '2026',
      location: 'Saddle Brook, NJ',
      industry: 'Salon furniture maker (B2B)',
      disciplines: ['Web design', '3 languages (EN/KO/ES)', '244-design catalog with quote requests'],
    },
    {
      name: 'EndoPia',
      url: 'https://endopiaglobal.com/',
      image: '/portfolio/endopia.jpg',
      year: '2026',
      location: 'United States',
      industry: 'Medical device',
      disciplines: ['Web design', 'Product storytelling', 'SEO'],
    },
    {
      name: 'TJ Flowers',
      url: '/portfolio',
      image: '/portfolio/tj-flowers.jpg',
      year: '2023',
      location: 'Manhattan, NY',
      industry: 'Floral studio',
      disciplines: ['Brand', 'Commerce'],
    },
    {
      name: "Vito's Pizza & Ristorante",
      url: 'https://www.vitospizzaandristorante.com/',
      image: '/portfolio/vitos-pizza.jpg',
      year: '2026',
      location: 'Alpharetta, GA',
      industry: 'Italian restaurant',
      disciplines: ['Web design', 'Online ordering', 'Local SEO'],
    },
    {
      name: 'Salt & Polish',
      url: '/portfolio',
      image: '/portfolio/salt-polish.jpg',
      year: '2024',
      location: 'Fort Lee, NJ',
      industry: 'Wellness studio',
      disciplines: ['Web design', 'Local SEO', 'Booking'],
    },
    {
      name: 'CareK9',
      url: '/portfolio',
      image: '/portfolio/carek9.jpg',
      year: '2024',
      location: 'Edgewater, NJ',
      industry: 'Pet services',
      disciplines: ['Web design', 'Booking', 'CMS'],
    },
    {
      name: 'Kona Coffee Donut',
      url: '/portfolio',
      image: '/portfolio/kona-coffee.jpg',
      year: '2024',
      location: 'Honolulu, HI',
      industry: 'Café & bakery',
      disciplines: ['Brand', 'Web design', 'Shopify'],
    },
    {
      name: 'Mochinut',
      url: '/portfolio',
      image: '/portfolio/mochinut.jpg',
      year: '2023',
      location: 'Multi-city, US',
      industry: 'Confectionery',
      disciplines: ['E-commerce', 'Rebrand', 'Franchise'],
    },
    {
      name: 'Miguk Story',
      url: 'https://migukstory.com/',
      image: '/portfolio/migukstory.jpg',
      year: '2026',
      location: 'Bilingual, US',
      industry: 'Editorial publication',
      disciplines: ['Editorial', 'CMS', 'Bilingual SEO'],
    },
  ])

  // NOTE: testimonial Review schemas removed 2026-07-04 — the quotes were not
  // verifiable client statements. Re-add only with real, client-approved
  // reviews (ideally mirrored from the Google Business Profile).

  return (
    <div className="relative">
      {/* WebPage + BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      {/* FAQPage mirrors the visible At a glance section */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(atAGlanceFaqSchema(locale, pageUrl)) }}
      />
      {/* Selected Work ItemList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(worksSchema) }}
      />
      {/* Service schema — render on homepage */}
      {structuredData.services.map((service, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
        />
      ))}
      <HeaderWrapper locale={locale} />
      <main className="min-h-screen relative overflow-x-clip">
        <HeroNew locale={locale} />
        <SiteCheckBand locale={locale} />
        <LightStory locale={locale} />
        <AiConsultingBand locale={locale} />
        <HomeContactStrip locale={locale} />
        <TrustRibbon locale={locale} />
        <NewLaunch locale={locale} />
        <ClinicScope locale={locale} />
        <Services locale={locale} />
        <SelectedWork locale={locale} sectionNumber="02" skipNew />
        <AtAGlance locale={locale} />
        <CaseScroll locale={locale} />
        <Process locale={locale} sectionNumber="03" />
        <Proof locale={locale} sectionNumber="04" />
        <PricingTeaser locale={locale} />
        <ContactWrapper locale={locale} sectionNumber="06" />
        <BlogRail locale={locale} sectionNumber="07" />
        <LocationLinks locale={locale} sectionNumber="08" />
      </main>
      <Footer locale={locale} />
    </div>
  )
}
