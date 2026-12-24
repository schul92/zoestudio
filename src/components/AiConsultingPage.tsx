import Link from 'next/link'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import AiOrbit from '@/components/ui/AiOrbit'
import { aiConsulting, AI_CONSULTING_PATH } from '@/data/aiConsulting'
import { SITE_URL } from '@/lib/siteUrl'

export default function AiConsultingPage({ locale }: { locale: 'en' | 'ko' }) {
  const t = aiConsulting[locale]
  const ko = locale === 'ko'
  const p = ko ? '/ko' : ''
  const url = `${SITE_URL}${p}${AI_CONSULTING_PATH}`
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: ko ? 'AI 컨설팅 · 자문' : 'AI consulting and advisory', alternateName: ko ? ['AI 자문', 'AI 도입 컨설팅', 'AI 컨설턴트'] : ['AI advisory', 'AI consultant', 'AI implementation'], serviceType: 'Artificial intelligence consulting', description: t.meta.description, url,
      provider: { '@id': `${SITE_URL}/#organization` }, areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'South Korea' }], audience: { '@type': 'BusinessAudience', audienceType: ko ? '병원 · 치과, B2B 회사' : 'Clinics, dental practices and B2B companies' }, availableLanguage: ['ko', 'en'],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: t.waysTitle, itemListElement: t.ways.map((w) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: w.t, description: w.d } })) },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[t.crumb[0], ko ? `${SITE_URL}/ko` : SITE_URL], [t.crumb[1], `${SITE_URL}${p}/services`], [t.crumb[2], url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ]
  const h2 = 'font-display text-display-sm tracking-luxury text-ink mb-9 [word-break:keep-all]'
  const h3 = 'text-[1.2rem] font-medium leading-snug text-ink [word-break:keep-all]'
  const body = 'text-graphite leading-[1.75] [word-break:keep-all]'
  const line = 'border-b border-ink/40 pb-0.5 text-[15px] text-ink hover:border-ink'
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
              <p className="mt-5 max-w-xl text-[15px] font-medium text-ink [word-break:keep-all]">{t.share}</p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link href={`${p}/contact`} className="btn-ink">{t.cta}<span className="arrow">→</span></Link>
                <a href="#price" className={line}>{t.cta2}</a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <AiOrbit labels={t.labels} core={t.core} />
              <p aria-hidden className="text-center text-[12px] text-ash">{t.drag}</p>
            </div>
          </div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.waysTitle}</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {t.ways.map((w) => (
              <div key={w.t} className="flex flex-col">
                <h3 className="mb-3 text-[1.5rem] font-medium leading-snug tracking-[-0.02em] text-ink">{w.t}</h3>
                <p className={body}>{w.d}</p>
                <p className="mt-5 text-[14px] text-ash [word-break:keep-all]">{t.waysFit}: <span className="text-ink">{w.fit}</span></p>
              </div>
            ))}
          </div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.usesTitle}</h2>
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {t.uses.map((u) => (
              <li key={u.t}>
                <h3 className={`${h3} mb-3`}>{u.t}</h3>
                <p className={body}>{u.d}</p>
                {u.href && <Link href={u.href} aria-label={`${t.more}: ${u.t}`} className={`${line} mt-4 inline-block`}>{t.more} →</Link>}
              </li>
            ))}
          </ul>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.stepsTitle}</h2>
          <ol className="max-w-4xl">
            {t.steps.map(([a, b], i) => (
              <li key={a} className="grid gap-x-8 gap-y-2 border-b border-hairline py-6 md:grid-cols-12">
                <h3 className={`${h3} md:col-span-4`}><span className="mr-3 tabular-nums text-gold">{i + 1}</span>{a}</h3>
                <p className={`${body} md:col-span-8`}>{b}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="container-edge grid gap-12 border-t border-hairline py-16 md:grid-cols-2">
          <div><h2 className={h2}>{t.tryTitle}</h2><p className={`${body} max-w-xl`}>{t.try}</p></div>
          <div id="price" className="scroll-mt-28">
            <h2 className={h2}>{t.priceTitle}</h2>
            <p className={body}>{t.priceLead}</p>
            <dl className="mt-5 border-t border-hairline">
              {t.prices.map(([a, b]) => <div key={a} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-hairline py-3.5"><dt className="text-graphite">{a}</dt><dd className="font-medium tabular-nums text-ink">{b}</dd></div>)}
            </dl>
            <p className="mt-4 text-[14px] text-ash [word-break:keep-all]">{t.priceNote}</p>
          </div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.limitsTitle}</h2>
          <div className="grid gap-10 md:grid-cols-3">{t.limits.map(([a, b]) => <div key={a}><h3 className={`${h3} mb-3`}>{a}</h3><p className={body}>{b}</p></div>)}</div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.faqTitle}</h2>
          <div className="max-w-3xl space-y-9">{t.faq.map(([q, a]) => <div key={q}><h3 className={`${h3} mb-2`}>{q}</h3><p className={body}>{a}</p></div>)}</div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.relTitle}</h2>
          <ul className="grid max-w-4xl gap-x-10 md:grid-cols-2">{t.links.map(([a, b]) => <li key={b}><Link href={`${p}${b}`} className="flex justify-between gap-4 border-b border-hairline py-4 text-graphite hover:text-ink">{a}<span aria-hidden>→</span></Link></li>)}</ul>
        </section>

        <section className="container-edge border-t border-hairline py-20">
          <p className="mb-8 max-w-2xl font-display text-display-sm text-ink [word-break:keep-all]">{t.end}</p>
          <Link href={`${p}/contact`} className="btn-ink">{t.endCta}<span className="arrow">→</span></Link>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}
