import { ogImage } from '@/lib/og'
import type { Metadata } from 'next'
import Link from 'next/link'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import { SITE_URL } from '@/lib/siteUrl'

const BASE = SITE_URL

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const locale = params.locale === 'ko' ? 'ko' : 'en'
  const enUrl = `${BASE}/services/kakaotalk-marketing-usa`
  const koUrl = `${BASE}/ko/services/kakaotalk-marketing-usa`
  const url = locale === 'ko' ? koUrl : enUrl
  return {
    title:
      locale === 'ko'
        ? '카카오톡 광고 대행 · 채널 운영 (미국 업체) | 비용 공개 | 조이루모스'
        : 'KakaoTalk Advertising Agency: Paid Ads & Channel Setup for US Businesses | ZOE LUMOS',
    description:
      locale === 'ko'
        ? '미국 한인 비즈니스를 위한 카카오톡 채널·알림톡·광고 셋업. 가입과 카카오 승인, 한국어 · 영어 메시지, 예약 시스템 연동까지. 발송 단가와 월 예산을 그대로 공개합니다.'
        : 'We set up and run KakaoTalk paid ads, Channels and automatic messages for US businesses, from Kakao approval to monthly runs. See per-message cost and budgets.',
    alternates: {
      canonical: url,
      languages: { 'x-default': enUrl, en: enUrl, ko: koUrl },
    },
    openGraph: {
      images: [ogImage(locale === 'ko'
          ? '카카오톡 마케팅·광고 대행 (미국 한인 비즈니스)'
          : 'KakaoTalk Marketing & Advertising for US Korean Businesses')],
      title:
        locale === 'ko'
          ? '카카오톡 마케팅·광고 대행 (미국 한인 비즈니스)'
          : 'KakaoTalk Marketing & Advertising for US Korean Businesses',
      description:
        locale === 'ko'
          ? '카카오톡 채널·알림톡·광고 — 가입부터 운영까지, 비용 공개.'
          : 'KakaoTalk Channel, alimtalk & ads — from account approval to monthly runs, with costs.',
      url,
      siteName: 'ZOE LUMOS',
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
    },
    robots: { index: true, follow: true },
  }
}

