import Image from 'next/image'
import Link from 'next/link'

const copy = {
  en: {
    eyebrow: 'Zoe Lumos · Fort Lee, NJ · English and Korean',
    h1: 'We build websites for clinics and B2B companies.',
    sub: 'Most recently a 132-page dental site in four languages for Seoul Choice Dental, a med spa in Georgia and a salon furniture maker in New Jersey. Every site is registered with Google and Naver on launch day.',
    shotAlt: 'Seoul Choice Dental home page, built by Zoe Lumos',
    shotName: 'Seoul Choice Dental ↗',
    shotMeta: 'Seoul · opened Nov 2026 · 4 languages, 132 pages',
    cta1: 'Start your project',
    cta2: 'Medical & dental websites',
    cta2Href: '/industries/korean-medical-dental',
    logosLabel: 'Medical, B2B and brand clients we’ve launched',
    scroll: 'Scroll',
    sceneLabel: 'A laptop opens and lights up with client websites built by Zoe Lumos, then a phone slides in.',
    captions: [
      // Order and timing follow CAPTION_RANGES in components/home/lumosStory.ts.
      { label: 'TJ Flowers · NYC', value: '$10,000+', body: 'Revenue within 3 months of the Shopify rebuild.' },
      { label: 'Seoul Choice Dental · Seoul', value: '4 languages · 132 pages', body: 'Dental clinic site launched November 2026, set up for Naver and Google.' },
      { label: 'TJ Flowers · Search', value: '5× visibility', body: 'Search visibility in 6 weeks.' },
      { label: 'Every build', value: '<1.5s load', body: 'Fast on the phone your customers actually use.' },
    ],
  },
  ko: {
    eyebrow: '조이루모스 · 뉴저지 포트리 · 한국어와 영어',
    h1: '병원과 B2B 회사 홈페이지를 만듭니다.',
    sub: '최근에는 서울초이스치과의원 4개 국어 132페이지, 조지아 메드스파, 뉴저지 네일살롱 가구 제조사 사이트를 오픈했습니다. 오픈 날 구글 · 네이버 검색 등록까지 합니다.',
    shotAlt: '조이루모스가 만든 서울초이스치과의원 홈페이지 첫 화면',
    shotName: '서울초이스치과의원 ↗',
    shotMeta: '서울 영등포 · 2026년 11월 오픈 · 4개 국어 132페이지',
    cta1: '프로젝트 시작하기',
    cta2: '병원·치과 홈페이지 보기',
    cta2Href: '/ko/industries/병원-홈페이지-제작',
    logosLabel: '함께 런칭한 의료 · B2B · 브랜드 고객사',
    scroll: '스크롤',
    sceneLabel: '노트북이 열리며 Zoe Lumos가 만든 고객 웹사이트가 켜지고, 이어서 휴대폰이 들어옵니다.',
    captions: [
      { label: 'TJ Flowers · NYC', value: '$10,000+', body: 'Shopify 리빌드 후 3개월 안에 매출.' },
      { label: '서울초이스치과의원 · 서울', value: '4개 국어 · 132페이지', body: '2026년 11월 오픈한 치과 홈페이지. 네이버·구글 검색 등록까지.' },
      { label: 'TJ Flowers · 검색', value: '검색 노출 5배', body: '6주 만에.' },
      { label: '모든 빌드', value: '1.5초 미만 로딩', body: '고객이 실제로 쓰는 휴대폰에서도 빠르게.' },
    ],
  },
} as const

const CLIENT_LOGOS: { name: string; url: string }[] = [
  { name: 'Seoul Choice Dental', url: 'https://www.seoulchoicedent.com/' },
  { name: 'TopSkin Clinic', url: 'https://www.topskinclinicmedspa.com/' },
  { name: 'EndoPia', url: 'https://endopiaglobal.com/' },
  { name: 'Nailism', url: 'https://www.nailismusa.com/' },
  { name: 'TJ Flowers', url: 'https://tjflowersandevents.com/' },
  { name: "Vito's Pizza", url: 'https://www.vitospizzaandristorante.com/' },
  { name: 'Salt & Polish', url: 'https://saltpolish.com/' },
  { name: 'CareK9', url: 'https://carek9.com/' },
  { name: 'Kona Coffee', url: 'https://konacoffeedonut.com/' },
  { name: 'Mochinut', url: 'https://www.mochinutnynj.com/' },
  { name: 'Miguk Story', url: 'https://migukstory.com/' },
]

export default function HeroNew({ locale = 'en' }: { locale?: string }) {
  const ko = locale === 'ko'
  const t = ko ? copy.ko : copy.en
  const prefix = ko ? '/ko' : ''

  return (
    <>
      <section className="pt-28 md:pt-36 pb-4" aria-labelledby="hero-title">
        <div className="container-edge grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 min-w-0">
            <p className="text-[13px] text-ash">{t.eyebrow}</p>
            <h1 id="hero-title" className="mt-5 text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[1.05] tracking-[-0.045em] font-semibold text-ink text-balance">
              {t.h1}
            </h1>
            <p className="mt-6 text-[17px] md:text-[18px] leading-[1.65] text-graphite max-w-[34rem]">{t.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href={`${prefix}/#contact`} className="btn-ink">
                {t.cta1} <span aria-hidden>→</span>
              </Link>
              <Link href={t.cta2Href} className="text-[15px] text-ink underline underline-offset-[6px] decoration-1 decoration-[color:var(--line)] hover:decoration-current">
                {t.cta2}
              </Link>
            </div>
          </div>
          <figure className="lg:col-span-7 min-w-0 m-0">
            <a href="https://www.seoulchoicedent.com/" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-[10px] border border-[color:var(--line)]">
              <Image
                src="/portfolio/seoul-choice-dental-live.jpg"
                alt={t.shotAlt}
                width={1600}
                height={1000}
                priority
                sizes="(max-width: 1024px) 92vw, 760px"
                className="w-full h-auto block"
              />
            </a>
            <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[13px] text-ash">
              <span className="text-ink">{t.shotName}</span>
              <span>{t.shotMeta}</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="bg-ivory pt-14 md:pt-20" aria-label={t.logosLabel}>
        <div className="container-edge pb-6 border-b border-hairline">
          <p className="text-center text-[13px] text-ash">{t.logosLabel}</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {CLIENT_LOGOS.map((logo) => (
              <li key={logo.name}>
                <a
                  href={logo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[17px] md:text-[19px] font-semibold tracking-[-0.02em] text-mute hover:text-ink transition-colors"
                >
                  {logo.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
