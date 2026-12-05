
import InView from '@/components/ui/motion/InView'
import CountUp from '@/components/ui/motion/CountUp'
import ScrubText from '@/components/ui/motion/ScrubText'

const metrics = [
  {
    label: { en: 'TJ Flowers revenue after the rebuild', ko: 'TJ Flowers 리빌드 후 매출' },
    value: '$10,000',
    suffix: '+',
    sub: { en: 'within 3 months', ko: '3개월 안에' },
    chart: [8, 12, 14, 20, 28, 42, 60, 78, 100] as number[],
  },
  {
    label: { en: 'Share of TJ Flowers sales from Google search', ko: 'TJ Flowers 매출 중 구글 검색 비중' },
    value: '68',
    suffix: '%',
    sub: { en: 'Shopify data, bots excluded', ko: 'Shopify 데이터, 봇 제외' },
    chart: [92, 95, 94, 96, 97, 97, 98, 98, 98] as number[],
  },
  {
    label: { en: 'Search visibility', ko: '검색 노출' },
    value: '5',
    suffix: '×',
    sub: { en: 'in 6 weeks', ko: '6주 만에' },
    chart: [10, 12, 18, 22, 28, 36, 48, 58, 72] as number[],
  },
]

export default function Proof({
  locale = 'en',
  sectionNumber = '04',
}: {
  locale?: string
  sectionNumber?: string
}) {
  const isKo = locale === 'ko'

  return (
    <section className="relative bg-ivory section-pad hair-bottom overflow-hidden">
      <div className="container-edge">
        {/* Head */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-20 md:mb-24">
          <div className="md:col-span-5">
            <InView className="flex items-center gap-3 overline text-ash mb-6 hair-draw pb-4">
              <span className="section-num not-italic text-ink font-normal">§ {sectionNumber}</span>
              <span className="h-px w-10 bg-hairline" />
              <span>{isKo ? '실제 숫자' : 'Real numbers'}</span>
            </InView>
            <h2 className="font-display text-display-lg text-ink tracking-luxury">
              <InView as="span" className="mask-row">
                <span className="mask-rise block">{isKo ? '맨해튼 꽃집 한 곳의' : 'One Manhattan florist,'}</span>
              </InView>
              <InView as="span" className="mask-row" delay={150}>
                <span className="mask-rise block italic font-light text-gold fraunces-soft">
                  {isKo ? '3개월.' : 'three months.'}
                </span>
              </InView>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:pt-16">
            {/* Scroll-scrubbed statement: words light up as the reader arrives. */}
            <ScrubText className="text-body-lg text-graphite leading-[1.7] max-w-xl">
              {isKo
                ? 'TJ Flowers의 Shopify 데이터입니다. 리빌드 후 매출의 68%가 구글 검색에서 왔고, ChatGPT를 거쳐 들어온 주문도 있었습니다.'
                : 'These are TJ Flowers’ Shopify numbers. After the rebuild, 68% of sales came from Google search, and some orders came in through ChatGPT.'}
            </ScrubText>
          </div>
        </div>

        {/* Metric tiles with micro-charts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {metrics.map((m, i) => (
            <InView
              key={m.value + i}
              className="reveal relative p-8 md:p-10 bg-bone rounded-[4px] overflow-hidden group"
              delay={i * 120}
            >
              {/* Background chart (soft) */}
              <MiniChart
                points={m.chart}
                className="absolute inset-x-0 bottom-0 w-full h-[60%] text-gold/25 group-hover:text-gold/50 transition-colors duration-700"
              />

              <div className="relative z-10">
                <p className="overline text-ash mb-4">
                  {m.label[locale as 'en' | 'ko']}
                </p>
                <div className="font-display text-[clamp(3rem,6vw,4.75rem)] leading-none text-ink tracking-luxury">
                  <CountUp value={m.value} duration={1600} />
                  <span className="italic font-light text-gold">{m.suffix}</span>
                </div>
                <p className="mt-4 text-[12px] text-ash uppercase tracking-wider">
                  {m.sub[locale as 'en' | 'ko']}
                </p>
              </div>
            </InView>
          ))}
        </div>
      </div>
    </section>
  )
}

function MiniChart({
  points,
  className = '',
}: {
  points: number[]
  className?: string
}) {
  const max = Math.max(...points)
  const w = 400
  const h = 120
  const step = w / (points.length - 1)
  const poly = points
    .map((p, i) => `${i * step},${h - (p / max) * h * 0.9 - 4}`)
    .join(' ')
  const area = `0,${h} ${poly} ${w},${h}`

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={className}
      fill="none"
      aria-hidden
    >
      <polygon points={area} fill="currentColor" opacity="0.55" />
      <polyline points={poly} stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle
          key={i}
          cx={i * step}
          cy={h - (p / max) * h * 0.9 - 4}
          r={i === points.length - 1 ? 3 : 1.5}
          fill={i === points.length - 1 ? '#0071E3' : 'currentColor'}
        />
      ))}
    </svg>
  )
}
