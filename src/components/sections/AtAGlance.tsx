// Short, server-rendered answers to the four questions every visitor (and AI assistant) asks first.
// The same text feeds the FAQPage JSON-LD on the home page, so what's marked up is what's visible.

type QA = { q: string; a: string }

const AT_A_GLANCE: Record<'en' | 'ko', QA[]> = {
  en: [
    {
      q: 'What does Zoe Lumos do?',
      a: 'Two things. AI consulting: we advise on where AI fits in a company and, if you want, build it and connect it to your systems. And bilingual (Korean · English) websites for doctors and B2B companies: practice sites with online booking, B2B sites, customer portals and system integrations, plus Shopify stores. SEO and AI-search optimization are built in from day one.',
    },
    {
      q: 'Who is it for?',
      a: 'Doctors first: dental, medical and hospital practices in the US and in Korea (Seoul Choice Dental in Yeongdeungpo, Seoul, launched November 2026 with 132 pages in 4 languages), medical-device makers, and B2B companies such as distributors, logistics firms, manufacturers and Korean HQs entering the U.S. We also build for Korean-American local businesses: restaurants, salons, churches, academies and Shopify stores.',
    },
    {
      q: 'How much does it cost?',
      a: 'Standard builds are $900–$4,500 one-time (Basic, Standard, Store). Premium builds for clinics and multi-language sites are $4,500–$8,500, and Signature builds start at $12,000. Monthly care plans are $59, $149, $249 or $599. AI advice is quoted per scope; AI builds, B2B and logistics systems start at $3,500 (EDI from $8,000, WMS dashboards from $20,000). Every price is published on the pricing page.',
    },
    {
      q: 'How long does it take?',
      a: 'Most builds launch in 2–6 weeks: a website in 2–3 weeks, a Shopify store in 4–6 weeks.',
    },
  ],
  ko: [
    {
      q: 'Zoe Lumos는 무엇을 하나요?',
      a: '두 가지입니다. 회사 어디에 AI를 쓸지 자문하고 필요하면 직접 만들어 연결하는 AI 컨설팅, 그리고 의사·병원과 B2B 기업을 위한 한국어·영어 웹사이트입니다. 온라인 예약이 되는 병원 홈페이지, B2B 사이트·고객 포털·시스템 연동, 그리고 Shopify 쇼핑몰까지. SEO와 AI 검색 최적화는 처음부터 포함됩니다.',
    },
    {
      q: '누구를 위한 서비스인가요?',
      a: '의사가 첫 번째 고객입니다. 미국과 한국의 치과·의원·병원 (2026년 11월 오픈한 서울 영등포 서울초이스치과의원은 4개 국어 132페이지), 의료기기 회사, 그리고 유통·물류·제조·미국 진출 기업 같은 B2B 고객. 미국 전역의 한인 식당·뷰티샵·교회·학원·Shopify 쇼핑몰도 만듭니다.',
    },
    {
      q: '비용은 얼마인가요?',
      a: '기본 제작은 1회 $900–$4,500 (기본·일반·스토어)이고, 병원·다국어 사이트를 위한 프리미엄은 $4,500–$8,500, 시그니처는 $12,000부터입니다. 월 관리 플랜은 $59, $149, $249, $599입니다. AI 자문은 범위별 견적, AI 구축과 B2B·물류 시스템은 $3,500부터 (EDI 연동 $8,000부터, WMS 대시보드 $20,000부터). 모든 가격은 가격 페이지에 공개되어 있습니다.',
    },
    {
      q: '기간은 얼마나 걸리나요?',
      a: '대부분 2–6주 안에 런칭합니다. 홈페이지는 2–3주, Shopify 쇼핑몰은 4–6주입니다.',
    },
  ],
}

export function atAGlanceFaqSchema(locale: string, url: string) {
  const items = AT_A_GLANCE[locale === 'ko' ? 'ko' : 'en']
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#at-a-glance`,
    inLanguage: locale === 'ko' ? 'ko-KR' : 'en-US',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }
}

export default function AtAGlance({ locale = 'en' }: { locale?: string }) {
  const isKo = locale === 'ko'
  const items = AT_A_GLANCE[isKo ? 'ko' : 'en']

  return (
    <section id="at-a-glance" className="bg-ivory section-pad" aria-labelledby="glance-title">
      <div className="container-edge">
        <p className="text-[15px] font-semibold text-gold">{isKo ? '한눈에 보기' : 'At a glance'}</p>
        <h2 id="glance-title" className="mt-3 font-display text-display-lg text-ink text-balance">
          {isKo ? '자주 묻는 네 가지, ' : 'Four answers, '}
          <em>{isKo ? '짧게.' : 'up front.'}</em>
        </h2>
        <dl data-reveal-group className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {items.map((it) => (
            <div key={it.q} className="kn-card p-6 md:p-7">
              <dt className="text-[19px] md:text-[21px] font-semibold tracking-[-0.03em] text-ink">{it.q}</dt>
              <dd className="mt-3 text-[15px] md:text-[16px] leading-[1.6] text-graphite">{it.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
