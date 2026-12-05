import Image from 'next/image'
import Link from 'next/link'

type Device = {
  name: string
  src: string
  industry: { en: string; ko: string }
}

const devices: Device[] = [
  { name: 'Seoul Choice Dental', src: '/portfolio/seoul-choice-dental-live.jpg', industry: { en: 'Seoul · Dental clinic · New', ko: '서울 · 치과의원 · 신규 오픈' } },
  { name: 'TopSkin Clinic', src: '/portfolio/topskin-clinic-live.jpg', industry: { en: 'Duluth, GA · Med spa · New', ko: '조지아 둘루스 · 메드스파 · 신규 오픈' } },
  { name: 'Nailism', src: '/portfolio/nailism-live.jpg', industry: { en: 'Saddle Brook, NJ · B2B salon furniture · New', ko: '뉴저지 새들브룩 · B2B 네일살롱 가구 · 신규 오픈' } },
]

export default function FloatingDevices({ locale = 'en' }: { locale?: 'en' | 'ko' }) {
  const isKo = locale === 'ko'
  const prefix = isKo ? '/ko' : ''

  return (
    <section className="bg-bone section-pad" aria-labelledby="work-in-motion">
      <div className="container-edge">
        <div data-reveal className="text-center max-w-3xl mx-auto">
          <p className="text-[15px] font-semibold text-gold">{isKo ? '최근 오픈' : 'Recent launches'}</p>
          <h2 id="work-in-motion" className="mt-3 font-display text-display-lg text-ink text-balance">
            {isKo ? '2026년 11월에 ' : 'Opened in '}
            <em>{isKo ? '문 연 세 곳.' : 'November 2026.'}</em>
          </h2>
          <p className="mt-5 text-body-lg text-graphite">
            {isKo
              ? '서울 영등포 치과, 조지아 둘루스 메드스파, 뉴저지 새들브룩 네일살롱 가구 제조사.'
              : 'A dental clinic in Seoul, a med spa in Duluth, Georgia, and a salon furniture maker in Saddle Brook, NJ.'}
          </p>
        </div>

        <ul data-reveal-group className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 [perspective:1400px]">
          {devices.map((d) => (
            <li key={d.name}>
              <Link
                href={`${prefix}/portfolio`}
                className="group block kn-card overflow-hidden transition-transform duration-500 ease-out hover:-translate-y-1.5 hover:[transform:rotateX(4deg)_translateY(-6px)]"
              >
                <div className="relative aspect-[16/10] bg-bone">
                  <Image
                    src={d.src}
                    alt={`${d.name} — ${d.industry.en}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 400px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="px-5 py-4 flex items-baseline justify-between gap-3">
                  <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">{d.name}</span>
                  <span className="text-[13px] text-ash">{d.industry[isKo ? 'ko' : 'en']}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-14 md:mt-20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-[20px] md:text-[24px] font-semibold tracking-[-0.03em] text-ink max-w-xl text-balance">
            {isKo
              ? '세 곳 모두 지금 운영 중인 사이트입니다. 직접 열어보셔도 됩니다.'
              : 'All three are live. Open them and click around.'}
          </p>
          <Link href={`${prefix}/portfolio`} className="btn-ghost self-start md:self-auto">
            {isKo ? '전체 작업' : 'View all work'} <span aria-hidden>›</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
