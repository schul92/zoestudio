import type { Metadata } from 'next'
import Link from 'next/link'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import { HUB, TOOLS, toolHref } from '@/data/tools'
import { ogImage } from '@/lib/og'
import { SITE_URL } from '@/lib/siteUrl'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const ko = params.locale === 'ko', t = HUB[ko ? 'ko' : 'en']
  const url = `${SITE_URL}${ko ? '/ko' : ''}/tools`
  return {
    title: t.title, description: t.description,
    alternates: { canonical: url, languages: { 'x-default': `${SITE_URL}/tools`, en: `${SITE_URL}/tools`, ko: `${SITE_URL}/ko/tools` } },
    openGraph: { images: [ogImage(t.h1.join(' '))], title: t.crumb[1], description: t.description, url, siteName: 'ZOE LUMOS', locale: ko ? 'ko_KR' : 'en_US', type: 'website' },
  }
}

export default function ToolsPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'ko' ? 'ko' : 'en'
  const t = HUB[locale], p = locale === 'ko' ? '/ko' : ''
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[t.crumb[0], locale === 'ko' ? `${SITE_URL}/ko` : SITE_URL], [t.crumb[1], `${SITE_URL}${p}/tools`]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.crumb[1], itemListElement: TOOLS.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[locale].name, url: `${SITE_URL}${p}${x.path}` })) },
  ]
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <HeaderWrapper locale={locale} />
      <main className="min-h-screen overflow-x-clip bg-ivory text-ink">
        <section className="container-edge pt-28 md:pt-36 pb-12">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-ash">
            <Link href={p || '/'} className="hover:text-ink">{t.crumb[0]}</Link><span className="opacity-50">/</span><span className="text-ink">{t.crumb[1]}</span>
          </nav>
          <h1 className="font-display text-display-lg tracking-luxury text-ink text-balance [word-break:keep-all]"><span className="block">{t.h1[0]}</span><span className="block">{t.h1[1]}</span></h1>
          <p className="mt-6 max-w-2xl text-body-lg text-graphite [word-break:keep-all]">{t.lead}</p>
        </section>

        <section className="container-edge pb-20 md:pb-28">
          {(['site', 'ads', 'work'] as const).map((g) => (
            <div key={g} className="grid gap-x-16 border-t border-hairline py-10 lg:grid-cols-12">
              <h2 className="text-[15px] font-semibold text-gold lg:col-span-3 lg:pt-5">{t.groups[g]}</h2>
              <ul className="lg:col-span-9">
                {TOOLS.filter((x) => x.group === g).map((x) => (
                  <li key={x.id} className="border-b border-hairline last:border-0">
                    <Link href={toolHref(locale, x.id)} className="group grid gap-x-10 gap-y-1 py-5 md:grid-cols-[17rem_1fr_auto] md:items-baseline">
                      <span className="text-[21px] font-semibold tracking-[-0.025em] text-ink [word-break:keep-all]">{x[locale].name}</span>
                      <span className="text-[15px] leading-[1.6] text-ash [word-break:keep-all]">{x[locale].short}</span>
                      <span aria-hidden className="hidden text-ash transition-transform group-hover:translate-x-1 md:block">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-hairline pt-10">
            <p className="text-body-lg text-graphite [word-break:keep-all]">{t.cta[0]}</p>
            <Link href={`${p}/contact`} className="btn-ink">{t.cta[1]}<span className="arrow">→</span></Link>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}
