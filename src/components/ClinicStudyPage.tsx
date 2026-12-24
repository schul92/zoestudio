import Image from 'next/image'
import Link from 'next/link'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import { clinicStudy as S, CLINIC_STUDY_PATH, pct, rnd, rndNot } from '@/data/clinicStudy'
import { SITE_URL } from '@/lib/siteUrl'

export const STUDY_COVER = '/covers/korean-dental-website-study-2026.jpg'
const n = S.sample
const f = S.funnel
const num = (x: number) => x.toLocaleString('en-US')

export const STUDY_META = {
  en: {
    title: `Korean Dental Website Study 2026: ${n} Clinic Sites Checked | ZOE LUMOS`,
    description: `We checked ${n} dental clinic websites in Korea in December 2026. ${rnd('https')}% open over https, ${rnd('clinicSchema')}% carry clinic structured data, ${rnd('allSix')}% have all six basics. Free data.`,
  },
  ko: {
    title: `전국 치과 홈페이지 ${n}곳 조사 2026: https · 모바일 · AI 검색 준비 | 조이루모스`,
    description: `2026년 12월 전국 치과 홈페이지 ${n}곳을 직접 점검했습니다. https로 열리는 곳 ${rnd('https')}%, 병원 구조화 데이터가 있는 곳 ${rnd('clinicSchema')}%, 기본 6가지를 모두 갖춘 곳 ${rnd('allSix')}%. 자료는 무료로 인용할 수 있습니다.`,
  },
}

