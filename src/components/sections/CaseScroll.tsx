import Image from 'next/image'
import Link from 'next/link'
import CaseScrollSync from './CaseScrollSync'

type Step = { n: string; title: string; sub: string }

export default function CaseScroll({ locale = 'en' }: { locale?: string }) {
  const isKo = locale === 'ko'
  const prefix = isKo ? '/ko' : ''

  const steps: Step[] = [
    {
      n: '01',
      title: isKo ? '전: 검색에 안 잡히던 사이트' : 'Before: a site Google could not find',
      sub: isKo ? '페이지가 느렸고, 주문은 전화로만 받았습니다.' : 'Pages were slow and orders came in by phone only.',
    },
    {
      n: '02',
      title: isKo ? 'Shopify로 다시 만듦 (한 · 영)' : 'Rebuilt on Shopify, English and Korean',
      sub: isKo ? '6주 걸렸습니다. 휴대폰 화면부터 만들고 로컬 SEO를 넣었습니다.' : 'It took six weeks. Phone layout first, then local SEO.',
    },
    {
      n: '03',
      title: isKo ? '후: 3개월 안에 매출 $10,000+' : 'After: $10,000+ in sales within three months',
      sub: isKo ? '검색 노출은 6주 만에 5배가 됐습니다.' : 'Search visibility went up 5× in six weeks.',
    },
  ]

  return (
    <section id="case-study" className="bg-ink text-white" aria-labelledby="case-title">
      <div className="container-edge py-24 md:py-36">
        <p className="text-[15px] font-semibold text-gold-soft">{isKo ? '실제 사례 연구' : 'A real case study'}</p>
        <h2 data-reveal id="case-title" className="mt-3 text-[clamp(2rem,5vw,4rem)] font-semibold tracking-[-0.045em] leading-[1.02] text-white">
          TJ Flowers <span className="text-white/70">· Manhattan</span>
        </h2>

        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <div className="cs-frame rounded-[18px] overflow-hidden border border-white/10 bg-[#111]">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="ml-3 truncate text-[12px] text-white/70">tjflowersandevents.com</span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/hero/tj-flowers-mockup.jpeg"
                    alt={isKo ? 'TJ Flowers Shopify 사이트' : 'TJ Flowers Shopify site'}
                    fill
                    sizes="(max-width: 1024px) 92vw, 720px"
                    className="cs-shot object-cover object-top"
                  />
                  <span aria-hidden className="cs-scan" />
                  {/* The result, restated on the screen it belongs to (same figures as step 03). */}
                  <div className="cs-badges absolute left-4 bottom-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-black/80 border border-white/15 px-3 py-1.5 text-[13px] font-semibold text-white tabular-nums">
                      {isKo ? '3개월 $10,000+' : '$10,000+ in 3 months'}
                    </span>
                    <span className="rounded-full bg-black/80 border border-white/15 px-3 py-1.5 text-[13px] font-semibold text-white">
                      {isKo ? '검색 노출 5배' : '5× search visibility'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ol className="lg:col-span-5 flex flex-col gap-16 lg:gap-[28vh] lg:py-[6vh]">
            {steps.map((s) => (
              <li key={s.n} data-cs-step={Number(s.n)} className="flex flex-col gap-3">
                <span className="text-[13px] font-medium text-white/70 tabular-nums">{s.n} / 03</span>
                <h3 className="text-[26px] md:text-[34px] font-semibold tracking-[-0.035em] leading-[1.12] text-white text-balance">
                  {s.title}
                </h3>
                <p className="text-[17px] text-white/60 leading-relaxed">{s.sub}</p>
                {s.n === '03' && (
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                    <Link href={`${prefix}/portfolio`} className="btn-ink">
                      {isKo ? '전체 작업 보기' : 'See all work'}
                    </Link>
                    <a
                      href="https://www.tjflowersandevents.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[15px] font-semibold text-gold-soft hover:underline"
                    >
                      {isKo ? '실제 사이트 방문' : 'Visit the live site'} <span aria-hidden>↗</span>
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <CaseScrollSync />
    </section>
  )
}