const COPY = {
  en: {
    eyebrow: 'Service · KakaoTalk Advertising Agency & Paid Ad Services',
    h1Lead: 'KakaoTalk advertising agency',
    h1Sub: 'marketing that pays for itself.',
    intro:
      'Zoe Lumos sets up KakaoTalk Channels, automatic messages and paid ads for Korean-American businesses across the US, in Korean and English. We connect the channel to your website and booking system. Messages to people who already added your channel cost 15 to 20 KRW each, so we start there and add paid ads once the channel works.',
    whatTitle: 'What our KakaoTalk paid ad services set up',
    whatItems: [
      'KakaoTalk Channel + bizmessage account — registration and Kakao approval handled for you',
      'Alimtalk (transactional) — reservation confirmations, order-ready alerts, waitlist updates',
      'Channel messages (marketing) — promotions, new-menu announcements, birthday and win-back coupons',
      'POS / booking integration — Toast, Square, Yelp/OpenTable webhooks so sends trigger automatically',
      'Bilingual templates (Korean + English) — written and submitted for Kakao approval',
      'US display ads on Kakao Global DSP — set up only when the numbers support it',
      'Measurement — unique codes and tracked links so every campaign reports revenue per send',
    ],
    qaTitle: 'KakaoTalk advertising — straight answers',
    qa: [
      {
        q: 'How much does KakaoTalk advertising cost?',
        a: 'Kakao charges 15 KRW per message to all your channel friends and 20 KRW for a targeted message, before VAT. US display ads are bought per 1,000 views, with bids from $3 to $150. AlimTalk prices depend on the messaging provider. If you want us to manage campaigns, that adds $500–$2,000/month on top of ad spend.',
      },
      {
        q: 'Can a US business run KakaoTalk ads?',
        a: 'Yes. US businesses can open a KakaoTalk Channel, apply for the business badge, and run display ads on Kakao Global DSP, Kakao\'s ad platform for North America and Japan. You do not need a Korean company. Kakao also publishes a list of official agencies for these ads. We are not on that list: we prepare your channel, Korean landing page, creative and tracking, and tell you when an official agency is the better choice.',
      },
      {
        q: 'What is a KakaoTalk Channel and how is it different from ads?',
        a: 'A KakaoTalk Channel is your business profile inside KakaoTalk. Customers add it, ask questions there and receive your messages. Ads are paid placements shown to people who have not added you yet. A business with regular customers usually starts with the channel and adds ads later.',
      },
      {
        q: 'Is KakaoTalk advertising worth it vs Google or Meta ads?',
        a: 'For reaching first-generation Korean immigrants who live in KakaoTalk, yes. But it is a retention and re-engagement channel more than an acquisition channel. The strongest setup uses Google/Meta to acquire new customers and KakaoTalk to retain and re-activate them. Used as your only acquisition channel, KakaoTalk underperforms.',
      },
      {
        q: 'Do I need an agency, or can I run it myself?',
        a: 'The build is the hard part; the running is not. An agency earns its fee on Channel/bizmessage approval, bilingual template design, and POS integration. After setup, weekly sends are manageable in-house. For a single location, a fixed-scope build plus self-managed sends is usually the better economics — which is exactly how we scope it.',
      },
      {
        q: 'How do you measure ROI?',
        a: 'Every send carries a unique coupon code or a tracked link, and we divide the revenue tied to it by the total cost. You see that number per campaign every month. We do not quote a typical return in advance, because it depends on your prices and on how many people have added your Channel.',
      },
    ],
    whyTitle: 'Why Zoe Lumos for KakaoTalk advertising',
    why: 'We are a fully bilingual (Korean + English) studio in Fort Lee, NJ that builds the whole stack — website, KakaoTalk, and SEO/GEO — so your Channel connects to a site that actually converts. Fixed-scope build, no monthly retainer trap. Read the full breakdown in our guides: the KakaoTalk Channel setup playbook and the KakaoTalk advertising cost & ROI guide.',
    pricing: 'Fixed-scope KakaoTalk setup, then self-managed or light retainer — no lock-in. Free 30-minute scoping call first.',
    links: 'KakaoTalk guides',
    relatedTitle: 'Related KakaoTalk services & guides',
    r1: 'Google & social ad management (광고대행) →',
    r2: 'KakaoTalk Channel website integration →',
    r3: 'KakaoTalk advertising agency guide (US, 2026) →',
    r4: 'KakaoTalk Channel for US Korean business →',
    cta: 'Start a KakaoTalk setup',
    g1: 'KakaoTalk Channel setup (20-min) →',
    g2: 'KakaoTalk advertising cost & ROI →',
  },
  ko: {
    eyebrow: '서비스 · 카카오톡 광고 대행 · 채널 마케팅',
    h1Lead: '카카오톡 광고 대행,',
    h1Sub: '본전을 뽑는 방식.',
    intro:
      'ZOE LUMOS는 미국 한인 비즈니스의 카카오톡 채널, 자동 메시지, 유료 광고를 한국어와 영어로 준비해 드립니다. 채널을 홈페이지와 예약 시스템에 연결합니다. 이미 채널을 추가한 손님에게 보내는 메시지는 건당 15~20원이라 여기서 시작하고, 채널이 자리 잡으면 유료 광고를 더합니다.',
    whatTitle: '카카오톡 채널 마케팅 셋업 항목',
    whatItems: [
      '카카오톡 채널 + 비즈메시지 계정 — 등록과 카카오 승인 대행',
      '알림톡 (거래성) — 예약 확인, 주문 준비 알림, 웨이팅 업데이트',
      '채널 메시지 (마케팅) — 프로모션, 신메뉴 공지, 생일 쿠폰, 오래 안 오신 손님께 보내는 쿠폰',
      'POS·예약 연동 — Toast, Square, Yelp/OpenTable 웹훅으로 자동 발송',
      '이중언어 템플릿 (한국어 + 영어) — 작성 및 카카오 승인 제출',
      '미국 디스플레이 광고(Kakao Global DSP) — 숫자가 맞을 때만 준비',
      '측정 — 고유 코드·추적 링크로 캠페인마다 발송당 매출 리포트',
    ],
    qaTitle: '카카오톡 광고 — 솔직한 답변',
    qa: [
      {
        q: '카카오톡 광고 대행 비용은? (미국 한인 비즈니스 기준)',
        a: '채널 친구 전체에게 보내는 메시지는 건당 15원, 대상을 골라 보내면 건당 20원이고 부가세는 따로입니다. 미국 디스플레이 광고는 노출 1,000회 단위로 3달러부터 150달러까지 입찰합니다. 알림톡 단가는 발송 업체마다 다릅니다. 캠페인 운영까지 맡기시면 광고비와 별도로 월 $500–$2,000가 추가됩니다.',
      },
      {
        q: '미국 비즈니스도 카카오톡 광고를 집행할 수 있나요?',
        a: '네. 미국 사업자도 채널을 만들고 비즈니스 인증을 신청하고, 북미와 일본용 광고 플랫폼인 Kakao Global DSP에서 디스플레이 광고를 할 수 있습니다. 한국 법인은 필요 없습니다. 카카오는 이 광고의 공식 대행사 목록을 공개하고 있고, 저희는 그 목록에 있는 업체가 아닙니다. 저희는 채널, 한국어 페이지, 광고 소재, 문의 측정을 준비하고, 공식 대행사가 더 맞는 경우에는 그렇게 말씀드립니다.',
      },
      {
        q: '카카오톡 채널과 광고는 어떻게 다른가요?',
        a: '카카오톡 채널은 카카오톡 안에 있는 업체 페이지입니다. 손님이 추가하고, 문의하고, 소식을 받습니다. 광고는 아직 채널을 추가하지 않은 사람에게 돈을 내고 보여 주는 것입니다. 단골이 있는 업체라면 보통 채널부터 시작하고 광고는 나중에 더합니다.',
      },
      {
        q: '구글·메타 광고 대비 카카오톡 광고가 할 가치가 있나요?',
        a: '카카오톡에 사는 1세대 한인 이민자에게 도달하려면 네. 단 획득보다 유지·재참여 채널입니다. 가장 강력한 구성은 구글/메타로 신규 손님을 획득하고 카카오톡으로 유지·재활성화하는 것. 유일한 획득 채널로만 쓰면 성과가 떨어집니다.',
      },
      {
        q: '대행사가 필요한가요, 직접 해도 되나요?',
        a: '어려운 건 구축이지 운영이 아닙니다. 대행사는 채널·비즈메시지 승인, 이중언어 템플릿 디자인, POS 연동에서 값을 합니다. 셋업 후 주간 발송은 자체 운영 가능. 단일 매장이라면 고정 범위 구축 + 자체 운영이 보통 더 경제적이며, 저희도 그렇게 설계합니다.',
      },
      {
        q: 'ROI는 어떻게 측정하나요?',
        a: '모든 발송에 고유 쿠폰 코드나 추적 링크를 넣고 거기서 나온 매출을 총비용으로 나눕니다. 이 숫자를 캠페인별로 매달 보여드립니다. 객단가와 채널 친구 수에 따라 크게 달라서, 평균 수익률을 미리 말씀드리지는 않습니다.',
      },
    ],
    whyTitle: '왜 ZOE LUMOS 카카오톡 광고 대행인가',
    why: '저희는 뉴저지 포트리의 완전한 이중언어(한국어 + 영어) 스튜디오로 전체 스택 — 웹사이트, 카카오톡, SEO/GEO — 을 구축합니다. 그래서 채널이 실제로 전환되는 사이트와 연결됩니다. 고정 범위 구축, 월 리테이너 함정 없음. 자세한 내용은 가이드에서 — 카카오톡 채널 셋업 플레이북과 카카오톡 광고 비용·ROI 가이드.',
    pricing: '고정 범위 카카오톡 셋업, 이후 자체 운영 또는 가벼운 리테이너 — 락인 없음. 무료 30분 스코핑 상담 먼저.',
    links: '카카오톡 가이드',
    relatedTitle: '관련 카카오톡 서비스·가이드',
    r1: '구글·소셜 광고대행 →',
    r2: '카카오톡 채널 웹사이트 연동 →',
    r3: '카카오톡 광고 대행 가이드 (미국, 2026) →',
    r4: '미국 한인 비즈니스 카카오톡 채널 →',
    cta: '카카오톡 셋업 시작하기',
    g1: '카카오톡 채널 셋업 (20분) →',
    g2: '카카오톡 광고 비용·ROI →',
  },
} as const

