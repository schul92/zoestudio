import Link from 'next/link'
import { useTranslation } from '@/hooks/useTranslation'
import { US_LAUNCH_PATHS } from '@/data/usLaunch'
import { AWS_PATHS, LOGISTICS_PATHS } from '@/data/enterprise'

export default function Services({ locale = 'en' }: { locale?: string }) {
  const { t } = useTranslation(locale)
  const prefix = locale === 'ko' ? '/ko' : ''
  const isKo = locale === 'ko'

  // Each discipline deep-links to its service page (homepage link equity);
  // the section CTA below still routes to #contact for conversion.
  const items = [
    {
      no: '01',
      href: `${prefix}/쇼핑몰-제작`,
      title: t.services.webDesign.title,
      blurb: t.services.webDesign.description,
      tags: t.services.webDesign.features.slice(0, 4),
    },
    {
      no: '02',
      href: `${prefix}/services`,
      title: (t.services as any).takeover.title,
      blurb: (t.services as any).takeover.description,
      tags: (t.services as any).takeover.features.slice(0, 4),
    },
    {
      no: '03',
      href: `${prefix}/services/shopify-cost-audit`,
      title: (t.services as any).costAudit.title,
      blurb: (t.services as any).costAudit.description,
      tags: (t.services as any).costAudit.features.slice(0, 4),
    },
    {
      no: '04',
      href: `${prefix}/웹사이트-제작`,
      title: t.services.revamp.title,
      blurb: t.services.revamp.description,
      tags: t.services.revamp.features.slice(0, 4),
    },
    {
      no: '05',
      href: `${prefix}/englewood-nj-seo`,
      title: t.services.seo.title,
      blurb: t.services.seo.description,
      tags: t.services.seo.features.slice(0, 4),
    },
    {
      no: '06',
      href: `${prefix}/광고대행`,
      title: t.services.googleAds.title,
      blurb: t.services.googleAds.description,
      tags: t.services.googleAds.features.slice(0, 4),
    },
    {
      no: '07',
      href: `${prefix}/광고대행`,
      title: t.services.socialMedia.title,
      blurb: t.services.socialMedia.description,
      tags: t.services.socialMedia.features.slice(0, 4),
    },
    { no: '08', href: `${prefix}/video-production`, title: isKo ? '영상 제작 · 유튜브 쇼츠' : 'Video & YouTube Shorts' },
    { no: '09', href: `${prefix}/video-production`, title: isKo ? '3D 모션그래픽 주문 제작' : 'Custom 3D motion graphics' },
  ]

  const enterprise = [
    {
      href: `${prefix}/ai-consulting`,
      kicker: isKo ? 'AI 컨설팅 · 자문' : 'AI consulting & advisory',
      title: isKo ? 'AI를 어디에 쓸지, 자문부터 구축까지' : 'Where AI fits, from advice to a working system',
      blurb: isKo
        ? '업무를 같이 살펴보고 AI에 맡길 일을 정한 뒤, 직접 만들어 지금 쓰는 시스템에 연결합니다. 문의 응대, 문서 검색, 입력 작업, 보고서까지. 자문만 받으셔도 됩니다.'
        : 'We go through your work, choose the jobs AI should do, then build it into the systems you use: inquiries, document search, data entry, reports. Advice on its own is fine too.',
    },
    {
      href: isKo ? '/ko/industries/병원-홈페이지-제작' : '/industries/korean-medical-dental',
      kicker: isKo ? '의사 · 병원 · 치과' : 'Doctors · Clinics · Dental',
      title: isKo ? '진료 예약으로 이어지는 병원 홈페이지' : 'Practice websites that book patients',
      blurb: isKo
        ? '진료 안내, 의료진 소개, 온라인 예약, 보험 안내까지 환자가 찾는 순서대로 만듭니다. 한국어 진료 병원은 한·영 이중언어로, 검색 노출까지 함께 잡습니다.'
        : 'Treatments, providers, online booking and insurance, laid out in the order patients look for them. Bilingual for Korean-speaking practices, with local search built in.',
    },
    {
      href: isKo ? US_LAUNCH_PATHS.ko : US_LAUNCH_PATHS.en,
      kicker: isKo ? '미국 진출 기업' : 'Korean companies entering the US',
      title: isKo ? '미국 진출 기업의 공식 영문 홈페이지' : 'Official US websites for Korean brands',
      blurb: isKo
        ? '미국 1호점·법인·판매를 앞둔 본사를 위해 한국어로 진행하고, 출시 후에는 한국어 관리자 화면으로 직접 운영하게 해 드립니다.'
        : 'For HQ teams opening US stores, entities or online sales: run in Korean, with a Korean-language admin panel after launch.',
    },
    {
      href: isKo ? AWS_PATHS.ko : AWS_PATHS.en,
      kicker: isKo ? 'AWS · API 연동 · 대시보드' : 'AWS · APIs · Dashboards',
      title: isKo ? '흩어진 시스템을 AWS에서 하나로' : 'Your systems, connected on AWS',
      blurb: isKo
        ? '쇼핑몰·창고·회계·거래처 데이터를 고객사 AWS 계정에서 API로 연결하고, 본사와 현장이 같은 숫자를 보는 대시보드를 만듭니다.'
        : 'Commerce, warehouse, accounting and partner data connected by API in your own AWS account, with dashboards HQ and the field share.',
    },
    {
      href: isKo ? LOGISTICS_PATHS.ko : LOGISTICS_PATHS.en,
      kicker: isKo ? '물류 · 3PL' : 'Logistics & 3PL',
      title: isKo ? '물류 회사의 홈페이지 · 포털 · EDI' : 'Websites, portals and EDI for logistics',
      blurb: isKo
        ? '화주용 고객 포털, WMS·EDI(940·945) 연동, 운영 대시보드까지 한 팀이 만듭니다.'
        : 'Shipper portals, WMS and EDI (940 · 945) integration and operations dashboards, from one team.',
    },
  ]

  return (
    <section id="services" className="bg-ivory section-pad" aria-labelledby="services-title">
      <div className="container-edge">
        <div data-reveal className="text-center max-w-3xl mx-auto">
          <p className="text-[15px] font-semibold text-gold">{isKo ? '서비스' : 'Disciplines'}</p>
          <h2 id="services-title" className="mt-3 font-display text-display-lg text-ink text-balance">
            {isKo ? '조용하게, ' : 'Quiet craft, '}
            <em>{isKo ? '그러나 단단하게.' : 'loud results.'}</em>
          </h2>
          <p className="mt-5 text-body-lg text-graphite">{t.services.subtitle}</p>
        </div>

        {/* Our focus — AI consulting first (full width), then doctors and B2B companies (medical practices, Korean HQs launching in the US, systems on AWS, logistics). Set above the SMB disciplines. */}
        <div className="mt-14 md:mt-20">
          <p className="text-[13px] font-semibold text-gold">{isKo ? 'AI · 병원 · B2B' : 'Our focus: AI, doctors & B2B companies'}</p>
          <ul data-reveal-group className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {enterprise.map((e, i) => (
              <li key={e.href} className={`flex ${i === 0 ? 'md:col-span-2' : ''}`}>
                <Link
                  href={e.href}
                  className="group kn-card flex flex-col w-full p-7 md:p-8 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,.25)]"
                >
                  <span className="text-[13px] font-semibold text-gold">{e.kicker}</span>
                  <h3 className="mt-3 text-[23px] md:text-[26px] font-semibold tracking-[-0.035em] leading-[1.15] text-ink text-balance">
                    {e.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-graphite leading-relaxed">{e.blurb}</p>
                  <span className="mt-auto pt-6 text-[15px] font-semibold text-link group-hover:underline">
                    {isKo ? '자세히 보기' : 'Learn more'} <span aria-hidden>›</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-12 md:mt-16 text-[13px] font-semibold text-ash">{isKo ? '매장 · 소상공인' : 'For local businesses'}</p>
        {/* Local-business services as a compact index, so the doctor/B2B cards above carry the weight. Each row
            still links to its full service page (blurbs and features live there). */}
        <ul data-reveal-group className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 border-t border-hairline">
          {items.map((it) => (
            <li key={it.no} className="border-b border-hairline">
              <Link
                href={it.href}
                className="group flex items-center justify-between gap-4 min-h-[60px] py-3 text-[16px] md:text-[17px] font-medium tracking-[-0.01em] text-graphite hover:text-ink transition-colors"
              >
                <span>{it.title}</span>
                <span aria-hidden className="text-ash transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-link">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16 md:mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-[22px] md:text-[28px] font-semibold tracking-[-0.035em] text-ink max-w-xl">
            {isKo ? '필요한 건 딱 하나면 충분합니다.' : 'Start with one. Grow into the rest.'}
          </p>
          <Link href={`${prefix}/#contact`} className="btn-ink">
            {isKo ? '상담 요청' : 'Begin a conversation'}
          </Link>
        </div>
      </div>
    </section>
  )
}