const COPY = {
  en: {
    crumb: ['Home', 'Journal', 'Dental website study'],
    eyebrow: 'Original research · December 24, 2026',
    h1: `We checked ${n} Korean dental websites`,
    lead: `Only ${rnd('allSix')}% of ${n} dental clinic websites in Korea have all six basics a search engine looks for: https, a mobile viewport, a title, a description, an H1 and structured data. ${rnd('https')}% open over https, and ${rnd('clinicSchema')}% tell search engines in structured data that they are a clinic. ZOE LUMOS collected the data on December 24, 2026.`,
    tableTitle: 'Results',
    cols: ['What we looked for', 'Sites', 'Share'],
    findTitle: 'What stands out',
    find: [
      ['Half the sites still open without https', `${rndNot('https')}% load over plain http, so the browser marks the page "Not secure". Most of those servers do answer on https but with a certificate that does not match the clinic's address, so the fix is usually a certificate and a redirect, not a new site.`],
      ['Phones are mostly covered', `${rnd('mobileViewport')}% have a mobile viewport. The remaining ${rndNot('mobileViewport')}% shrink to a desktop page on a phone.`],
      ['Few sites say "this is a clinic" in a form machines read', `${rnd('anyJsonLd')}% have some structured data, but only ${rnd('clinicSchema')}% use it to describe a clinic or local business. Without it, a search engine or an AI assistant has to work out the name, address and hours from the design.`],
      ['Some home pages are close to empty for a crawler', `${rnd('thinText')}% hold under 200 characters of text in the HTML. The words are inside images, or a script adds them later.`],
      ['Blocking AI search is rare', `${pct('blocksOaiSearchBot')}% block OAI-SearchBot, the crawler behind ChatGPT search, and ${pct('blocksGptBot')}% block GPTBot. For most clinics, access is not the reason they are missing from AI answers.`],
      ['Watch the wording', `${rnd('watchWords')}% show at least one word that Korean medical-ad reviewers often question, most often 후기 (reviews, ${S.watchWords[0].percent}%), 이벤트 (event, ${S.watchWords[1].percent}%) and 무료 (free, ${S.watchWords[2].percent}%). A word on its own is not a violation; the sentence around it decides.`],
    ],
    methodTitle: 'How we did it',
    method: [
      `The list comes from the Health Insurance Review & Assessment Service (HIRA) file of clinics, September 2026: ${num(f.clinicsInHiraFile)} dental clinics and dental hospitals, of which ${num(f.withHomepageListed)} list a homepage.`,
      `We left out addresses that are only a blog or a social page and requested the other ${num(f.ownWebsiteAddresses)} once each, as an iPhone, from the United States. ${f.answered} answered.`,
      `We removed bot-check screens, parked or expired domains, pages that are not a dental clinic, and second copies of the same site. ${n} sites remain.`,
      'Each check reads the HTML of the home page as sent by the server, following redirects. We did not run scripts, and we looked at the home page only.',
    ],
    limitTitle: 'What the numbers do not say',
    limit: [
      'Only clinics that list a homepage with HIRA are included. Many clinics have a site but leave that field empty, so this is not a random sample of all Korean clinics.',
      'Some Korean servers refuse visitors from abroad. A site that did not answer us may work in Korea.',
      'No clinic is named here or in the data file.',
      `An earlier check of ours (November 2026, 882 sites) gave higher figures for missing mobile settings and flagged words. It counted parked pages, duplicates and "100%" inside page code. This study replaces it.`,
    ],
    dataTitle: 'Use the data',
    dataBody: 'Free to quote and republish with a link to this page (CC BY 4.0).',
    cite: `ZOE LUMOS, "Korean Dental Website Study 2026", December 24, 2026, n = ${n}. ${SITE_URL}${CLINIC_STUDY_PATH}`,
    faqTitle: 'Questions',
    faq: [
      ['How many Korean dental websites use https?', `In our December 2026 check of ${n} dental clinic websites, ${pct('https')}% opened over https or redirected to it. The other ${(100 - pct('https')).toFixed(1)}% loaded over plain http.`],
      ['How many Korean dental websites have structured data?', `${pct('anyJsonLd')}% had at least one JSON-LD block. ${pct('clinicSchema')}% used it to describe a clinic or local business, for example with the Dentist type.`],
      ['Do dental websites in Korea block ChatGPT?', `Few do. ${pct('blocksOaiSearchBot')}% block OAI-SearchBot, which ChatGPT search uses, and ${pct('blocksGptBot')}% block GPTBot, which collects training data.`],
      ['How do I check my own clinic site?', 'Open it on a phone and look for "Not secure" next to the address. Then search your clinic name plus one treatment on Google and Naver. Our free audit checks the rest.'],
    ],
    ctaText: 'Want to know which of these your clinic site is missing?',
    ctaBtn: 'Get a free check',
    links: [['Clinic website & marketing guide', '/clinic-website-marketing-guide'], ['Dental website design', '/industries/dental-website-design'], ['Getting into ChatGPT answers', '/ai-search-optimization'], ['Naver marketing for clinics', '/naver-marketing']],
    relTitle: 'Read next',
  },
  ko: {
    crumb: ['홈', '블로그', '치과 홈페이지 조사'],
    eyebrow: '직접 조사한 자료 · 2026년 12월 24일',
    h1: `전국 치과 홈페이지 ${n}곳을 점검했습니다`,
    lead: `전국 치과 홈페이지 ${n}곳 중 검색엔진이 보는 기본 6가지(https, 모바일 화면 설정, 제목, 설명문, 대표 제목, 구조화 데이터)를 모두 갖춘 곳은 ${rnd('allSix')}%였습니다. https로 열리는 곳은 ${rnd('https')}%, 구조화 데이터로 병원 정보를 알려주는 곳은 ${rnd('clinicSchema')}%입니다. 조이루모스가 2026년 12월 24일에 직접 수집했습니다.`,
    tableTitle: '조사 결과',
    cols: ['점검 항목', '홈페이지 수', '비율'],
    findTitle: '눈에 띄는 점',
    find: [
      ['절반은 아직 https 없이 열립니다', `${rndNot('https')}%가 http로 열려 주소창에 "주의 요함"이 뜹니다. 이 중 대부분은 서버가 https에 응답은 하는데 인증서가 병원 주소와 맞지 않는 경우였습니다. 새로 만들 필요 없이 인증서와 자동 전환만 고치면 되는 곳이 많습니다.`],
      ['휴대폰 대응은 대체로 되어 있습니다', `${rnd('mobileViewport')}%에 모바일 화면 설정이 있습니다. 나머지 ${rndNot('mobileViewport')}%는 휴대폰에서 PC 화면이 그대로 작게 보입니다.`],
      ['"여기는 치과입니다"라고 기계에게 알려주는 곳은 적습니다', `구조화 데이터가 하나라도 있는 곳은 ${rnd('anyJsonLd')}%, 그 안에 병원 · 업체 정보를 넣은 곳은 ${rnd('clinicSchema')}%뿐입니다. 이 정보가 없으면 검색엔진과 AI가 이름, 주소, 진료시간을 화면에서 짐작해야 합니다.`],
      ['검색 로봇이 보기에 거의 빈 첫 화면도 있습니다', `${rnd('thinText')}%는 첫 화면 HTML의 글자가 200자도 안 됩니다. 글이 이미지 안에 들어 있거나 나중에 스크립트로 채워지는 경우입니다.`],
      ['AI 검색을 막아 둔 곳은 드뭅니다', `ChatGPT 검색이 쓰는 OAI-SearchBot을 막은 곳은 ${pct('blocksOaiSearchBot')}%, 학습용 GPTBot을 막은 곳은 ${pct('blocksGptBot')}%입니다. AI 답변에 안 나오는 이유가 차단인 병원은 많지 않습니다.`],
      ['문구는 한 번 더 보세요', `${rnd('watchWords')}%의 첫 화면에 의료광고 심의에서 자주 문제 되는 단어가 하나 이상 있었습니다. 후기(${S.watchWords[0].percent}%), 이벤트(${S.watchWords[1].percent}%), 무료(${S.watchWords[2].percent}%) 순입니다. 단어가 있다고 바로 위반은 아니며, 어떤 문장에 쓰였는지가 중요합니다.`],
    ],
    methodTitle: '조사 방법',
    method: [
      `건강보험심사평가원 「전국 병의원 및 약국 현황」(2026년 9월)의 치과의원 · 치과병원 ${num(f.clinicsInHiraFile)}곳 중 홈페이지 주소가 등록된 ${num(f.withHomepageListed)}곳에서 시작했습니다.`,
      `블로그나 SNS 주소만 있는 곳을 빼고 ${num(f.ownWebsiteAddresses)}개 주소를 미국에서 아이폰 화면 기준으로 한 번씩 열었습니다. ${f.answered}곳이 응답했습니다.`,
      `자동 접속 확인 화면, 만료되거나 팔린 도메인, 치과가 아닌 페이지, 같은 사이트의 중복 주소를 뺐습니다. 남은 곳이 ${n}곳입니다.`,
      '서버가 보내준 첫 화면 HTML만 읽었습니다. 자동 이동은 따라갔고, 스크립트는 실행하지 않았습니다.',
    ],
    limitTitle: '이 숫자로 알 수 없는 것',
    limit: [
      '심평원에 홈페이지 주소를 등록한 치과만 들어 있습니다. 홈페이지가 있어도 이 칸을 비워 둔 병원이 많아, 전체 치과를 대표하는 표본은 아닙니다.',
      '해외 접속을 막는 서버가 있습니다. 응답이 없던 곳도 한국에서는 열릴 수 있습니다.',
      '이 페이지와 자료 파일 어디에도 병원 이름은 없습니다.',
      '2026년 11월에 먼저 했던 점검(882곳)은 모바일 미설정과 주의 단어 비율이 더 높게 나왔습니다. 만료된 도메인과 중복 주소, 페이지 코드 속 "100%"까지 센 숫자였습니다. 이번 조사로 바로잡습니다.',
    ],
    dataTitle: '자료 받기 · 인용',
    dataBody: '이 페이지 링크를 달면 누구나 인용하고 다시 실을 수 있습니다 (CC BY 4.0).',
    cite: `조이루모스(ZOE LUMOS), 「전국 치과 홈페이지 조사 2026」, 2026년 12월 24일, 표본 ${n}곳. ${SITE_URL}/ko${CLINIC_STUDY_PATH}`,
    faqTitle: '자주 묻는 질문',
    faq: [
      ['치과 홈페이지 중 https를 쓰는 곳은 얼마나 되나요?', `2026년 12월 치과 홈페이지 ${n}곳을 점검한 결과 ${pct('https')}%가 https로 열리거나 자동으로 전환됐습니다. 나머지 ${(100 - pct('https')).toFixed(1)}%는 http로 열렸습니다.`],
      ['구조화 데이터가 있는 치과 홈페이지는 몇 %인가요?', `JSON-LD가 하나라도 있는 곳은 ${pct('anyJsonLd')}%입니다. Dentist처럼 병원 · 업체 정보를 담은 곳은 ${pct('clinicSchema')}%입니다.`],
      ['치과 홈페이지가 ChatGPT를 막고 있나요?', `막은 곳은 드뭅니다. ChatGPT 검색용 OAI-SearchBot을 막은 곳은 ${pct('blocksOaiSearchBot')}%, 학습용 GPTBot을 막은 곳은 ${pct('blocksGptBot')}%입니다.`],
      ['우리 병원 홈페이지는 어떻게 확인하나요?', '휴대폰으로 열어 주소 옆에 "주의 요함"이 뜨는지 보세요. 그다음 구글과 네이버에서 병원 이름과 진료 하나를 같이 검색해 보세요. 나머지는 무료 진단에서 확인해 드립니다.'],
    ],
    ctaText: '우리 병원 홈페이지에는 무엇이 빠져 있을까요?',
    ctaBtn: '무료로 점검받기',
    links: [['병원 홈페이지 · 마케팅 가이드', '/clinic-website-marketing-guide'], ['치과 홈페이지 제작', '/industries/치과-홈페이지-제작'], ['ChatGPT 답변에 나오는 법', '/ai-search-optimization'], ['병원 네이버 마케팅', '/naver-marketing']],
    relTitle: '이어서 보기',
  },
}

