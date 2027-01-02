import Link from 'next/link'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import { HUB, TOOL, toolHref, type ToolId } from '@/data/tools'
import { SITE_URL } from '@/lib/siteUrl'

/** Page frame shared by the free tools: heading, the tool itself, notes, questions and the tools to try next. */
export default function ToolShell({ locale, id, children }: { locale: 'en' | 'ko'; id: ToolId; children: React.ReactNode }) {
  const tool = TOOL[id], t = tool[locale], hub = HUB[locale]
  const p = locale === 'ko' ? '/ko' : ''
  const url = `${SITE_URL}${p}${tool.path}`
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[hub.crumb[0], locale === 'ko' ? `${SITE_URL}/ko` : SITE_URL], [hub.crumb[1], `${SITE_URL}${p}/tools`], [t.name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', '@id': `${url}#tool`, name: t.name, description: t.description, url,
      applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, provider: { '@id': `${SITE_URL}/#organization` }, inLanguage: locale === 'ko' ? 'ko-KR' : 'en-US',
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: (t.faq ?? []).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ]
  const h2 = 'font-display text-display-sm tracking-luxury text-ink [word-break:keep-all]'
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <HeaderWrapper locale={locale} />
      <main className="min-h-screen overflow-x-clip bg-ivory text-ink">
        <section className="container-edge pt-28 md:pt-36 pb-10 md:pb-12">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-ash">
            <Link href={p || '/'} className="hover:text-ink">{hub.crumb[0]}</Link><span className="opacity-50">/</span>
            <Link href={`${p}/tools`} className="hover:text-ink">{hub.crumb[1]}</Link><span className="opacity-50">/</span><span className="text-ink">{t.name}</span>
          </nav>
          <h1 className="font-display text-display-lg tracking-luxury text-ink text-balance [word-break:keep-all]"><span className="block">{t.h1![0]}</span><span className="block">{t.h1![1]}</span></h1>
          <p className="mt-6 max-w-2xl text-body-lg text-graphite [word-break:keep-all]">{t.lead}</p>
        </section>

        <section className="container-edge pb-16 md:pb-24">{children}</section>

        <section className="border-t border-hairline">
          <div className="container-edge grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className={h2}>{t.notes!.title}</h2>
              <ul className="mt-5 space-y-4">{t.notes!.body.map((x) => <li key={x} className="leading-[1.75] text-graphite [word-break:keep-all]">{x}</li>)}</ul>
            </div>
            <div className="lg:col-span-7">
              <h2 className={h2}>{locale === 'ko' ? '자주 묻는 질문' : 'Questions'}</h2>
              <dl className="mt-4">{t.faq!.map(([q, a]) => <div key={q} className="border-b border-hairline py-5"><dt className="text-[17px] font-semibold tracking-[-0.02em] text-ink [word-break:keep-all]">{q}</dt><dd className="mt-2 leading-[1.7] text-graphite [word-break:keep-all]">{a}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        <section className="border-t border-hairline">
          <div className="container-edge py-16 md:py-20">
            <h2 className={h2}>{hub.next}</h2>
            <ul className="mt-6 grid gap-x-12 md:grid-cols-3">
              {tool.next.map((n) => (
                <li key={n} className="border-b border-hairline">
                  <Link href={toolHref(locale, n)} className="group block py-5">
                    <span className="flex items-baseline justify-between gap-4 text-[19px] font-semibold tracking-[-0.02em] text-ink">{TOOL[n][locale].name}<span aria-hidden className="text-ash transition-transform group-hover:translate-x-1">→</span></span>
                    <span className="mt-2 block text-[15px] leading-[1.6] text-ash [word-break:keep-all]">{TOOL[n][locale].short}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link href={`${p}/tools`} className="btn-ghost">{hub.all} ›</Link>
              <Link href={`${p}/contact`} className="btn-ghost">{hub.cta[1]} ›</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}
