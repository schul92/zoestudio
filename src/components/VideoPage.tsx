import Link from 'next/link'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
import Footer from '@/components/layout/Footer'
import { ScopeList, ShortsTrio } from '@/components/sections/ClinicScope'
import VideoLoop from '@/components/ui/VideoLoop'
import { REELS, VIDEO_PATH } from '@/data/clinicScope'
import { SITE_URL } from '@/lib/siteUrl'

export const VIDEO_META = {
  en: {
    title: 'YouTube Shorts & 3D Motion Graphics, Made to Order | ZOE LUMOS',
    description: 'Video production for clinics and businesses: YouTube Shorts, Instagram Reels and custom 3D motion graphics, from script to captions. In Korean and English.',
  },
  ko: {
    title: '영상 제작 · 유튜브 쇼츠 · 3D 모션그래픽 주문 제작 | 조이루모스',
    description: '유튜브 쇼츠, 인스타그램 릴스, 3D 모션그래픽을 주문받아 만듭니다. 대본, 3D 장면, 목소리, 자막까지 한 팀이 합니다. 병원과 기업, 한국어와 영어. 제작한 쇼츠를 바로 보실 수 있습니다.',
  },
}

const COPY = {
  en: {
    crumb: ['Home', 'Services', 'Video & 3D motion graphics'],
    h1: 'YouTube Shorts and 3D motion graphics, made to order.',
    lead: 'We make short videos, reels and custom 3D motion graphics for clinics and businesses. Script, 3D scenes, voice and captions come from one team, ready for YouTube, Instagram, your website or an ad.',
    cta: 'Ask about a video',
    note: 'YouTube Shorts we made for Seoul Choice Dental in Seoul. Tap one to watch it with sound.',
    reelsTitle: 'A clinic and a cafe need different videos.',
    reelsNote: 'Reels we made for these two clients. Tap one to watch it on Instagram.',
    doTitle: 'What you can order',
    do: [
      ['YouTube Shorts and Instagram Reels', 'Vertical videos that answer one question at a time. Order one, or a series that shares the same look and character.'],
      ['3D motion graphics', 'How a product works, what is inside it, how a procedure goes, how to find you. Things a camera cannot show.'],
      ['Website video', 'A moving first screen, looping product shots and short explainers that stay light enough for a fast page.'],
      ['Ad and social cuts', 'The same film cut for ads, stories and moving card posts, in Korean, English or both.'],
    ],
    howTitle: 'How it goes',
    how: [
      ['Topic and script', 'You send the topic, and a reference video if you have one. We write the script from facts you confirm.'],
      ['A sample first', 'You see the look of the scenes before we make the whole film.'],
      ['Production', '3D, motion, voice, captions and sound.'],
      ['Review and files', 'You check it, we fix it, and you get the finished files with a title and description for posting.'],
    ],
    scopeTitle: 'What we run for one clinic',
    scope: 'Videos work better next to a good website, articles and ads. This is what we do for Seoul Choice Dental today.',
    priceTitle: 'Price',
    price: 'It depends on the length, the number of 3D scenes and how many videos you order, so we quote each project. Send us the topic and a video you like.',
    faqTitle: 'Questions',
    faq: [
      ['Do I need to film anything?', 'No. We build the scenes in 3D and graphics. If you have photos or footage of your place or product, we can put them in.'],
      ['Can I order a single video?', 'Yes. One video is fine. A series costs less work per video because the character and the set are reused.'],
      ['Whose voice is it?', 'An AI narrator, or a recording you send us. Tell us which you prefer before we start.'],
      ['Can you make videos for a clinic?', 'Yes. We leave out patient testimonials, exaggeration and promised results, and the doctor checks the script before it goes out. In Korea, some medical videos need an ad review before posting, so we check that with you first.'],
      ['Can you post them for us too?', 'Yes. We can schedule the posts on your YouTube, Instagram and Facebook accounts. The accounts stay yours.'],
    ],
    relTitle: 'Read next',
    links: [['Case study: Seoul Choice Dental', '/blog/seoul-dental-clinic-website-case-study'], ['Clinic websites', '/industries/clinic-websites'], ['Naver marketing', '/naver-marketing'], ['Google Ads and social media', '/광고대행']],
    end: 'Tell us what is hard to explain. We will show you how it could move.',
    endCta: 'Send a topic',
  },
  ko: {
    crumb: ['홈', '서비스', '영상 · 3D 모션그래픽'],
    h1: '유튜브 쇼츠와 3D 모션그래픽, 주문 제작합니다.',
    lead: '병원과 기업의 짧은 영상, 릴스, 3D 모션그래픽을 만듭니다. 대본, 3D 장면, 목소리, 자막까지 한 팀이 하고, 유튜브와 인스타그램, 홈페이지, 광고에 바로 쓸 수 있게 드립니다.',
    cta: '영상 제작 문의',
    note: '서울초이스치과의원에 만들어 드린 유튜브 쇼츠입니다. 누르면 소리와 함께 볼 수 있습니다.',
    reelsTitle: '병원 영상과 카페 영상은 달라야 합니다.',
    reelsNote: '두 곳에 만들어 드린 릴스입니다. 누르면 인스타그램에서 볼 수 있습니다.',
    doTitle: '이런 영상을 만듭니다',
    do: [
      ['유튜브 쇼츠 · 인스타그램 릴스', '질문 하나에 답하는 세로 영상입니다. 한 편만, 또는 같은 캐릭터와 분위기로 이어지는 시리즈로 주문하실 수 있습니다.'],
      ['3D 모션그래픽', '제품의 작동 원리와 내부 구조, 시술 과정, 찾아오는 길처럼 카메라로 찍기 어려운 것을 보여줍니다.'],
      ['홈페이지 영상', '움직이는 첫 화면, 반복되는 제품 영상, 짧은 설명 영상을 페이지가 느려지지 않게 가볍게 만듭니다.'],
      ['광고 · SNS용 영상', '같은 영상을 광고, 스토리, 움직이는 카드뉴스에 맞게 나눠 드립니다. 한국어, 영어, 두 언어 모두 됩니다.'],
    ],
    howTitle: '이렇게 진행합니다',
    how: [
      ['주제와 대본', '주제와 마음에 드는 참고 영상을 보내주세요. 확인해 주신 사실만으로 대본을 씁니다.'],
      ['샘플 먼저', '전체를 만들기 전에 화면 분위기부터 보여드립니다.'],
      ['제작', '3D, 움직임, 목소리, 자막, 소리를 만듭니다.'],
      ['확인과 전달', '보시고 고칠 곳을 알려주시면 고친 뒤, 올릴 때 쓸 제목과 설명까지 함께 드립니다.'],
    ],
    scopeTitle: '한 병원에서 맡고 있는 일',
    scope: '영상은 좋은 홈페이지, 글, 광고와 함께 있을 때 더 잘 쓰입니다. 지금 서울초이스치과의원에서 저희가 하는 일입니다.',
    priceTitle: '비용',
    price: '길이, 3D 장면 수, 편수에 따라 달라서 건마다 견적을 드립니다. 원하는 주제와 마음에 드는 영상을 보내주세요.',
    faqTitle: '자주 묻는 질문',
    faq: [
      ['촬영을 해야 하나요?', '아니요. 3D와 그래픽으로 장면을 만듭니다. 매장이나 제품 사진, 영상이 있으면 넣어 드릴 수 있습니다.'],
      ['한 편만 주문해도 되나요?', '네, 한 편도 됩니다. 시리즈로 만들면 캐릭터와 배경을 다시 쓰기 때문에 한 편에 드는 작업이 줄어듭니다.'],
      ['목소리는 누가 하나요?', 'AI 음성을 쓰거나, 보내주신 녹음을 넣습니다. 시작하기 전에 원하는 쪽을 알려주세요.'],
      ['병원 영상도 만들 수 있나요?', '네. 치료 경험담, 과장, 결과를 약속하는 표현은 쓰지 않고, 원장님이 대본을 확인한 뒤 내보냅니다. 의료광고 사전심의가 필요한 영상인지도 먼저 함께 확인합니다.'],
      ['올리는 것까지 맡길 수 있나요?', '네. 고객님의 유튜브, 인스타그램, 페이스북 계정에 예약해서 올려 드립니다. 계정은 그대로 고객님 것입니다.'],
    ],
    relTitle: '이어서 보기',
    links: [['제작 사례: 서울초이스치과의원', '/blog/seoul-dental-clinic-website-case-study'], ['병원 홈페이지 제작', '/industries/병원-홈페이지-제작'], ['네이버 마케팅', '/naver-marketing'], ['구글 광고 · SNS 관리', '/광고대행']],
    end: '말로 설명하기 어려운 것이 있다면 보내주세요. 어떻게 움직일지 보여드리겠습니다.',
    endCta: '주제 보내기',
  },
}

