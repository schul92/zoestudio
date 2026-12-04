import Link from 'next/link'
import HairlineSketch from './HairlineSketch'

/**
 * Paper hero (preview/paper branch): editorial serif headline, mono labels, one red accent,
 * ruled fact rows and a line drawing that follows the cursor. No gradients, glows or emoji.
 */
const copy = {
  en: {
    kickerL: 'Zoe Lumos — Web · Search · AI',
    kickerR: 'Fort Lee, NJ · Seoul',
    h1a: 'Websites for doctors',
    h1b: 'and B2B,',
    h1mark: 'built to be found.',
    sub: 'Clinic websites that turn searches into booked patients, and B2B sites that win and keep accounts. One bilingual team, English and Korean.',
    cta1: 'Start a project',
    cta2: 'Clinic & dental websites',
    cta2Href: '/industries/medical-clinic-website-design',
    rows: [
      ['Draft', 'One or two key screens, about a week after we talk'],
      ['Build', '5–7 weeks from the day materials arrive'],
      ['Languages', 'English · Korean, plus Japanese, Chinese, Vietnamese'],
      ['Search', 'Google, Naver and AI answers, registered at launch'],
    ],
    steps: [
      ['Consult', 'Treatments, languages and the rules where you practise.'],
      ['Draft', 'A moving link before any contract.'],
      ['Launch', 'Search registration, then monthly care if you want it.'],
    ],
    next: 'Latest launch',
    nextVal: 'Seoul Choice Dental · 4 languages · 132 pages',
    logos: 'Launched with',
  },
  ko: {
    kickerL: '조이루모스 — 웹 · 검색 · AI',
    kickerR: '뉴저지 포트리 · 서울',
    h1a: '병원과 B2B를 위한,',
    h1b: '',
    h1mark: '검색되는 웹사이트.',
    sub: '검색이 진료 예약으로 이어지는 병원 홈페이지, 거래처를 얻고 지키는 B2B 사이트. 한국어와 영어로 한 팀이 만듭니다.',
    cta1: '프로젝트 시작하기',
    cta2: '병원 · 치과 홈페이지 보기',
    cta2Href: '/ko/industries/병원-홈페이지-제작',
    rows: [
      ['시안', '상담 후 약 1주 안에 대표 화면 1–2개'],
      ['제작', '자료를 받은 날부터 5–7주'],
      ['언어', '한국어 · 영어, 일본어 · 중국어 · 베트남어까지'],
      ['검색', '네이버 · 구글 · AI 검색, 오픈 날 등록'],
    ],
    steps: [
      ['상담', '진료 과목, 언어, 지켜야 할 광고 규정을 확인합니다.'],
      ['시안', '계약 전에 움직이는 링크로 먼저 보여드립니다.'],
      ['오픈', '검색 등록까지. 원하시면 월 관리로 이어집니다.'],
    ],
    next: '최근 오픈',
    nextVal: '서울초이스치과의원 · 4개 국어 · 132페이지',
    logos: '함께 오픈한 곳',
  },
} as const

const LOGOS: [string, string][] = [
  ['Seoul Choice Dental', 'https://www.seoulchoicedent.com/'],
  ['TopSkin Clinic', 'https://www.topskinclinicmedspa.com/'],
  ['EndoPia', 'https://endopiaglobal.com/'],
  ['Nailism', 'https://www.nailismusa.com/'],
  ['TJ Flowers', 'https://tjflowersandevents.com/'],
  ["Vito's Pizza", 'https://www.vitospizzaandristorante.com/'],
  ['Salt & Polish', 'https://saltpolish.com/'],
  ['CareK9', 'https://carek9.com/'],
  ['Mochinut', 'https://www.mochinutnynj.com/'],
]

export default function PaperHero({ locale = 'en' }: { locale?: string }) {
  const ko = locale === 'ko'
  const t = ko ? copy.ko : copy.en
  const prefix = ko ? '/ko' : ''

  return (
    <section className="pp-hero" aria-labelledby="pp-h1">
      <div className="container-edge">
        <div className="pp-kicker">
          <span><i className="pp-dot" aria-hidden="true" />{t.kickerL}</span>
          <span className="hidden sm:inline">{t.kickerR}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 pt-12 md:pt-20">
          <div className="lg:col-span-7">
            <h1 id="pp-h1" className="pp-h1">
              {t.h1a}
              <br />
              {t.h1b && <>{t.h1b}<br /></>}
              <span className="pp-mark">{t.h1mark}</span>
            </h1>
            <p className="pp-sub">{t.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href={`${prefix}/contact`} className="pp-btn">
                {t.cta1} <span aria-hidden="true">→</span>
              </Link>
              <Link href={t.cta2Href} className="pp-link">
                {t.cta2} <span aria-hidden="true">→</span>
              </Link>
            </div>

            <dl className="pp-rows">
              {t.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 hidden md:block">
            <HairlineSketch />
          </div>
        </div>

        <ol className="pp-steps">
          {t.steps.map(([k, v], i) => (
            <li key={k}>
              <span className="pp-num">{String(i + 1).padStart(2, '0')}</span>
              <strong>{k}</strong>
              <p>{v}</p>
            </li>
          ))}
        </ol>

        <div className="pp-foot">
          <span>{t.next}</span>
          <span className="pp-foot-val">{t.nextVal}</span>
        </div>

        <div className="pp-logos" aria-label={t.logos}>
          <span className="pp-logos-k">{t.logos}</span>
          <ul>
            {LOGOS.map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
