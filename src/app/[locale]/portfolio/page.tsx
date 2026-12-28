import { Metadata } from 'next'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import PortfolioClient from './PortfolioClient'
import { SITE_URL } from '@/lib/siteUrl'

export async function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ko' }
  ]
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const locale = params.locale as 'en' | 'ko'
  const baseUrl = SITE_URL

  const metadata = {
    en: {
      title: 'Our Work - Portfolio | ZOE LUMOS',
      description: 'Portfolio of websites for doctors, dental clinics, med spas, medical-device and B2B companies, plus the local brands we\'ve launched across the US since 2019.',
      ogAlt: 'Seoul Choice Dental website by ZOE LUMOS — tooth-chart home screen, launched November 2026',
    },
    ko: {
      title: '포트폴리오 - 제작 사례 | ZOE LUMOS',
      description: '병원·치과·메드스파·의료기기·B2B 기업 웹사이트 제작 사례와, 2019년부터 미국 전역에서 함께 런칭한 브랜드들의 포트폴리오입니다.',
      ogAlt: 'ZOE LUMOS가 제작한 서울초이스치과의원 홈페이지 — 치아 그림 첫 화면, 2026년 11월 오픈',
    }
  }

  return {
    title: metadata[locale].title,
    description: metadata[locale].description,
    alternates: {
      canonical: locale === 'en' ? `${baseUrl}/portfolio` : `${baseUrl}/ko/portfolio`,
      languages: {
        'x-default': `${baseUrl}/portfolio`,
        'en': `${baseUrl}/portfolio`,
        'ko': `${baseUrl}/ko/portfolio`,
      },
    },
    openGraph: {
      title: metadata[locale].title,
      description: metadata[locale].description,
      url: locale === 'en' ? `${baseUrl}/portfolio` : `${baseUrl}/ko/portfolio`,
      siteName: 'ZOE LUMOS',
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      alternateLocale: locale === 'ko' ? 'en_US' : 'ko_KR',
      type: 'website',
      images: [{ url: `${baseUrl}/portfolio/seoul-choice-dental-live.jpg`, width: 1600, height: 1000, alt: metadata[locale].ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: metadata[locale].title,
      description: metadata[locale].description,
      images: [`${baseUrl}/portfolio/seoul-choice-dental-live.jpg`],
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

const projects = [
  {
    id: 'seoul-choice-dental',
    url: 'https://www.seoulchoicedent.com/',
    // 5:4 crop of the same screen: this page's frames are 5:4, so the 16:10 home image would clip the headline.
    image: '/portfolio/seoul-choice-dental-live-5x4.jpg',
    status: 'new' as const,
    launched: '2026-11',
    caseStudy: 'seoul-dental-clinic-website-case-study',
    // Same @id as the clinic's own Dentist schema and the case study's `about`, so Google/AI engines merge the entity.
    entity: {
      '@type': ['Dentist', 'MedicalClinic'],
      '@id': 'https://www.seoulchoicedent.com/#clinic',
      name: '서울초이스치과의원',
      alternateName: 'Seoul Choice Dental Clinic',
      url: 'https://www.seoulchoicedent.com/',
      address: { '@type': 'PostalAddress', addressLocality: '영등포구', addressRegion: '서울특별시', addressCountry: 'KR' },
    },
    en: {
      title: 'Seoul Choice Dental',
      category: 'Dental Clinic / New Website · Seoul, Korea',
      description: 'New website for a dental clinic near Dangsan and Mullae stations in Yeongdeungpo, Seoul, launched November 2026: 19 treatment pages, 132 pages in Korean, English, Japanese and Chinese, live opening-hours status, and Naver and Google search setup with Dentist structured data. Since launch we also make its 3D YouTube Shorts and run its articles, card news, Naver Place and ads.',
      services: ['Website Design', '4 Languages', '3D Shorts & Reels', 'Naver & Google Ads'],
    },
    ko: {
      title: '서울초이스치과의원',
      category: '치과의원 / 홈페이지 리뉴얼 · 서울 영등포',
      description: '서울 영등포구 당산역·문래역 인근 치과의원 홈페이지를 새로 만들어 2026년 11월에 오픈했습니다. 진료별 안내 19개, 한국어·영어·일본어·중국어 4개 국어 132페이지, 실시간 진료 상태 표시, 네이버·구글 검색 등록과 치과 구조화 데이터까지. 오픈한 뒤에는 3D 유튜브 쇼츠, 블로그, 카드뉴스, 네이버 플레이스와 광고도 맡고 있습니다.',
      services: ['웹사이트 디자인', '4개 국어', '3D 쇼츠 · 릴스', '네이버·구글 광고'],
    },
  },
  {
    id: 'topskin-clinic',
    url: 'https://www.topskinclinicmedspa.com/',
    image: '/portfolio/topskin-clinic-live-5x4.jpg',
    status: 'new' as const,
    launched: '2026-11',
    caseStudy: 'med-spa-website-case-study-duluth-ga',
    // Same @id as the clinic's own MedicalClinic schema on topskinclinicmedspa.com.
    entity: {
      '@type': ['MedicalClinic', 'HealthAndBeautyBusiness'],
      '@id': 'https://www.topskinclinicmedspa.com/#clinic',
      name: 'TopSkin Clinic Med Spa',
      url: 'https://www.topskinclinicmedspa.com/',
      address: { '@type': 'PostalAddress', addressLocality: 'Duluth', addressRegion: 'GA', addressCountry: 'US' },
    },
    en: {
      title: 'TopSkin Clinic Med Spa',
      category: 'Med Spa / New Website · Duluth, GA',
      description: 'New website for a K-beauty med spa on Satellite Boulevard in Duluth, Georgia, launched November 2026: 36 pages in English, Korean and Vietnamese, six treatment pages by skin concern, the clinic’s own before-and-after photos with a drag-to-compare slider, a 3D map to the suite, booking requests straight to the clinic inbox, and every old URL redirected.',
      services: ['Website Design', '3 Languages', 'Before & After Gallery', 'Local SEO'],
    },
    ko: {
      title: 'TopSkin Clinic Med Spa',
      category: '메드스파 / 홈페이지 리뉴얼 · 미국 조지아 둘루스',
      description: '조지아주 둘루스 새틀라이트 대로의 K-뷰티 메드스파 홈페이지를 새로 만들어 2026년 11월에 오픈했습니다. 영어·한국어·베트남어 36페이지, 피부 고민별 시술 안내 6개, 클리닉 환자의 실제 전후 사진(드래그 비교), 클리닉까지 안내하는 3D 지도, 클리닉 메일로 바로 가는 예약 요청, 기존 주소 전부 리디렉션까지.',
      services: ['웹사이트 디자인', '3개 국어', '전후 사진 갤러리', '로컬 SEO'],
    },
  },
  {
    id: 'nailism',
    url: 'https://www.nailismusa.com/',
    image: '/portfolio/nailism-live-5x4.jpg',
    status: 'new' as const,
    b2b: true,
    launched: '2026-11',
    // Same @id as the Organization schema on nailismusa.com.
    entity: {
      '@type': 'Organization',
      '@id': 'https://www.nailismusa.com/#organization',
      name: 'Nailism',
      url: 'https://www.nailismusa.com/',
      address: { '@type': 'PostalAddress', addressLocality: 'Saddle Brook', addressRegion: 'NJ', addressCountry: 'US' },
    },
    en: {
      title: 'Nailism',
      category: 'Salon Furniture Maker (B2B) / New Website · Saddle Brook, NJ',
      description: 'New website for Nailism, a maker of custom pedicure spas and nail salon furniture with a factory and showroom in Saddle Brook, New Jersey and a showroom in Flushing, New York, launched November 2026: 132 pages in English, Korean and Spanish, 244 designs the company has built in 11 categories with a quote request on each, a materials page with vinyl colour charts, showroom hours with FurnitureStore structured data, and the old Wix addresses redirected to their new pages.',
      services: ['Website Design', '3 Languages', 'Product Catalog & Quotes', 'Local SEO'],
    },
    ko: {
      title: 'Nailism (네일리즘)',
      category: '네일살롱 가구 제조 (B2B) / 홈페이지 리뉴얼 · 미국 뉴저지 새들브룩',
      description: '뉴저지 새들브룩에 공장과 쇼룸, 뉴욕 플러싱에 쇼룸을 둔 맞춤 페디큐어 스파·네일살롱 가구 제조사 Nailism의 홈페이지를 새로 만들어 2026년 11월에 오픈했습니다. 영어·한국어·스페인어 132페이지, 직접 제작한 디자인 244개를 11개 카테고리로 정리하고 디자인마다 견적 요청, 비닐 색상표가 있는 자재 페이지, 쇼룸 영업시간과 가구 매장(FurnitureStore) 구조화 데이터, 기존 Wix 주소는 새 페이지로 리디렉션까지.',
      services: ['웹사이트 디자인', '3개 국어', '제품 카탈로그·견적', '로컬 SEO'],
    },
  },
  {
    id: 'endopia',
    url: 'https://endopiaglobal.com/',
    image: '/portfolio/endopia.jpg',
    en: {
      title: 'EndoPia',
      category: 'Medical Device / U.S. Launch',
      description: "U.S. launch site for EndoPia's TISE digital spinal endoscope — an FDA 510(k)-cleared device. Product, surgeon training, events and investor pages, built for surgeons and partners.",
      services: ['Website Design', 'Product Storytelling', 'SEO', 'Contact & Inquiry Flow'],
    },
    ko: {
      title: 'EndoPia',
      category: '의료기기 / 미국 런칭',
      description: 'FDA 510(k) 인증 디지털 척추 내시경 TISE의 미국 런칭 사이트. 제품·외과의 교육·이벤트·투자 페이지를 외과의사와 파트너를 위해 구축.',
      services: ['웹사이트 디자인', '제품 스토리텔링', 'SEO', '문의·상담 흐름'],
    },
  },
  {
    id: 'tj-flowers',
    url: 'https://tjflowersandevents.com/',
    image: '/portfolio/tj-flowers.jpg',
    en: {
      title: 'TJ Flowers & Events',
      category: 'Flower Shop / E-Commerce',
      description: 'Full Shopify e-commerce build for TJ Flower Shop, a beloved NJ flower shop since 1988. Featuring 66+ orchid varieties, same-day NYC delivery, wedding & event services, and subscription plans.',
      services: ['Shopify Development', 'E-Commerce Design', 'SEO Optimization', 'Product Photography'],
    },
    ko: {
      title: 'TJ Flowers & Events',
      category: '꽃집 / 이커머스',
      description: '1988년부터 운영된 NJ 꽃집 TJ Flower Shop의 Shopify 쇼핑몰 구축. 66종 이상의 난초, 당일 NYC 배달, 웨딩 & 이벤트 서비스, 정기 구독 플랜 제공.',
      services: ['Shopify 개발', '이커머스 디자인', 'SEO 최적화', '상품 사진 촬영'],
    },
  },
  {
    id: 'vitos-pizza',
    url: 'https://www.vitospizzaandristorante.com/',
    image: '/portfolio/vitos-pizza.jpg',
    en: {
      title: "Vito's Pizza & Ristorante",
      category: 'Italian Restaurant / Pizzeria',
      description: "Website for Vito's Pizza & Ristorante, a family-owned Italian restaurant and NY-style pizzeria in Alpharetta, GA. Bold editorial design with online ordering, catering inquiries, menu showcase, and local SEO — backed by 658+ five-star Google reviews.",
      services: ['Website Design', 'Online Ordering', 'Local SEO', 'Catering Funnel'],
    },
    ko: {
      title: "Vito's Pizza & Ristorante",
      category: '이탈리안 레스토랑 / 피자',
      description: '조지아주 알파레타의 가족 운영 이탈리안 레스토랑 & NY 스타일 피자집 Vito\'s Pizza & Ristorante 웹사이트. 대담한 에디토리얼 디자인 + 온라인 주문 + 케이터링 문의 + 메뉴 소개 + 로컬 SEO. 구글 별 5개 리뷰 658개 이상.',
      services: ['웹사이트 디자인', '온라인 주문', '로컬 SEO', '케이터링 퍼널'],
    },
  },
  {
    id: 'salt-polish',
    url: 'https://saltpolish.com/',
    image: '/portfolio/salt-polish.jpg',
    en: {
      title: 'Salt & Polish Nail Bar',
      category: 'Beauty / Nail Salon',
      description: 'Elegant website for a non-toxic, vegan nail salon in Waltham, MA. Features service menus, gallery, FAQ section, and a clean design reflecting the brand\'s commitment to health-conscious beauty.',
      services: ['Website Design', 'SEO Optimization', 'Mobile Responsive', 'Brand Identity'],
    },
    ko: {
      title: 'Salt & Polish Nail Bar',
      category: '뷰티 / 네일 살롱',
      description: 'MA 월섬에 위치한 비건·무독성 네일 살롱을 위한 세련된 웹사이트. 서비스 메뉴, 갤러리, FAQ 섹션과 건강을 중시하는 브랜드 철학을 반영한 클린 디자인.',
      services: ['웹사이트 디자인', 'SEO 최적화', '모바일 반응형', '브랜드 아이덴티티'],
    },
  },
  {
    id: 'carek9',
    url: 'https://carek9.com/',
    image: '/portfolio/carek9.jpg',
    en: {
      title: 'CareK9',
      category: 'Pet Products / E-Commerce',
      description: 'Shopify e-commerce store for CareK9, a premium natural dog treat and paw care brand. Features product collections, a Care Magazine blog, and integrated payment processing with free shipping tiers.',
      services: ['Shopify Development', 'E-Commerce Design', 'SEO Optimization', 'Brand Identity'],
    },
    ko: {
      title: 'CareK9',
      category: '반려동물 용품 / 이커머스',
      description: '프리미엄 천연 강아지 간식 & 발 관리 브랜드 CareK9의 Shopify 쇼핑몰 구축. 상품 컬렉션, Care Magazine 블로그, 결제 시스템 및 무료 배송 기능 포함.',
      services: ['Shopify 개발', '이커머스 디자인', 'SEO 최적화', '브랜드 아이덴티티'],
    },
  },
  {
    id: 'kona-coffee',
    url: 'https://konacoffeedonut.com/',
    image: '/portfolio/kona-coffee.jpg',
    en: {
      title: 'Kona Coffee & Donut',
      category: 'Restaurant / Cafe',
      description: 'A beautiful website for a local coffee and donut shop featuring an elegant design, online menu, and location information.',
      services: ['Website Design', 'SEO Optimization', 'Mobile Responsive'],
    },
    ko: {
      title: 'Kona Coffee & Donut',
      category: '레스토랑 / 카페',
      description: '지역 커피 & 도넛 전문점을 위한 세련된 웹사이트. 온라인 메뉴, 매장 위치 정보 등을 포함한 아름다운 디자인.',
      services: ['웹사이트 디자인', 'SEO 최적화', '모바일 반응형'],
    },
  },
  {
    id: 'mochinut',
    url: 'https://www.mochinutnynj.com/',
    image: '/portfolio/mochinut.jpg',
    en: {
      title: 'Mochinut NY/NJ',
      category: 'Food & Beverage',
      description: 'Modern website for the popular Mochinut franchise locations in New York and New Jersey, featuring menu showcase and store locations.',
      services: ['Website Design', 'Multi-location Setup', 'Brand Integration'],
    },
    ko: {
      title: 'Mochinut NY/NJ',
      category: '식음료',
      description: '뉴욕과 뉴저지의 인기 모찌넛 프랜차이즈 매장을 위한 모던한 웹사이트. 메뉴 소개 및 매장 위치 정보 제공.',
      services: ['웹사이트 디자인', '다중 매장 설정', '브랜드 통합'],
    },
  },
  {
    id: 'migukstory',
    url: 'https://migukstory.com/',
    image: '/portfolio/migukstory.jpg',
    en: {
      title: 'Miguk Story (미국 스토리)',
      category: 'Editorial / Publication',
      description: 'Editorial publication for Korean-Americans — verified guides on immigration, taxes, healthcare, education, retirement, and community news. Clean magazine-style design with bilingual category navigation, fast load times, and a structured editorial workflow.',
      services: ['Editorial Design', 'CMS Architecture', 'Bilingual SEO', 'Performance Engineering'],
    },
    ko: {
      title: '미국 스토리 (Miguk Story)',
      category: '에디토리얼 / 퍼블리케이션',
      description: '재미한인을 위한 에디토리얼 퍼블리케이션 — 이민·비자, 세금·재테크, 건강·보험, 교육·자녀, 은퇴·연금, 한인 커뮤니티 검증 가이드. 매거진 스타일의 깔끔한 디자인 + 이중언어 카테고리 네비게이션 + 빠른 로딩 + 구조화된 편집 워크플로우.',
      services: ['에디토리얼 디자인', 'CMS 구조 설계', '이중언어 SEO', '성능 최적화'],
    },
  },
]

const content = {
  en: {
    hero: {
      subtitle: 'Our Work',
      title: 'Portfolio',
      description: 'Websites for doctors, medical companies and B2B teams, plus the brands we\'ve launched since 2019. Real projects, real results.',
    },
    viewSite: 'Visit Website',
    inProgress: 'In progress · Launching soon',
    servicesLabel: 'Services Provided',
    cta: {
      title: 'Ready to Start Your Project?',
      description: 'Let us create a stunning website that drives results for your business.',
      button: 'Get Free Quote',
    },
  },
  ko: {
    hero: {
      subtitle: '제작 사례',
      title: '포트폴리오',
      description: '병원·의료기업·B2B 웹사이트, 그리고 2019년부터 함께 런칭한 브랜드들. 실제 프로젝트, 실제 결과입니다.',
    },
    viewSite: '웹사이트 방문',
    inProgress: '제작 중 · 오픈 준비 중',
    servicesLabel: '제공된 서비스',
    cta: {
      title: '프로젝트를 시작할 준비가 되셨나요?',
      description: '비즈니스 성과를 이끌어내는 멋진 웹사이트를 만들어 드립니다.',
      button: '무료 견적 받기',
    },
  },
}

export default function PortfolioPage({ params }: { params: { locale: string } }) {
  const locale = params.locale as 'en' | 'ko'
  const t = content[locale]
  const localizedProjects = projects.map(project => ({
    ...project,
    ...project[locale],
  }))

  const baseUrl = SITE_URL
  const prefix = locale === 'ko' ? '/ko' : ''
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: locale === 'ko' ? '홈' : 'Home', item: `${baseUrl}${prefix || ''}` },
      { '@type': 'ListItem', position: 2, name: t.hero.title, item: `${baseUrl}${prefix}/portfolio` },
    ],
  }
  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${baseUrl}${prefix}/portfolio#collection`,
    url: `${baseUrl}${prefix}/portfolio`,
    name: t.hero.title,
    description: t.hero.description,
    inLanguage: locale === 'ko' ? 'ko-KR' : 'en-US',
    isPartOf: { '@id': `${baseUrl}/#website` },
    publisher: { '@id': `${baseUrl}/#organization` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: localizedProjects.length,
      itemListElement: localizedProjects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': ['CreativeWork', 'WebSite'],
          name: p.title,
          url: p.url,
          image: `${baseUrl}${p.image}`,
          description: p.description,
          about: 'entity' in p && p.entity ? p.entity : p.category,
          genre: p.category,
          keywords: p.services.join(', '),
          creator: { '@id': `${baseUrl}/#organization` },
          ...('launched' in p && p.launched ? { dateCreated: p.launched, datePublished: p.launched } : {}),
          ...('caseStudy' in p && p.caseStudy
            ? { subjectOf: { '@type': 'Article', url: `${baseUrl}${prefix}/blog/${p.caseStudy}` } }
            : {}),
        },
      })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />
      <HeaderWrapper locale={locale} />
      <PortfolioClient t={t} projects={localizedProjects} locale={locale} />
      <Footer locale={locale} />
    </>
  )
}
