import Link from 'next/link'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import AiOrbit from '@/components/ui/AiOrbit'
import { clinicStudy, CLINIC_STUDY_PATH, pct, rnd } from '@/data/clinicStudy'
import { SITE_URL } from '@/lib/siteUrl'

export const AI_SEARCH_PATH = '/ai-search-optimization'
export const AI_SEARCH_COVER = '/covers/ai-search-optimization.jpg'
export const AI_SEARCH_META = {
  en: {
    title: 'AI Search Optimization (GEO): Get Cited by ChatGPT | ZOE LUMOS',
    description: 'We make clinic and B2B websites easy for ChatGPT, Google AI, Perplexity and Naver to read and quote. What works, what nobody can promise, and the price.',
  },
  ko: {
    title: 'AI 검색 최적화(GEO) · ChatGPT 노출 | 병원 · B2B 홈페이지 | 조이루모스',
    description: 'ChatGPT, 구글 AI, 퍼플렉시티, 네이버가 읽고 인용하기 쉬운 홈페이지로 만듭니다. 병원과 B2B 회사, 한국어와 영어. 하는 일, 보장할 수 없는 것, 비용을 그대로 적었습니다.',
  },
}

const STUDY = 'https://arxiv.org/abs/2610.15382'
const OPENAI_BOTS = 'https://developers.openai.com/api/docs/bots'