export default function ClinicStudyPage({ locale }: { locale: 'en' | 'ko' }) {
  const t = COPY[locale]
  const ko = locale === 'ko'
  const p = ko ? '/ko' : ''
  const url = `${SITE_URL}${p}${CLINIC_STUDY_PATH}`
  const org = { '@id': `${SITE_URL}/#organization` }
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Dataset', '@id': `${SITE_URL}${CLINIC_STUDY_PATH}#dataset`, name: ko ? `전국 치과 홈페이지 조사 2026 (${n}곳)` : `Korean Dental Website Study 2026 (${n} sites)`,
      description: STUDY_META[locale].description, url, creator: org, publisher: org, license: S.license, isAccessibleForFree: true, dateCreated: S.collected, datePublished: S.collected, temporalCoverage: S.collected,
      spatialCoverage: { '@type': 'Country', name: 'South Korea' }, inLanguage: ['en', 'ko'], keywords: ['dental websites', 'Korea', 'https', 'structured data', 'AI search', '치과 홈페이지'],
      variableMeasured: S.results.map((r) => ({ '@type': 'PropertyValue', name: r[locale], value: r.percent, unitText: 'percent' })),
      distribution: ['csv', 'json'].map((x) => ({ '@type': 'DataDownload', encodingFormat: x === 'csv' ? 'text/csv' : 'application/json', contentUrl: `${SITE_URL}/research/korean-dental-websites-2026.${x}` })),
    },
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: t.h1, description: STUDY_META[locale].description, url, mainEntityOfPage: url, inLanguage: ko ? 'ko-KR' : 'en-US', image: `${SITE_URL}${STUDY_COVER}`,
      datePublished: S.collected, dateModified: S.collected, author: { '@type': 'Person', name: 'Steve Song', url: `${SITE_URL}/about`, worksFor: org }, publisher: org, mainEntity: { '@id': `${SITE_URL}${CLINIC_STUDY_PATH}#dataset` },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[t.crumb[0], ko ? `${SITE_URL}/ko` : SITE_URL], [t.crumb[1], `${SITE_URL}${p}/blog`], [t.crumb[2], url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ]
  const h2 = 'font-display text-display-sm tracking-luxury text-ink mb-8'
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <HeaderWrapper locale={locale} />
      <main className="bg-ivory text-ink">
        <section className="container-edge pt-32 md:pt-40 pb-14">
          <nav className="flex flex-wrap items-center gap-2 text-[13px] text-ash mb-10">
            <Link href={p || '/'} className="hover:text-ink">{t.crumb[0]}</Link><span className="opacity-50">/</span>
            <Link href={`${p}/blog`} className="hover:text-ink">{t.crumb[1]}</Link><span className="opacity-50">/</span><span className="text-ink">{t.crumb[2]}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-[13px] text-gold mb-5">{t.eyebrow}</p>
              <h1 className="font-display text-display tracking-luxury text-ink [word-break:keep-all] text-balance">{t.h1}</h1>
              <p className="mt-7 text-body-lg text-graphite [word-break:keep-all]">{t.lead}</p>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl lg:col-span-6">
              <Image src={STUDY_COVER} alt={t.h1} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </section>

        <section className="container-edge py-14 border-t border-hairline">
          <h2 className={h2}>{t.tableTitle} (n = {n})</h2>
          <table className="w-full max-w-4xl text-left text-[15px]">
            <thead><tr className="border-b border-hairline text-[13px] text-ash">
              <th scope="col" className="py-3 pr-4 font-normal">{t.cols[0]}</th><th scope="col" className="hidden py-3 pr-4 text-right font-normal sm:table-cell">{t.cols[1]}</th><th scope="col" className="w-[34%] py-3 font-normal">{t.cols[2]}</th>
            </tr></thead>
            <tbody>
              {S.results.map((r) => (
                <tr key={r.id} className="border-b border-hairline">
                  <th scope="row" className="py-3.5 pr-4 font-normal leading-snug text-graphite [word-break:keep-all]">{r[locale]}</th>
                  <td className="hidden py-3.5 pr-4 text-right tabular-nums text-ash sm:table-cell">{r.count}</td>
                  <td className="py-3.5"><span className="flex items-center gap-3">
                    <span className="w-[3.4rem] shrink-0 tabular-nums text-ink">{r.percent}%</span>
                    <span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10"><span className="block h-full rounded-full bg-gold" style={{ width: `${r.percent}%` }} /></span>
                  </span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="container-edge py-14 border-t border-hairline">
          <h2 className={h2}>{t.findTitle}</h2>
          <div className="grid max-w-5xl gap-x-14 gap-y-10 md:grid-cols-2">
            {t.find.map(([a, b]) => (
              <div key={a}><h3 className="mb-3 text-[1.2rem] font-medium leading-snug text-ink [word-break:keep-all]">{a}</h3><p className="text-graphite leading-[1.75] [word-break:keep-all]">{b}</p></div>
            ))}
          </div>
        </section>

        <section className="container-edge grid gap-14 border-t border-hairline py-14 md:grid-cols-2">
          {([[t.methodTitle, t.method], [t.limitTitle, t.limit]] as const).map(([h, items]) => (
            <div key={h}><h2 className={h2}>{h}</h2><ul className="space-y-4 text-graphite leading-[1.75] [word-break:keep-all]">{items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </section>

        <section className="container-edge border-t border-hairline py-14">
          <h2 className={h2}>{t.dataTitle}</h2>
          <p className="text-graphite mb-5">{t.dataBody}</p>
          <p className="max-w-3xl break-words rounded-xl bg-bone px-5 py-4 text-[14px] leading-[1.7] text-ink">{t.cite}</p>
          <p className="mt-6 flex gap-6">
            {['csv', 'json'].map((x) => <a key={x} href={`/research/korean-dental-websites-2026.${x}`} download className="border-b border-ink/40 pb-0.5 text-ink hover:border-ink">{x.toUpperCase()}</a>)}
          </p>
        </section>

        <section className="container-edge border-t border-hairline py-14">
          <h2 className={h2}>{t.faqTitle}</h2>
          <div className="max-w-3xl space-y-8">{t.faq.map(([q, a]) => <div key={q}><h3 className="mb-2 text-[1.15rem] font-medium text-ink [word-break:keep-all]">{q}</h3><p className="text-graphite leading-[1.75] [word-break:keep-all]">{a}</p></div>)}</div>
        </section>

        <section className="container-edge border-t border-hairline py-14">
          <h2 className={h2}>{t.relTitle}</h2>
          <ul className="grid max-w-4xl gap-x-10 md:grid-cols-2">{t.links.map(([a, b]) => <li key={b}><Link href={`${p}${b}`} className="flex justify-between border-b border-hairline py-4 text-graphite hover:text-ink">{a}<span aria-hidden>→</span></Link></li>)}</ul>
        </section>

        <section className="container-edge border-t border-hairline py-20">
          <p className="mb-8 max-w-2xl font-display text-display-sm text-ink [word-break:keep-all]">{t.ctaText}</p>
          <Link href={`${p}/audit`} className="btn-ink">{t.ctaBtn}<span className="arrow">→</span></Link>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}
