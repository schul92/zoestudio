import Link from 'next/link'
import VideoLoop from '@/components/ui/VideoLoop'
import { CLINIC_SCOPE, SHORTS, VIDEO_PATH } from '@/data/clinicScope'

/** Three vertical loops standing at an angle, each opening the public Short it was cut from. */
export function ShortsTrio({ locale }: { locale: 'en' | 'ko' }) {
  const pose = [
    'md:[transform:perspective(1400px)_rotateY(16deg)_translateY(18px)]',
    'md:[transform:perspective(1400px)_translateY(-10px)_scale(1.04)] md:z-10',
    'md:[transform:perspective(1400px)_rotateY(-16deg)_translateY(18px)]',
  ]
  return (
    <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
      {SHORTS.map((s, i) => (
        <li key={s.id} className={`relative transition-transform duration-500 ease-out md:hover:[transform:perspective(1400px)_translateY(-14px)_scale(1.06)] md:hover:z-20 motion-reduce:transition-none ${pose[i]}`}>
          <a href={s.youtube} target="_blank" rel="noopener" className="block">
            <VideoLoop
              src={`/shorts/${s.id}.mp4`}
              poster={`/shorts/${s.id}.jpg`}
              label={s.title[locale]}
              className="block aspect-[9/16] h-auto w-full rounded-[14px] md:rounded-[22px] object-cover shadow-[0_30px_70px_-30px_rgba(0,0,0,.7)]"
            />
            <span className="sr-only">{locale === 'ko' ? `${s.title.ko}, 유튜브에서 보기` : `${s.title.en}, watch on YouTube`}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Home page band: one clinic, everything we run for it. Colors are fixed so it reads the same in both themes. */
export default function ClinicScope({ locale = 'en' }: { locale?: string }) {
  const l = locale === 'ko' ? 'ko' : 'en'
  const ko = l === 'ko'
  const p = ko ? '/ko' : ''
  return (
    <section id="clinic-scope" className="overflow-x-clip bg-[#0b0d10] section-pad text-white" aria-labelledby="clinic-scope-title">
      <div className="container-edge">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <p className="text-[15px] font-semibold text-[#e3b75f]">{ko ? '서울초이스치과의원 · 서울 영등포' : 'Seoul Choice Dental · Seoul, Korea'}</p>
            <h2 id="clinic-scope-title" className="mt-4 font-display text-display-lg text-white text-balance [word-break:keep-all]">
              {ko ? '홈페이지부터 3D 쇼츠까지, 한 팀이 합니다.' : 'From the website to 3D shorts, one team.'}
            </h2>
            <p className="mt-6 text-body-lg text-white/75 [word-break:keep-all]">
              {ko
                ? '홈페이지를 만든 뒤에도 영상, 블로그, 광고를 계속 맡고 있습니다. 여기 보이는 영상도 저희가 대본부터 3D까지 직접 만든 유튜브 쇼츠입니다.'
                : 'After launching the site we kept going: videos, articles and ads. The clips here are YouTube Shorts we made ourselves, from the script to the 3D.'}
            </p>
            <Link href={`${p}${VIDEO_PATH}`} className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-white px-7 text-[15px] font-semibold text-[#0b0d10] transition-colors hover:bg-[#e3b75f]">
              {ko ? '영상 · 3D 제작 보기' : 'See video and 3D work'}
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ShortsTrio locale={l} />
          </div>
        </div>
        <ScopeList locale={l} dark />
      </div>
    </section>
  )
}

export function ScopeList({ locale, dark = false }: { locale: 'en' | 'ko'; dark?: boolean }) {
  const line = dark ? 'border-white/15' : 'border-hairline'
  return (
    <dl className={`mt-14 grid gap-x-12 border-t md:mt-20 md:grid-cols-2 ${line}`}>
      {CLINIC_SCOPE.map((s) => (
        <div key={s.name.en} className={`grid gap-1 border-b py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 ${line}`}>
          <dt className={`text-[17px] font-semibold tracking-[-0.01em] [word-break:keep-all] ${dark ? 'text-white' : 'text-ink'}`}>{s.name[locale]}</dt>
          <dd className={`text-[15px] leading-relaxed [word-break:keep-all] ${dark ? 'text-white/70' : 'text-graphite'}`}>{s.body[locale]}</dd>
        </div>
      ))}
    </dl>
  )
}