const COPY = {
  en: {
    crumb: ['Home', 'Services', 'AI search optimization'],
    h1: 'When ChatGPT answers, be one of the names it gives.',
    lead: 'AI search optimization, also called GEO (generative engine optimization), is the work of making a website easy for ChatGPT, Google AI, Perplexity and Naver to open, understand and quote. ZOE LUMOS does it for clinics and B2B companies in the US and Korea, in Korean and English.',
    cta: 'Check my site for free', cta2: 'See prices',
    core: 'AI answer', labels: ['Your website', 'Maps & Place', 'Directories', 'Articles', 'Structured data', 'Reviews', 'Blog posts'],
    drag: 'Drag to turn',
    howTitle: 'How ChatGPT picks its sources',
    how: [
      ['It searches, then chooses.', 'ChatGPT collects candidate pages first and cites only some of them. Pages that match the question closely, and that come up again and again across searches, are cited more often.'],
      ['The same question gives different sources.', 'Researchers repeated 80 questions about 4,200 times in 2026. Fewer than 10% of candidate pages appeared consistently. Site names and brands were steadier than single pages.'],
      ['A Google ranking is not enough.', 'In the same study, Google results alone covered fewer than 10% of the pages ChatGPT cited. SEO still matters, but it is one source among several.'],
    ],
    src: 'Source: study of ChatGPT web search, arXiv 2610.15382 (2026)',
    doTitle: 'What we do',
    do: [
      ['Open the door', 'Test your site as OAI-SearchBot, PerplexityBot, Bingbot, Googlebot and Naver\'s Yeti, and fix robots.txt or a firewall that turns them away.'],
      ['Put the words in the page', 'Text sits in the HTML the server sends, not inside images or late-loading scripts.'],
      ['Answer the real question first', 'One page per question a customer asks, with the price, time, place and limits in the first lines.'],
      ['Say who you are, the same way everywhere', 'Structured data for the clinic or company, and one spelling of the name, address and hours on your site, Google, Naver and directories.'],
      ['Get named on other sites', 'Directories, associations, partners and press. We prepare the texts; every account stays in your name.'],
      ['Measure it', 'GA4 groups visits from ChatGPT, Gemini and Claude under AI Assistant, and Search Console reports clicks from Google AI answers. We also ask the same customer questions several times a month and record who is named.'],
    ],
    noTitle: 'What nobody can promise',
    no: 'No agency can guarantee a place in an AI answer. The answer changes from one run to the next, and the companies behind these tools change how they search. We promise the work and an honest monthly record, not a position.',
    botTitle: 'Which crawler does what',
    botCols: ['Crawler', 'Company', 'Used for'],
    bots: [['OAI-SearchBot', 'OpenAI', 'Finding pages for ChatGPT search'], ['ChatGPT-User', 'OpenAI', 'Opening a page because a user asked'], ['GPTBot', 'OpenAI', 'Collecting training data'], ['PerplexityBot', 'Perplexity', 'Perplexity search results'], ['Claude-SearchBot', 'Anthropic', 'Claude search results'], ['Googlebot', 'Google', 'Google Search, including AI Overviews'], ['Bingbot', 'Microsoft', 'Bing and Copilot'], ['Yeti', 'Naver', 'Naver Search']],
    botSrc: 'OpenAI crawler guide',
    botNote: `Blocking GPTBot does not remove you from ChatGPT search; blocking OAI-SearchBot can. In our check of ${clinicStudy.sample} Korean dental websites, ${pct('blocksOaiSearchBot')}% blocked OAI-SearchBot.`,
    studyTitle: 'Where most sites stand',
    study: [[`${rnd('clinicSchema')}%`, 'describe the clinic in structured data'], [`${rnd('thinText')}%`, 'show a crawler under 200 characters of text'], [`${rnd('allSix')}%`, 'have all six basics']],
    studyLink: `Our own data: ${clinicStudy.sample} Korean dental websites, December 2026`,
    priceTitle: 'Price',
    price: 'Steps 1 to 4 are part of every website we build. Ongoing SEO and AI search work on an existing site is $500 a month, cancel anytime.',
    faqTitle: 'Questions',
    faq: [
      ['How do I get my business to show up in ChatGPT?', 'Let OAI-SearchBot into your site, keep the important text in the HTML, answer customer questions directly with prices and facts, use the same business name and address everywhere, and get listed on other trusted sites. No step guarantees a mention, but a site that skips them is hard to cite.'],
      ['Is GEO different from SEO?', 'They overlap. SEO aims at a ranking on a results page. GEO aims at being quoted inside an answer, so clear facts, consistent business details and mentions on other sites weigh more. A fast, well-structured site helps both.'],
      ['How long does it take?', 'Access and structured-data fixes take days. Being cited takes longer, because crawlers have to return and other sites have to mention you. We look at the numbers monthly and do not promise a date.'],
      ['Do I need an llms.txt file?', 'It is optional. We add one because it is cheap and helps some tools, but we do not treat it as a ranking factor.'],
      ['Does it work in Korean?', 'Yes. We write separate Korean and English pages and link them with hreflang, so a Korean question can find the Korean page. For patients in Korea we also set up Naver.'],
    ],
    relTitle: 'Read next',
    links: [['Why ChatGPT does not mention your business', '/blog/why-chatgpt-does-not-mention-your-business-2026'], ['Seeing ChatGPT visits in GA4', '/blog/chatgpt-traffic-ga4-ai-assistant-channel-2026'], ['AI search guide for clinics', '/blog/clinic-geo-chatgpt-google-ai-overviews-2026'], ['Korean dental website study', CLINIC_STUDY_PATH], ['Clinic websites', '/industries/clinic-websites'], ['Naver marketing', '/naver-marketing'], ['Case study: Seoul Choice Dental', '/blog/seoul-dental-clinic-website-case-study'], ['SEO in Bergen County, NJ', '/englewood-nj-seo']],
    end: 'Send us your address. We will tell you what ChatGPT can and cannot read on it.',
  },
  ko: {
    crumb: ['홈', '서비스', 'AI 검색 최적화'],
    h1: 'ChatGPT가 답할 때, 우리 이름이 나오도록.',
    lead: 'AI 검색 최적화(GEO)는 ChatGPT, 구글 AI, 퍼플렉시티, 네이버가 우리 홈페이지를 열고, 이해하고, 인용하기 쉽게 만드는 일입니다. 조이루모스는 한국과 미국의 병원 · B2B 회사를 위해 한국어와 영어로 작업합니다.',
    cta: '우리 사이트 무료 점검', cta2: '비용 보기',
    core: 'AI 답변', labels: ['홈페이지', '지도 · 플레이스', '업체 목록', '기사', '구조화 데이터', '리뷰', '블로그'],
    drag: '드래그해서 돌려보세요',
    howTitle: 'ChatGPT는 출처를 이렇게 고릅니다',
    how: [
      ['먼저 찾고, 그중에서 고릅니다', 'ChatGPT는 후보 페이지를 모은 뒤 일부만 인용합니다. 질문과 내용이 가깝고 여러 번 검색해도 계속 나오는 페이지가 더 자주 인용됩니다.'],
      ['같은 질문에도 출처가 달라집니다', '2026년 연구에서 질문 80개를 약 4,200번 반복했더니, 꾸준히 나온 후보 페이지는 10%가 안 됐습니다. 개별 페이지보다 사이트와 브랜드 이름이 더 꾸준히 나왔습니다.'],
      ['구글 순위만으로는 부족합니다', '같은 연구에서 구글 검색 결과만으로는 ChatGPT가 인용한 페이지의 10%도 찾지 못했습니다. SEO는 여전히 중요하지만 여러 경로 중 하나입니다.'],
    ],
    src: '출처: ChatGPT 웹 검색 인용 연구, arXiv 2610.15382 (2026)',
    doTitle: '저희가 하는 일',
    do: [
      ['문을 열어 둡니다', 'OAI-SearchBot, PerplexityBot, Bingbot, Googlebot, 네이버 Yeti로 직접 접속해 보고, 막고 있는 robots.txt나 방화벽을 고칩니다.'],
      ['글을 페이지 안에 넣습니다', '이미지 속 글자나 늦게 뜨는 스크립트가 아니라, 서버가 보내는 HTML에 본문이 있게 합니다.'],
      ['고객 질문에 먼저 답합니다', '실제로 묻는 질문마다 페이지를 하나씩 만들고 비용, 기간, 위치, 한계를 첫 줄에 적습니다.'],
      ['어디서나 같은 이름으로 알립니다', '병원 · 회사 구조화 데이터를 넣고, 홈페이지 · 구글 · 네이버 · 업체 목록의 이름, 주소, 시간을 똑같이 맞춥니다.'],
      ['다른 사이트에도 이름을 올립니다', '업체 목록, 협회, 협력사, 언론입니다. 문구는 저희가 준비하고 계정은 모두 고객 명의로 둡니다.'],
      ['숫자로 확인합니다', 'ChatGPT, Gemini, Claude에서 온 방문은 GA4의 AI 어시스턴트 채널로, 구글 AI 답변에서 온 클릭은 서치콘솔 보고서로 봅니다. 고객이 할 만한 질문을 매달 여러 번 물어 누가 나오는지도 기록합니다.'],
    ],
    noTitle: '아무도 보장할 수 없는 것',
    no: 'AI 답변에 반드시 나오게 해준다는 약속은 어떤 업체도 지킬 수 없습니다. 답은 물을 때마다 바뀌고, 검색 방식도 수시로 바뀝니다. 저희는 순위가 아니라 해야 할 작업과 솔직한 월간 기록을 약속합니다.',
    botTitle: 'AI 검색 로봇, 이름별로 하는 일',
    botCols: ['로봇 이름', '회사', '쓰이는 곳'],
    bots: [['OAI-SearchBot', 'OpenAI', 'ChatGPT 검색에 쓸 페이지 찾기'], ['ChatGPT-User', 'OpenAI', '사용자가 요청한 페이지 열기'], ['GPTBot', 'OpenAI', '학습 자료 수집'], ['PerplexityBot', 'Perplexity', '퍼플렉시티 검색 결과'], ['Claude-SearchBot', 'Anthropic', '클로드 검색 결과'], ['Googlebot', 'Google', '구글 검색과 AI 개요'], ['Bingbot', 'Microsoft', '빙과 코파일럿'], ['Yeti', '네이버', '네이버 검색']],
    botSrc: 'OpenAI 크롤러 안내',
    botNote: `GPTBot을 막아도 ChatGPT 검색에서 빠지지는 않지만, OAI-SearchBot을 막으면 빠질 수 있습니다. 저희가 점검한 치과 홈페이지 ${clinicStudy.sample}곳 중 ${pct('blocksOaiSearchBot')}%가 OAI-SearchBot을 막고 있었습니다.`,
    studyTitle: '다른 홈페이지들은 어디쯤일까요',
    study: [[`${rnd('clinicSchema')}%`, '구조화 데이터에 병원 정보가 있음'], [`${rnd('thinText')}%`, '로봇이 읽을 글자가 200자 미만'], [`${rnd('allSix')}%`, '기본 6가지를 모두 갖춤']],
    studyLink: `직접 조사한 자료: 전국 치과 홈페이지 ${clinicStudy.sample}곳, 2026년 12월`,
    priceTitle: '비용',
    price: '1~4번은 저희가 만드는 모든 홈페이지에 포함됩니다. 이미 있는 홈페이지의 SEO · AI 검색을 계속 관리하는 비용은 월 $500이고, 언제든 해지할 수 있습니다.',
    faqTitle: '자주 묻는 질문',
    faq: [
      ['ChatGPT에 우리 업체가 나오게 하려면 어떻게 해야 하나요?', 'OAI-SearchBot이 들어올 수 있게 하고, 중요한 글을 HTML에 넣고, 고객 질문에 비용과 사실로 바로 답하고, 업체 이름과 주소를 모든 곳에서 똑같이 쓰고, 믿을 만한 다른 사이트에도 이름을 올리세요. 이렇게 해도 반드시 나온다고 할 수는 없지만, 빠뜨리면 인용되기 어렵습니다.'],
      ['GEO와 SEO는 무엇이 다른가요?', '겹치는 부분이 많습니다. SEO는 검색 결과 순위를, GEO는 AI 답변 안에서 인용되는 것을 목표로 합니다. 그래서 분명한 사실, 일치하는 업체 정보, 다른 사이트의 언급이 더 중요합니다. 빠르고 구조가 좋은 홈페이지는 둘 다에 도움이 됩니다.'],
      ['얼마나 걸리나요?', '접속 문제와 구조화 데이터는 며칠이면 고칩니다. 인용은 더 걸립니다. 검색 로봇이 다시 와야 하고 다른 사이트에도 이름이 올라가야 하기 때문입니다. 매달 숫자를 확인하며, 날짜를 약속하지는 않습니다.'],
      ['llms.txt 파일이 꼭 필요한가요?', '필수는 아닙니다. 만드는 데 비용이 거의 들지 않고 일부 도구에 도움이 돼서 넣어 드리지만, 순위를 올려주는 요소라고 말하지는 않습니다.'],
      ['한국어 질문에도 효과가 있나요?', '네. 한국어와 영어 페이지를 따로 쓰고 hreflang으로 연결해, 한국어 질문에는 한국어 페이지가 잡히게 합니다. 한국 환자를 보는 병원은 네이버도 함께 준비합니다.'],
    ],
    relTitle: '이어서 보기',
    links: [['ChatGPT에 우리 업체가 안 나오는 이유 7가지', '/blog/why-chatgpt-does-not-mention-your-business-2026'], ['ChatGPT 방문을 GA4에서 보는 법', '/blog/chatgpt-traffic-ga4-ai-assistant-channel-2026'], ['병원용 AI 검색 가이드', '/blog/clinic-geo-chatgpt-google-ai-overviews-2026'], ['전국 치과 홈페이지 조사', CLINIC_STUDY_PATH], ['병원 홈페이지 제작', '/industries/병원-홈페이지-제작'], ['네이버 마케팅', '/naver-marketing'], ['제작 사례: 서울초이스치과', '/blog/seoul-dental-clinic-website-case-study'], ['버겐카운티 SEO', '/englewood-nj-seo']],
    end: '홈페이지 주소를 보내주세요. ChatGPT가 읽을 수 있는 것과 없는 것을 알려드립니다.',
  },
}