export default function VideoPage({ locale }: { locale: 'en' | 'ko' }) {
  const t = COPY[locale]
  const ko = locale === 'ko'
  const p = ko ? '/ko' : ''
  const url = `${SITE_URL}${p}${VIDEO_PATH}`
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: ko ? '영상 제작 · 유튜브 쇼츠 · 3D 모션그래픽' : 'Video production, YouTube Shorts and 3D motion graphics', serviceType: 'Video production', description: VIDEO_META[locale].description, url,
      provider: { '@id': `${SITE_URL}/#organization` }, areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'South Korea' }], availableLanguage: ['ko', 'en'], image: `${SITE_URL}/shorts/og.jpg`,
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[t.crumb[0], ko ? `${SITE_URL}/ko` : SITE_URL], [t.crumb[1], `${SITE_URL}${p}/services`], [t.crumb[2], url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ]
  const h2 = 'font-display text-display-sm tracking-luxury text-ink mb-9 [word-break:keep-all]'
  const body = 'text-graphite leading-[1.75] [word-break:keep-all]'
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <HeaderWrapper locale={locale} />
      <main className="overflow-x-clip bg-ivory text-ink">
        <section className="container-edge pt-28 md:pt-36 pb-16">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-ash">
            <Link href={p || '/'} className="hover:text-ink">{t.crumb[0]}</Link><span className="opacity-50">/</span>
            <Link href={`${p}/services`} className="hover:text-ink">{t.crumb[1]}</Link><span className="opacity-50">/</span><span className="text-ink">{t.crumb[2]}</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h1 className="font-display text-display-lg tracking-luxury text-ink text-balance [word-break:keep-all]">{t.h1}</h1>
              <p className="mt-7 max-w-xl text-body-lg text-graphite [word-break:keep-all]">{t.lead}</p>
              <Link href={`${p}/contact`} className="btn-ink mt-9">{t.cta}<span className="arrow">→</span></Link>
            </div>
            <div className="lg:col-span-7">
              <ShortsTrio locale={locale} />
              <p className="mt-6 text-[13px] text-ash md:mt-10 md:text-center [word-break:keep-all]">{t.note}</p>
            </div>
          </div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={`${h2} !mb-5`}>{t.reelsTitle}</h2>
          <p className={`${body} max-w-2xl`}>{t.reelsNote}</p>
          {REELS.map((r) => (
            <div key={r.client} className="mt-12 grid gap-x-12 gap-y-7 md:mt-16 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="text-[1.35rem] font-medium leading-snug text-ink">{r.client}</h3>
                <p className="mt-1.5 text-[14px] text-ash">{r.place[locale]}</p>
                <p className={`${body} mt-5 max-w-md`}>{r.body[locale]}</p>
              </div>
              {/* Phones: swipe sideways at a size you can read. Wider screens: three in a row. */}
              <ul className="min-w-0 pb-2 max-sm:-mx-6 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-6 max-sm:gap-4 max-sm:overflow-x-auto max-sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:gap-5 lg:col-span-8">
                {r.clips.map((c) => (
                  <li key={c.id} className="min-w-0 max-sm:w-[62%] max-sm:shrink-0 max-sm:snap-start">
                    <a href={c.url} target="_blank" rel="noopener" className="group block">
                      <VideoLoop src={`/shorts/${c.id}.mp4`} poster={`/shorts/${c.id}.jpg`} label={c.title[locale]} className="block aspect-[9/16] h-auto w-full rounded-[18px] object-cover transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none" />
                      <span className="mt-3.5 block text-[15px] leading-snug text-graphite group-hover:text-ink [word-break:keep-all]">{c.title[locale]}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.doTitle}</h2>
          <ul className="max-w-4xl">
            {t.do.map(([a, b]) => (
              <li key={a} className="grid gap-x-8 gap-y-2 border-b border-hairline py-6 md:grid-cols-12">
                <h3 className="text-[1.15rem] font-medium leading-snug text-ink md:col-span-5 [word-break:keep-all]">{a}</h3>
                <p className={`${body} md:col-span-7`}>{b}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.howTitle}</h2>
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{t.how.map(([a, b], i) => <li key={a}><h3 className="mb-3 text-[1.15rem] font-medium leading-snug text-ink [word-break:keep-all]"><span className="mr-2.5 tabular-nums text-gold">{i + 1}</span>{a}</h3><p className={body}>{b}</p></li>)}</ol>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={`${h2} !mb-5`}>{t.scopeTitle}</h2>
          <p className={`${body} max-w-2xl`}>{t.scope}</p>
          <ScopeList locale={locale} />
        </section>

        <section className="container-edge grid gap-12 border-t border-hairline py-16 md:grid-cols-12">
          <div className="md:col-span-4"><h2 className={h2}>{t.priceTitle}</h2><p className={body}>{t.price}</p></div>
          <div className="md:col-span-7 md:col-start-6"><h2 className={h2}>{t.faqTitle}</h2>
            <div className="space-y-9">{t.faq.map(([q, a]) => <div key={q}><h3 className="mb-2 text-[1.15rem] font-medium text-ink [word-break:keep-all]">{q}</h3><p className={body}>{a}</p></div>)}</div>
          </div>
        </section>

        <section className="container-edge border-t border-hairline py-16">
          <h2 className={h2}>{t.relTitle}</h2>
          <ul className="grid max-w-4xl gap-x-10 md:grid-cols-2">{t.links.map(([a, b]) => <li key={b}><Link href={`${p}${b}`} className="flex justify-between border-b border-hairline py-4 text-graphite hover:text-ink">{a}<span aria-hidden>→</span></Link></li>)}</ul>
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
