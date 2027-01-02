import CheckForm from './CheckForm'
import StudyDots from './StudyDots'
import Link from 'next/link'
import { SITE_CHECK } from '@/data/siteCheck'
import { HUB } from '@/data/tools'

/** Home page: something to try. The dots show our study, the box opens /audit with the visitor's own address. */
export default function SiteCheckBand({ locale }: { locale: 'en' | 'ko' }) {
  const t = SITE_CHECK[locale].band
  return (
    <section id="site-check" aria-labelledby="site-check-title" className="bg-ivory py-20 md:py-28">
      <div className="container-edge grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="text-[15px] font-semibold text-gold">{t.kicker}</p>
          <h2 id="site-check-title" className="mt-3 font-display text-display-lg text-ink text-balance [word-break:keep-all]"><span className="block">{t.h2[0]}</span><span className="block">{t.h2[1]}</span></h2>
          <p className="mt-6 max-w-xl text-body-lg text-graphite [word-break:keep-all]">{t.body}</p>
          <div className="mt-8 max-w-xl"><CheckForm locale={locale} id="home-check-url" /></div>
          <Link href={`${locale === 'ko' ? '/ko' : ''}/tools`} className="btn-ghost mt-3">{HUB[locale].all} ›</Link>
        </div>
        <div className="lg:col-span-6"><StudyDots locale={locale} /></div>
      </div>
    </section>
  )
}