export default function AiSearchPage({ locale }: { locale: 'en' | 'ko' }) {
  const t = COPY[locale]
  const ko = locale === 'ko'
  const p = ko ? '/ko' : ''
  const url = `${SITE_URL}${p}${AI_SEARCH_PATH}`
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: ko ? 'AI 검색 최적화 (GEO)' : 'AI search optimization (GEO)', alternateName: ['Generative Engine Optimization', 'GEO', 'ChatGPT SEO', 'AEO'], serviceType: 'Generative Engine Optimization', description: AI_SEARCH_META[locale].description, url,
      provider: { '@id': `${SITE_URL}/#organization` }, areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'South Korea' }], audience: { '@type': 'BusinessAudience', audienceType: ko ? '병원 · 치과, B2B 회사' : 'Clinics, dental practices and B2B companies' }, availableLanguage: ['ko', 'en'],
      offers: { '@type': 'Offer', price: '500', priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: '500', priceCurrency: 'USD', unitText: 'MONTH' }, url: `${SITE_URL}${p}/pricing` },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[t.crumb[0], ko ? `${SITE_URL}/ko` : SITE_URL], [t.crumb[1], `${SITE_URL}${p}/services`], [t.crumb[2], url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ]
  const h2 = 'font-display text-display-sm tracking-luxury text-ink mb-9 [word-break:keep-all]'
  const body = 'text-graphite leading-[1.75] [word-break:keep-all]'
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <HeaderWrapper locale={locale} />
      <main className="bg-ivory text-ink">
        <section className="container-edge pt-28 md:pt-36 pb-14">
          <nav className="flex flex-wrap items-center gap-2 text-[13px] text-ash mb-8">
            <Link href={p || '/'} className="hover:text-ink">{t.crumb[0]}</Link><span className="opacity-50">/</span>
            <Link href={`${p}/services`} className="hover:text-ink">{t.crumb[1]}</Link><span className="opacity-50">/</span><span className="text-ink">{t.crumb[2]}</span>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="font-display text-display-lg tracking-luxury text-ink text-balance [word-break:keep-all]">{t.h1}</h1>
              <p className="mt-7 max-w-xl text-body-lg text-graphite [word-break:keep-all]">{t.lead}</p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link href={`${p}/audit`} className="btn-ink">{t.cta}<span className="arrow">→</span></Link>
                <a href="#price" className="border-b border-ink/40 pb-0.5 text-[15px] text-ink hover:border-ink">{t.cta2}</a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <AiOrbit labels={t.labels} core={t.core} />
              <p aria-hidden className="text-center text-[12px] text-ash">{t.drag}</p>
            </div>
          </div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.howTitle}</h2>
          <div className="grid gap-10 md:grid-cols-3">{t.how.map(([a, b]) => <div key={a}><h3 className="mb-3 text-[1.2rem] font-medium leading-snug text-ink [word-break:keep-all]">{a}</h3><p className={body}>{b}</p></div>)}</div>
          <p className="mt-8 text-[13px] text-ash"><a href={STUDY} target="_blank" rel="noopener" className="border-b border-ash/40 hover:text-ink">{t.src}</a></p>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.doTitle}</h2>
          <ol className="max-w-4xl">
            {t.do.map(([a, b], i) => (
              <li key={a} className="grid gap-x-8 gap-y-2 border-b border-hairline py-6 md:grid-cols-12">
                <h3 className="text-[1.15rem] font-medium leading-snug text-ink md:col-span-5 [word-break:keep-all]"><span className="mr-3 tabular-nums text-gold">{i + 1}</span>{a}</h3>
                <p className={`${body} md:col-span-7`}>{b}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="container-edge grid gap-12 border-t border-hairline py-16 md:grid-cols-2">
          <div><h2 className={h2}>{t.noTitle}</h2><p className={`${body} max-w-xl`}>{t.no}</p></div>
          <div id="price" className="scroll-mt-28"><h2 className={h2}>{t.priceTitle}</h2><p className={`${body} max-w-xl`}>{t.price}</p><Link href={`${p}/pricing`} className="mt-5 inline-block border-b border-ink/40 pb-0.5 text-[15px] text-ink hover:border-ink">{ko ? '전체 가격표' : 'Full price list'} →</Link></div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.studyTitle}</h2>
          <dl className="grid max-w-4xl gap-8 sm:grid-cols-3">{t.study.map(([a, b]) => <div key={b} className="flex flex-col-reverse justify-end"><dt className={`${body} mt-2`}>{b}</dt><dd className="font-display text-display-lg tabular-nums text-ink">{a}</dd></div>)}</dl>
          <p className="mt-8"><Link href={`${p}${CLINIC_STUDY_PATH}`} className="border-b border-ink/40 pb-0.5 text-[15px] text-ink hover:border-ink">{t.studyLink} →</Link></p>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.botTitle}</h2>
          <table className="w-full max-w-4xl text-left text-[15px]">
            <thead><tr className="border-b border-hairline text-[13px] text-ash">{t.botCols.map((c, i) => <th key={c} scope="col" className={`py-3 pr-4 font-normal ${i === 1 ? 'hidden sm:table-cell' : ''}`}>{c}</th>)}</tr></thead>
            <tbody>{t.bots.map(([a, b, c]) => <tr key={a} className="border-b border-hairline"><th scope="row" className="py-3.5 pr-4 font-medium text-ink">{a}</th><td className="hidden py-3.5 pr-4 text-graphite sm:table-cell">{b}</td><td className="py-3.5 text-graphite [word-break:keep-all]">{c}</td></tr>)}</tbody>
          </table>
          <p className={`${body} mt-6 max-w-3xl`}>{t.botNote} <a href={OPENAI_BOTS} target="_blank" rel="noopener" className="border-b border-ash/40 text-ink">{t.botSrc}</a></p>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.faqTitle}</h2>
          <div className="max-w-3xl space-y-9">{t.faq.map(([q, a]) => <div key={q}><h3 className="mb-2 text-[1.15rem] font-medium text-ink [word-break:keep-all]">{q}</h3><p className={body}>{a}</p></div>)}</div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.relTitle}</h2>
          <ul className="grid max-w-4xl gap-x-10 md:grid-cols-2">{t.links.map(([a, b]) => <li key={b}><Link href={`${p}${b}`} className="flex justify-between border-b border-hairline py-4 text-graphite hover:text-ink">{a}<span aria-hidden>→</span></Link></li>)}</ul>
        </section>

        <section className="container-edge border-t border-hairline py-20">
          <p className="mb-8 max-w-2xl font-display text-display-sm text-ink [word-break:keep-all]">{t.end}</p>
          <Link href={`${p}/contact`} className="btn-ink">{ko ? '주소 보내기' : 'Send my address'}<span className="arrow">→</span></Link>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}