export default function Page({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'ko' ? 'ko' : 'en'
  const t = COPY[locale]
  const prefix = locale === 'ko' ? '/ko' : ''
  const enUrl = `${BASE}/services/kakaotalk-marketing-usa`
  const koUrl = `${BASE}/ko/services/kakaotalk-marketing-usa`
  const pageUrl = locale === 'ko' ? koUrl : enUrl

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name:
      locale === 'ko'
        ? '카카오톡 마케팅·광고 대행 (미국 한인 비즈니스)'
        : 'KakaoTalk Marketing & Advertising for US Korean Businesses',
    serviceType: locale === 'ko' ? '카카오톡 마케팅 · 광고' : 'KakaoTalk marketing and advertising',
    provider: { '@type': 'Organization', name: 'ZOE LUMOS', url: BASE },
    areaServed: 'US',
    audience: { '@type': 'BusinessAudience', audienceType: 'Korean-American businesses' },
    availableLanguage: ['en', 'ko'],
    url: pageUrl,
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.qa.map((x) => ({
      '@type': 'Question',
      name: x.q,
      acceptedAnswer: { '@type': 'Answer', text: x.a },
    })),
  }

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: locale === 'ko' ? '홈' : 'Home', item: locale === 'ko' ? `${BASE}/ko` : BASE },
      { '@type': 'ListItem', position: 2, name: locale === 'ko' ? '서비스' : 'Services', item: locale === 'ko' ? `${BASE}/ko/services` : `${BASE}/services` },
      { '@type': 'ListItem', position: 3, name: locale === 'ko' ? '카카오톡 마케팅' : 'KakaoTalk Marketing', item: pageUrl },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <HeaderWrapper locale={locale} />
      <main className="bg-ivory text-ink">
        <section className="container-edge pt-32 md:pt-40 pb-16 md:pb-24">
          <div className="overline text-ash mb-8">{t.eyebrow}</div>
          <h1 className="font-display text-display-lg tracking-luxury leading-[1.05]">
            <span className="block">{t.h1Lead}</span>
            <span className="block italic font-light text-gold">{t.h1Sub}</span>
          </h1>
          <p className="mt-10 max-w-2xl text-body-lg text-graphite leading-[1.7]">{t.intro}</p>
        </section>

        <section className="container-edge py-12 md:py-16 border-t border-hairline">
          <h2 className="font-display text-display-sm tracking-luxury mb-8">{t.whatTitle}</h2>
          <ul className="space-y-3 max-w-3xl">
            {t.whatItems.map((it, i) => (
              <li key={i} className="flex gap-4 py-3 border-b border-hairline text-graphite">
                <span className="overline text-ash mt-1">0{i + 1}</span>
                <span className="leading-[1.7]">{it}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="container-edge py-12 md:py-16 border-t border-hairline">
          <h2 className="font-display text-display-sm tracking-luxury mb-10">{t.qaTitle}</h2>
          <div className="space-y-8 max-w-3xl">
            {t.qa.map((x, i) => (
              <div key={i}>
                <h3 className="font-display text-xl md:text-2xl tracking-luxury text-ink mb-3">{x.q}</h3>
                <p className="text-graphite leading-[1.7]">{x.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container-edge py-12 md:py-16 border-t border-hairline">
          <h2 className="font-display text-display-sm tracking-luxury mb-6">{t.whyTitle}</h2>
          <p className="text-body-lg text-graphite leading-[1.7] max-w-3xl">{t.why}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href={`${prefix}/blog/kakaotalk-channel-us-korean-business`} className="overline text-ink hover:text-gold transition-colors">
              {t.g1}
            </Link>
            <Link href={`${prefix}/blog/kakaotalk-advertising-cost-roi-korean-business-2026`} className="overline text-ink hover:text-gold transition-colors">
              {t.g2}
            </Link>
          </div>
        </section>

        <section className="container-edge py-12 md:py-16 border-t border-hairline">
          <p className="font-display text-xl md:text-2xl tracking-luxury max-w-3xl leading-[1.4]">{t.pricing}</p>
        </section>

        <section className="container-edge py-12 md:py-16 border-t border-hairline">
          <h2 className="font-display text-display-sm tracking-luxury mb-8">{t.relatedTitle}</h2>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
            <Link href={`${prefix}/광고대행`} className="block py-4 border-b border-hairline text-graphite hover:text-gold transition-colors leading-[1.7]">
              {t.r1}
            </Link>
            <Link href={`${prefix}/services/kakaotalk-integration`} className="block py-4 border-b border-hairline text-graphite hover:text-gold transition-colors leading-[1.7]">
              {t.r2}
            </Link>
            <Link href={`${prefix}/blog/kakaotalk-advertising-agency-usa-guide-2026`} className="block py-4 border-b border-hairline text-graphite hover:text-gold transition-colors leading-[1.7]">
              {t.r3}
            </Link>
            <Link href={`${prefix}/blog/kakaotalk-channel-us-korean-business`} className="block py-4 border-b border-hairline text-graphite hover:text-gold transition-colors leading-[1.7]">
              {t.r4}
            </Link>
          </div>
        </section>

        <section className="container-edge py-20 md:py-28 border-t border-hairline">
          <Link
            href={`${prefix}/contact`}
            className="inline-flex items-center gap-3 px-8 py-5 rounded-full bg-ink text-ivory text-[16px]"
          >
            {t.cta} <span aria-hidden>→</span>
          </Link>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}
