/**
 * Korean SMB vertical landing pages.
 * Each industry has English + Korean content keyed by slug.
 * Slugs are dual-keyed so Korean URLs can use hangul for native SEO.
 */

export type IndustryStat = { num: string; suf: string; label: { en: string; ko: string } }
export type IndustryProblem = { title: { en: string; ko: string }; body: { en: string; ko: string }; icon: IconId }
export type IndustryFeature = { title: { en: string; ko: string }; body: { en: string; ko: string } }
export type IndustryFAQ = { q: { en: string; ko: string }; a: { en: string; ko: string } }
type L = { en: string; ko: string }
type L2 = { en: [string, string]; ko: [string, string] }
export type IndustryGallery = {
  eyebrow: L
  title: L2
  body: L
  /** Looping, muted clips recorded from real concept drafts. */
  videos: { mp4: string; webm: string; poster: string; caption: L }[]
  /** Image grid columns on desktop (default 3). */
  cols?: 2
  images: { src: string; width: number; height: number; alt: L; caption: L }[]
}
/** A chip links to its own page when `href` is set (locale-prefixed at render). */
export type IndustrySpecialty = L & { href?: L }
export type IndustrySpecialties = { eyebrow: L; title: L2; body: L; items: IndustrySpecialty[] }
export type IndustryRelated = { label: L; href: L }
export type IndustryProcess = { eyebrow: L; title: L2; steps: { title: L; body: L }[] }

export type IconId =
  | 'clock'
  | 'phone'
  | 'calendar'
  | 'search'
  | 'translate'
  | 'review'
  | 'cart'
  | 'location'
  | 'palette'
  | 'chat'
  | 'chart'
  | 'lock'
  | 'heart'
  | 'shield'
  | 'mobile'

export type Industry = {
  slug: { en: string; ko: string } // URL segment per locale
  name: { en: string; ko: string }
  eyebrow: { en: string; ko: string }
  headline: { en: [string, string]; ko: [string, string] }
  intro: { en: string; ko: string }
  image: string // hero image path
  accent: string // brand accent for hero halo
  stats: IndustryStat[]
  problems: IndustryProblem[]
  features: IndustryFeature[]
  // Optional — renders the home page's "Just launched" card (NewLaunch) after the gallery.
  newLaunch?: boolean
  // Optional — only populate with a REAL, client-approved quote.
  caseStudy?: {
    project: string
    quote: { en: string; ko: string }
    author: string
    role: { en: string; ko: string }
    image: string
  }
  // Optional — illustration / motion showcase, rendered after the features list.
  gallery?: IndustryGallery
  // Optional — every specialty the page serves, as a chip list.
  specialties?: IndustrySpecialties
  // Optional — how an engagement runs, step by step.
  process?: IndustryProcess
  // Optional — internal links to sibling pages, guides and case studies (paths without locale prefix).
  related?: IndustryRelated[]
  // Optional — who the Service schema is for. Defaults to Korean-American small businesses in the US.
  schema?: { audience: L; areaServed: string[] }
  // Optional — false keeps this industry out of the industry × city pages (specialty pages are not local pages).
  cityPages?: false
  faqs: IndustryFAQ[]
  cta: { en: string; ko: string }
  seo: {
    title: { en: string; ko: string }
    description: { en: string; ko: string }
  }
}

export const industries: Industry[] = [
  /* ─── Korean Restaurant ────────────────────────────────────────── */
  {
    slug: { en: 'korean-restaurant', ko: '한식당-웹사이트' },
    name: { en: 'Korean Restaurants', ko: '한식당' },
    eyebrow: { en: 'For Korean restaurants + cafés', ko: '한식당 · 카페를 위한' },
    headline: {
      en: ['Websites for Korean restaurants', 'that fill the room.'],
      ko: ['자리가 차는', '한식당 웹사이트.'],
    },
    intro: {
      en: 'Fort Lee, Flushing, LA Koreatown, Duluth — the Korean restaurant market is fierce and the website is the new shop window. We build menus, online ordering, reservations, and bilingual copy that makes Korean-American diners pick you over the place next door.',
      ko: '포트리 · 플러싱 · LA 코리아타운 · 둘루스 — 한식당 시장은 치열하고, 웹사이트는 이제 새로운 쇼윈도입니다. 한국어 · 영어 이중언어 메뉴, 온라인 주문, 예약, 카피. 옆집이 아닌 우리 매장을 고르게 만드는 웹사이트를 만듭니다.',
    },
    image: '/portfolio/kona-coffee.jpg',
    accent: '#E8D5A3',
    stats: [
      { num: '73', suf: '%', label: { en: 'of Korean restaurants in NJ have outdated sites', ko: '뉴저지 한식당 중 구식 사이트 비율' } },
      { num: '2.1', suf: '×', label: { en: 'average bookings lift after launch', ko: '런칭 후 평균 예약 증가' } },
      { num: '48', suf: 'h', label: { en: 'average launch window', ko: '평균 런칭 기간 (주)' } },
    ],
    problems: [
      {
        icon: 'phone',
        title: { en: 'Phone rings, reservations lost', ko: '전화는 울리지만 예약은 놓칩니다' },
        body: {
          en: 'Peak hours = missed calls = lost tables. Online reservations convert the missed calls into booked seats.',
          ko: '피크 시간대의 부재중 전화 = 놓친 테이블. 온라인 예약이 부재중 전화를 실제 좌석으로 바꿉니다.',
        },
      },
      {
        icon: 'translate',
        title: { en: 'English-only menus lose regulars', ko: '영문 전용 메뉴는 단골을 놓칩니다' },
        body: {
          en: 'Older Korean diners skip menus they can\'t read. Bilingual menus with photos invite everyone back.',
          ko: '한국어를 선호하는 손님은 영문 전용 메뉴를 건너뜁니다. 사진 포함 이중언어 메뉴가 모두를 다시 모시게 합니다.',
        },
      },
      {
        icon: 'search',
        title: { en: 'Invisible on Google Maps', ko: '구글 지도에서 보이지 않음' },
        body: {
          en: 'Local SEO for "Korean BBQ near me" and "한식당 포트리" drives 60%+ of new walk-ins. Most sites don\'t rank.',
          ko: '"Korean BBQ near me", "한식당 포트리" 같은 로컬 검색이 신규 방문 60% 이상을 만듭니다. 대부분 사이트는 잡히지 않습니다.',
        },
      },
      {
        icon: 'mobile',
        title: { en: 'Phone-size menus that hurt to read', ko: '모바일에서 읽기 힘든 메뉴' },
        body: {
          en: '80% of diners look at the menu on their phone. If the PDF menu pinches-and-zooms, they leave.',
          ko: '80%의 손님이 휴대폰으로 메뉴를 봅니다. PDF 메뉴를 확대/축소해야 한다면, 떠납니다.',
        },
      },
    ],
    features: [
      { title: { en: 'Bilingual digital menu with photos', ko: '사진 포함 이중언어 디지털 메뉴' }, body: { en: 'Instant menu edits in Korean or English. Update today\'s specials from your phone during lunch.', ko: '한국어 · 영어로 즉시 메뉴 수정. 점심 시간에 휴대폰으로 오늘의 특선까지 변경.' } },
      { title: { en: 'Online reservations + table management', ko: '온라인 예약 · 테이블 관리' }, body: { en: 'Accept bookings 24/7. SMS + KakaoTalk confirmations. Party size, seating preference, special requests — all captured.', ko: '24/7 예약 접수. SMS · 카카오톡 확인 메시지. 인원수, 좌석 선호, 특별 요청까지 모두 기록.' } },
      { title: { en: 'Online ordering + delivery', ko: '온라인 주문 · 배달' }, body: { en: 'Accept pickup + delivery with Stripe. No third-party commission. Integrates with Toast, Square, or your POS.', ko: 'Stripe로 픽업 · 배달 주문 접수. 서드파티 수수료 없음. Toast · Square · 기존 POS와 연동.' } },
      { title: { en: 'Google Maps + Naver optimization', ko: '구글 지도 · 네이버 최적화' }, body: { en: 'Structured data for menus + dishes, local SEO for every Korean-dense neighborhood, Naver Place sync for Korean tourists.', ko: '메뉴 · 요리 구조화 데이터, 한인 밀집 지역별 로컬 SEO, 한국 관광객을 위한 네이버 플레이스 동기화.' } },
      { title: { en: 'Yelp + Google review integration', ko: 'Yelp · 구글 리뷰 연동' }, body: { en: 'Auto-pull 5-star reviews onto your homepage. Request-review flow after every online order.', ko: '5점 리뷰를 홈페이지에 자동 노출. 모든 온라인 주문 후 리뷰 요청 플로우 실행.' } },
      { title: { en: 'KakaoTalk + SMS marketing', ko: '카카오톡 · SMS 마케팅' }, body: { en: 'Broadcast to your regulars in Korean or English. Birthday discounts, closure days, new menu drops.', ko: '단골에게 한국어 · 영어 브로드캐스트. 생일 할인, 휴무일 공지, 신메뉴 공개.' } },
    ],
    faqs: [
      {
        q: { en: 'How much does a Korean restaurant website cost?', ko: '한식당 웹사이트 제작 비용은 얼마인가요?' },
        a: {
          en: 'Most Korean restaurant sites fit our Standard build, $1,900–$2,900, including bilingual menus, reservations and Google Maps optimization. Full online ordering with payments fits the Store build, $2,900–$4,500. Care plans run $59–$599/month.',
          ko: '이중언어 메뉴, 예약, 구글 지도 최적화 포함 대부분 일반 플랜 $1,900–$2,900에 해당합니다. 결제가 포함된 온라인 주문은 쇼핑몰 플랜 $2,900–$4,500. 월 관리 $59–$599.',
        },
      },
      {
        q: { en: 'Can you translate our existing Korean menu?', ko: '기존 한국어 메뉴를 번역해 주실 수 있나요?' },
        a: {
          en: 'Yes — our team writes both English and Korean copy natively. We don\'t machine-translate. Every dish name is reviewed for cultural context and American diner expectations.',
          ko: '네 — 저희 팀이 한국어 · 영어 모두 원어민 수준으로 작성합니다. 기계 번역 사용 안 함. 모든 메뉴명은 문화적 맥락과 미국 손님의 기대치를 고려해 검토됩니다.',
        },
      },
      {
        q: { en: 'Do you integrate with Toast or Square POS?', ko: 'Toast 또는 Square POS와 연동되나요?' },
        a: {
          en: 'Yes. Online orders flow directly into Toast, Square, Clover, or your preferred POS so your kitchen workflow stays exactly the same.',
          ko: '네. 온라인 주문이 Toast · Square · Clover · 기존 POS로 바로 들어가 주방 워크플로우는 그대로 유지됩니다.',
        },
      },
      {
        q: { en: 'How long does it take to launch?', ko: '런칭까지 얼마나 걸리나요?' },
        a: {
          en: 'Four to six weeks from kickoff for the full build including bilingual copy, menu photography direction, Google Business setup, and online ordering configuration.',
          ko: '이중언어 카피, 메뉴 사진 디렉션, 구글 비즈니스 셋업, 온라인 주문 설정 포함 약 4 — 6주 소요.',
        },
      },
    ],
    cta: {
      en: 'Ready to fill your restaurant every night?',
      ko: '매일 저녁 자리를 채울 준비가 되셨나요?',
    },
    seo: {
      title: {
        en: 'Korean Restaurant Website Design — Bilingual Menus, Online Ordering, Local SEO | Zoe Lumos',
        ko: '한인 식당 홈페이지 제작 — 이중언어 메뉴 · 온라인 주문 | 조이루모스',
      },
      description: {
        en: 'Bilingual websites, online ordering, and reservations for Korean restaurants across Fort Lee, Flushing, LA Koreatown, and the US. Builds $1,900–$4,500 · 2–6 week launch.',
        ko: '포트리 · 플러싱 · LA 코리아타운 등 미국 한식당을 위한 이중언어 홈페이지, 온라인 주문, 예약 시스템. 제작 $1,900–$4,500 · 2–6주 런칭.',
      },
    },
  },

  /* ─── Korean Beauty Salon ──────────────────────────────────────── */
  {
    slug: { en: 'korean-beauty-salon', ko: '한인-뷰티샵-웹사이트' },
    name: { en: 'Korean Beauty + Hair Salons', ko: '한인 뷰티샵 · 헤어샵' },
    eyebrow: { en: 'For Korean nail, hair + beauty studios', ko: '한인 네일 · 헤어 · 뷰티 스튜디오를 위한' },
    headline: {
      en: ['Websites for Korean beauty studios', 'that book themselves.'],
      ko: ['스스로 예약이 차는', '한인 뷰티샵 웹사이트.'],
    },
    intro: {
      en: 'Korean nail art, hair salons, med-spas, and brow studios are winning the American beauty market — because the craft is better. We build booking-first websites that turn Instagram scrollers into scheduled clients and Yelp searchers into regulars.',
      ko: '한인 네일 아트, 헤어샵, 메드스파, 눈썹 스튜디오가 미국 뷰티 시장을 이기고 있습니다 — 기술이 더 좋기 때문입니다. 인스타그램 스크롤러를 예약 고객으로, Yelp 검색자를 단골로 바꾸는 예약 우선 웹사이트를 만듭니다.',
    },
    image: '/portfolio/salt-polish.jpg',
    accent: '#F0DCC4',
    stats: [
      { num: '60', suf: '%', label: { en: 'of first bookings happen after 8pm', ko: '첫 예약의 60%가 오후 8시 이후 발생' } },
      { num: '3.4', suf: '×', label: { en: 'review volume vs. phone-only shops', ko: '전화만 받는 매장 대비 리뷰 수' } },
      { num: '72', suf: 'h', label: { en: 'average advance booking lead', ko: '평균 예약 선행 시간' } },
    ],
    problems: [
      {
        icon: 'clock',
        title: { en: "You close, the phone doesn't", ko: '매장은 닫혀도, 예약 문의는 안 멈춰요' },
        body: { en: 'Two-thirds of beauty bookings happen outside business hours. Without online booking, those clients go to the next salon.', ko: '뷰티 예약의 2/3가 영업시간 외에 발생합니다. 온라인 예약이 없다면, 그 손님은 다른 샵으로 갑니다.' },
      },
      {
        icon: 'palette',
        title: { en: 'Instagram lookbooks ≠ conversion', ko: '인스타 룩북 ≠ 실제 예약' },
        body: { en: 'A beautiful Instagram gets attention. A website with the same aesthetic, real prices, and a "book now" button captures it.', ko: '아름다운 인스타는 주목받지만, 같은 감성에 실제 가격 · 예약 버튼이 있는 웹사이트가 실제 예약으로 이어집니다.' },
      },
      {
        icon: 'review',
        title: { en: 'Yelp + Google reviews dying in silence', ko: 'Yelp · 구글 리뷰가 조용히 죽어가요' },
        body: { en: 'Happy clients don\'t remember to review. The site triggers a review ask at the right moment — after a good experience, not during.', ko: '만족한 고객은 리뷰를 남기는 걸 잊습니다. 웹사이트가 적절한 순간 — 좋은 경험 직후 — 리뷰 요청을 자동으로 트리거합니다.' },
      },
      {
        icon: 'translate',
        title: { en: 'Korean-only clients need Korean-first UX', ko: '한국어 선호 고객에겐 한국어 우선 UX가 필요합니다' },
        body: { en: 'Many Korean-American clients prefer a Korean-language booking flow. Bilingual sites speak to 40% more of the local Korean market.', ko: '많은 한인 고객이 한국어 예약 플로우를 선호합니다. 이중언어 사이트는 현지 한인 시장의 40% 더 많은 고객과 소통합니다.' },
      },
    ],
    features: [
      { title: { en: '24/7 online booking', ko: '24/7 온라인 예약' }, body: { en: 'Square Appointments, Vagaro, or custom. Service duration, add-ons, and staff preference — all captured at booking.', ko: 'Square Appointments · Vagaro · 맞춤 시스템. 서비스 시간, 추가 옵션, 선호 스태프까지 예약 시 모두 기록.' } },
      { title: { en: 'Service × price grid', ko: '서비스 · 가격 그리드' }, body: { en: 'Crystal-clear pricing. Clients stop calling to ask what a fill costs.', ko: '명확한 가격표. 필 비용을 묻는 전화가 사라집니다.' } },
      { title: { en: 'Instagram gallery sync', ko: '인스타그램 갤러리 동기화' }, body: { en: 'Your IG grid auto-syncs to a curated homepage gallery. No manual uploads.', ko: '인스타 그리드가 홈페이지 갤러리로 자동 동기화. 수동 업로드 불필요.' } },
      { title: { en: 'Automated review requests', ko: '자동 리뷰 요청' }, body: { en: 'Send Google + Yelp review requests by SMS or email at the optimal post-service moment.', ko: '서비스 완료 후 최적의 순간에 SMS · 이메일로 구글 · Yelp 리뷰 요청 자동 발송.' } },
      { title: { en: 'Staff profiles + personal booking links', ko: '스태프 프로필 · 개인 예약 링크' }, body: { en: 'Each stylist gets a shareable link for their regulars. Rebooking in one tap.', ko: '각 스타일리스트마다 단골용 공유 링크. 원탭 재예약.' } },
      { title: { en: 'Gift cards + packages', ko: '기프트카드 · 패키지' }, body: { en: 'Sell multi-visit packages and gift cards directly. Most salons see 15% revenue lift from packages alone.', ko: '다회권 · 기프트카드 직접 판매. 대부분 매장이 패키지만으로 15% 매출 상승.' } },
    ],
    faqs: [
      {
        q: { en: 'How much does a salon website cost?', ko: '뷰티샵 웹사이트 제작 비용은 얼마인가요?' },
        a: { en: 'Most beauty studios fit our Standard build, $1,900–$2,900, including booking integration, Instagram and local SEO. Booking care is a +$50/month add-on.', ko: '예약 연동 · 인스타 · 로컬 SEO 포함 대부분 일반 플랜 $1,900–$2,900. 예약 시스템 관리는 월 +$50 부가 서비스.' },
      },
      {
        q: { en: 'Which booking system do you recommend?', ko: '어떤 예약 시스템을 추천하시나요?' },
        a: { en: 'Square Appointments is our default for small teams; Vagaro for salons with 5+ staff; custom Next.js booking when you need full control. We decide together during discovery.', ko: '5인 미만은 Square Appointments가 기본, 5인 이상은 Vagaro, 완전한 커스터마이징이 필요하면 맞춤 Next.js. 디스커버리 단계에서 함께 결정.' },
      },
      {
        q: { en: 'Can you sync our Instagram feed automatically?', ko: '인스타그램 피드가 자동 동기화되나요?' },
        a: { en: 'Yes. Your latest 12 — 24 Instagram posts auto-populate a homepage gallery section, refreshed daily. No manual re-uploading.', ko: '네. 최근 12 — 24개 인스타 포스트가 홈페이지 갤러리에 자동 반영, 매일 갱신. 수동 업로드 불필요.' },
      },
      {
        q: { en: 'Do you work with nail, hair, and brow studios equally?', ko: '네일 · 헤어 · 눈썹 모두 경험 있으신가요?' },
        a: { en: 'Yes — we have launched sites for Korean nail studios in Fort Lee, hair salons in Palisades Park, and brow/lash studios in Manhattan. Each vertical has its own booking nuances we handle.', ko: '네 — 포트리 네일 스튜디오, 팰팍 헤어샵, 맨하탄 눈썹/속눈썹 스튜디오 사이트 런칭 경험 보유. 각 업종별 예약 뉴앙스를 모두 다룹니다.' },
      },
    ],
    cta: { en: 'Ready for a booking calendar that fills itself?', ko: '스스로 채워지는 예약 캘린더를 준비하셨나요?' },
    seo: {
      title: {
        en: 'Korean Beauty Salon Website Design — Online Booking, Instagram Sync, Reviews | Zoe Lumos',
        ko: '한인 미용실·네일샵 홈페이지 제작 — 온라인 예약 · 인스타 연동 | 조이루모스',
      },
      description: {
        en: 'Online booking websites for Korean nail, hair, and beauty studios. Instagram sync, reviews, bilingual UX. Builds from $1,900 · 2–3 week launch.',
        ko: '한인 네일 · 헤어 · 뷰티 스튜디오를 위한 온라인 예약 홈페이지. 인스타 연동, 리뷰, 이중언어 UX. 제작 $1,900부터 · 2–3주 런칭.',
      },
    },
  },

  /* ─── Korean Church ───────────────────────────────────────────── */
  {
    slug: { en: 'korean-church', ko: '한인-교회-홈페이지' },
    name: { en: 'Korean Churches', ko: '한인 교회' },
    eyebrow: { en: 'For Korean-American congregations', ko: '한인 교회 · 성도를 위한' },
    headline: {
      en: ['Church websites for the', 'next generation.'],
      ko: ['다음 세대를 위한', '교회 홈페이지.'],
    },
    intro: {
      en: 'Korean churches face a bilingual audience — first-generation elders and English-service youth — on one website. We design church sites that honor Korean ministry tradition while speaking to 2nd- and 3rd-gen Korean-Americans in the voice they live in.',
      ko: '한인 교회는 한 웹사이트 안에서 1세대 어르신과 영어 예배 청년 양쪽 모두와 소통해야 합니다. 한인 목회의 전통을 존중하면서도 2세 · 3세 한인 청년들의 언어로 말하는 교회 사이트를 만듭니다.',
    },
    image: '/blog/korean-church-website-guide.png',
    accent: '#DCCAA8',
    stats: [
      { num: '68', suf: '%', label: { en: 'of new visitors check the website first', ko: '신규 방문자의 68%가 먼저 사이트 확인' } },
      { num: '40', suf: '%', label: { en: 'of Gen-Z attend via English service', ko: 'Gen-Z의 40%는 영어 예배 참석' } },
      { num: '24', suf: '/7', label: { en: 'sermon archive access', ko: '설교 아카이브 상시 접근' } },
    ],
    problems: [
      { icon: 'translate', title: { en: 'One church, two languages', ko: '한 교회, 두 언어' }, body: { en: 'Korean-service worship schedules, English-service youth groups, family events that span both. One site has to serve all three.', ko: '한국어 예배 일정, 영어 예배 청년부, 모두가 모이는 가족 행사. 하나의 사이트가 세 가지 모두를 담아야 합니다.' } },
      { icon: 'calendar', title: { en: 'Event calendars that actually update', ko: '실제로 업데이트되는 행사 캘린더' }, body: { en: 'Weekly sermons, small groups, retreats, fellowship meals. A calendar staff can update from their phone in Korean or English.', ko: '주일 설교, 소그룹, 수양회, 친교 식사. 스태프가 휴대폰에서 한국어 · 영어로 업데이트하는 캘린더.' } },
      { icon: 'heart', title: { en: 'New-comers scared to walk in', ko: '첫 방문이 두려운 새가족' }, body: { en: 'A good website tells a new family what to expect: where to park, what to wear, where kids go. Removes the first-visit friction.', ko: '좋은 웹사이트는 새가족에게 무엇을 기대할지 알려줍니다: 주차 위치, 복장, 어린이부 위치. 첫 방문의 부담을 없앱니다.' } },
      { icon: 'mobile', title: { en: 'Sermon archives locked in a YouTube playlist', ko: '유튜브 재생목록에 갇힌 설교 아카이브' }, body: { en: 'A searchable, category-tagged sermon library keeps visitors engaged all week — and gets indexed by Google for seekers.', ko: '검색 가능하고 카테고리 태그된 설교 라이브러리가 성도를 한 주 내내 연결합니다 — 구글에 인덱싱되어 영적 검색자에게도 닿습니다.' } },
    ],
    features: [
      { title: { en: 'Bilingual service schedule', ko: '이중언어 예배 일정' }, body: { en: 'Korean 1부 / 2부 / English Service / Youth Service laid out clearly in both languages.', ko: '1부 · 2부 · English Service · 청년부 예배를 두 언어로 명확하게 안내.' } },
      { title: { en: 'Sermon archive with search', ko: '검색 가능한 설교 아카이브' }, body: { en: 'Videos or audio, tagged by series, book of the Bible, and speaker. Searchable in Korean and English.', ko: '비디오 · 오디오, 시리즈 · 성경 · 설교자별 태그. 한국어 · 영어 모두 검색 가능.' } },
      { title: { en: 'Online giving with envelopes', ko: '온라인 헌금 · 봉투' }, body: { en: 'Tithing, missions, building fund, general — all with the same envelope categories your elders recognize.', ko: '십일조, 선교헌금, 건축헌금, 감사헌금 — 어르신들이 아시는 헌금 항목 그대로 온라인 지원.' } },
      { title: { en: 'New-family welcome flow', ko: '새가족 환영 플로우' }, body: { en: 'First-visit info, parking, kids\' ministry, a simple "we\'ll look for you" form.', ko: '첫 방문 안내, 주차, 어린이부, "우리가 먼저 찾아뵙겠습니다" 간단 양식.' } },
      { title: { en: 'Prayer request + counseling form', ko: '기도 제목 · 상담 신청' }, body: { en: 'Private submission routed directly to pastors, never stored publicly.', ko: '공개되지 않고 목회자에게 직접 전달되는 비공개 양식.' } },
      { title: { en: 'Events + small group directory', ko: '행사 · 소그룹 디렉토리' }, body: { en: 'Members find groups by age, day, location. Leaders update their group from their phone.', ko: '성도가 연령 · 요일 · 위치별로 소그룹 탐색. 리더는 휴대폰에서 본인 그룹 업데이트.' } },
    ],
    faqs: [
      { q: { en: 'How much does a church website cost?', ko: '교회 홈페이지 제작 비용은 얼마인가요?' }, a: { en: 'Most Korean church sites fit our Standard build, $1,900–$2,900, including bilingual copy, sermon archive, online giving links and a new-family flow. Care plans run $59–$599/month.', ko: '이중언어 카피 · 설교 아카이브 · 온라인 헌금 연결 · 새가족 플로우 포함 대부분 일반 플랜 $1,900–$2,900. 월 관리 $59–$599.' } },
      { q: { en: 'Do you handle 501(c)(3) tax-deductible giving receipts?', ko: '501(c)(3) 세금 공제 헌금 영수증도 처리되나요?' }, a: { en: 'Yes. We configure Stripe or Tithely so members receive automatic year-end giving statements.', ko: '네. Stripe · Tithely 설정으로 성도들에게 연말 헌금 증명서 자동 발송.' } },
      { q: { en: 'Can our elders update it?', ko: '어르신들도 직접 수정하실 수 있나요?' }, a: { en: 'Yes — we build in a Korean-language CMS interface so Korean-speaking staff update bulletins, sermons, and events without IT help.', ko: '네 — 한국어 CMS 인터페이스로 한국어 사용 스태프가 IT 도움 없이 주보 · 설교 · 행사 업데이트.' } },
      { q: { en: 'Can we embed our YouTube live service?', ko: '유튜브 라이브 예배를 임베드할 수 있나요?' }, a: { en: 'Yes. The homepage auto-switches to live mode when your YouTube stream goes live, then reverts to the archive after.', ko: '네. 유튜브 스트림이 시작되면 홈페이지가 자동으로 라이브 모드로 전환, 종료 후 자동 아카이브 복귀.' } },
    ],
    cta: { en: 'Ready for a website your whole congregation uses?', ko: '온 성도가 사용하는 홈페이지를 준비하셨나요?' },
    seo: {
      title: {
        en: 'Korean Church Website Design — Bilingual, Sermon Archive, Online Giving | Zoe Lumos',
        ko: '한인 교회 홈페이지 제작 — 한어부·영어부 · 설교 · 온라인 헌금 | 조이루모스',
      },
      description: {
        en: 'Websites for Korean-American churches. Bilingual service schedules, searchable sermon archive, online giving, new-family flow. Builds from $1,900.',
        ko: '한인 교회를 위한 홈페이지 제작. 이중언어 예배 안내, 검색 가능한 설교 아카이브, 온라인 헌금, 새가족 플로우. 제작 $1,900부터.',
      },
    },
  },

  /* ─── Korean Academy / Hagwon ─────────────────────────────────── */
  {
    slug: { en: 'korean-academy', ko: '한인-학원-웹사이트' },
    name: { en: 'Korean Academies + Hagwons', ko: '한인 학원 · 학습센터' },
    eyebrow: { en: 'For SAT, tutoring + K-12 hagwons', ko: 'SAT · 튜터링 · K-12 학원을 위한' },
    headline: {
      en: ['Websites that get', 'parents to enroll.'],
      ko: ['학부모가', '등록하게 만드는 웹사이트.'],
    },
    intro: {
      en: 'Korean parents research academies meticulously — tutor credentials, past SAT scores, Ivy League placements, schedule flexibility. The website is where the decision gets made. We build academy sites that answer every question a parent has before the phone call.',
      ko: '한인 학부모는 학원을 꼼꼼히 조사합니다 — 강사 이력, 과거 SAT 점수, 아이비리그 입학 실적, 스케줄 유연성. 결정은 웹사이트에서 일어납니다. 전화 걸기 전 학부모가 궁금한 모든 것에 답하는 학원 사이트를 만듭니다.',
    },
    image: '/blog/korean-tutoring-sat-prep-website.png',
    accent: '#E4D8C4',
    stats: [
      { num: '89', suf: '%', label: { en: 'of Korean parents research online first', ko: '한인 학부모의 89%가 온라인 선조사' } },
      { num: '5.1', suf: '×', label: { en: 'tour requests after launch', ko: '런칭 후 상담 요청 배수' } },
      { num: '11', suf: 'mo', label: { en: 'peak enrollment planning window', ko: '피크 등록 시즌 계획 기간' } },
    ],
    problems: [
      { icon: 'search', title: { en: 'Invisible in "SAT tutor near me"', ko: '"SAT 튜터 근처" 검색에 안 잡힘' }, body: { en: 'Korean parents search in English AND Korean. Most academy sites only rank for one.', ko: '한인 학부모는 영어와 한국어 두 언어로 검색합니다. 대부분 학원 사이트는 한 언어로만 잡힙니다.' } },
      { icon: 'chart', title: { en: 'No proof = no trust', ko: '증거 없음 = 신뢰 없음' }, body: { en: 'Past SAT score charts, college acceptance lists, student testimonials. Parents need hard data to commit.', ko: '과거 SAT 성적 차트, 합격 대학 리스트, 학생 후기. 학부모는 구체적인 데이터로 결정합니다.' } },
      { icon: 'calendar', title: { en: 'Schedule confusion kills enrollment', ko: '스케줄 혼란이 등록을 막습니다' }, body: { en: 'Summer intensives, school-year sessions, mock tests — each has its own calendar. A site has to make it easy.', ko: '여름 특강 · 학기 수업 · 모의고사 — 각각 다른 일정. 사이트가 쉽게 정리해야 합니다.' } },
      { icon: 'chat', title: { en: 'Parents want to text, not fill forms', ko: '학부모는 양식 작성보다 문자로 연락합니다' }, body: { en: 'A one-tap SMS or KakaoTalk link beats a contact form. Korean parents close the form, pick up the phone.', ko: '원탭 SMS · 카카오톡 링크가 양식보다 낫습니다. 한인 학부모는 양식을 닫고 전화를 듭니다.' } },
    ],
    features: [
      { title: { en: 'SAT/ACT score + college placement tables', ko: 'SAT · ACT 점수 · 대학 합격 표' }, body: { en: 'Year-by-year charts, anonymized student cases, Ivy/Top-30 acceptance counts. Built as structured data Google can surface.', ko: '연도별 차트, 익명 학생 케이스, 아이비 · Top 30 합격 수. 구글이 노출할 수 있는 구조화 데이터로 구축.' } },
      { title: { en: 'Bilingual instructor profiles', ko: '이중언어 강사 프로필' }, body: { en: 'Each instructor gets a page with credentials, specialties, and personal note — in Korean and English.', ko: '각 강사마다 이력 · 전문 분야 · 인사말이 담긴 페이지. 한국어 · 영어 모두 제공.' } },
      { title: { en: 'Seasonal program calendar', ko: '시즌별 프로그램 캘린더' }, body: { en: 'Summer intensive, fall SAT prep, winter mock tests. Dates, class sizes, open seats in real time.', ko: '여름 특강, 가을 SAT 대비, 겨울 모의고사. 날짜 · 정원 · 잔여석 실시간 반영.' } },
      { title: { en: 'KakaoTalk + SMS inquiry buttons', ko: '카카오톡 · SMS 문의 버튼' }, body: { en: 'Sticky button always present: "카카오톡으로 문의" / "Text us". Parents prefer text over forms 3:1.', ko: '"카카오톡으로 문의" / "Text us" 상시 버튼. 학부모는 양식보다 문자를 3:1로 선호.' } },
      { title: { en: 'Parent portal for grades + attendance', ko: '학부모 포털 · 성적 · 출결' }, body: { en: 'Secure login for parents to view their child\'s progress, attendance, and mock test scores.', ko: '자녀의 학습 진도, 출결, 모의고사 점수를 확인하는 학부모 전용 보안 로그인.' } },
      { title: { en: 'Free assessment + trial class booking', ko: '무료 레벨 테스트 · 체험 수업 예약' }, body: { en: 'Zero-friction trial flow converts 2 — 3× more than "call to schedule" buttons.', ko: '마찰 없는 체험 플로우가 "전화 예약" 버튼 대비 2 — 3배 더 많이 전환.' } },
    ],
    faqs: [
      { q: { en: 'How much does an academy website cost?', ko: '학원 웹사이트 제작 비용은 얼마인가요?' }, a: { en: 'Most academy sites fit our Standard build, $1,900–$2,900, with programs, schedules, instructors and inquiry or registration forms. A custom parent portal is quoted separately.', ko: '프로그램, 시간표, 강사 소개, 문의·등록 폼 포함 대부분 일반 플랜 $1,900–$2,900. 맞춤 학부모 포털은 별도 견적.' } },
      { q: { en: 'Can we show real score improvements without breaking FERPA?', ko: 'FERPA를 지키면서 실제 점수 향상을 보여줄 수 있나요?' }, a: { en: 'Yes. We show anonymized before/after score ranges ("Our top 10 students averaged +230 on SAT") which is fully compliant and more convincing to parents.', ko: '네. 익명화된 전후 점수 범위 표시 ("저희 상위 10명 학생 평균 SAT +230점") — FERPA 준수 + 학부모 설득력 향상.' } },
      { q: { en: 'Do you integrate with KakaoTalk?', ko: '카카오톡과 연동되나요?' }, a: { en: 'Yes. Sticky KakaoTalk channel button on mobile, auto-opens KakaoTalk with a pre-filled inquiry. Critical for Korean parents.', ko: '네. 모바일에 카카오톡 채널 상시 버튼, 미리 작성된 문의 내용으로 카카오톡 자동 실행. 한인 학부모에게 필수.' } },
      { q: { en: 'Can parents see their child\'s progress?', ko: '학부모가 자녀 진도를 확인할 수 있나요?' }, a: { en: 'Yes — optional secure parent portal with attendance, class homework, mock test scores, and teacher notes. Accessible by parent email login.', ko: '네 — 출결 · 숙제 · 모의고사 점수 · 강사 코멘트가 있는 선택적 보안 포털. 학부모 이메일 로그인으로 접근.' } },
    ],
    cta: { en: 'Ready for a website that pre-sells parents?', ko: '학부모에게 미리 어필하는 웹사이트를 준비하셨나요?' },
    seo: {
      title: {
        en: 'Korean Academy + Hagwon Website Design — SAT, K-12, Parent Portal | Zoe Lumos',
        ko: '한인 학원 홈페이지 제작 — SAT · K-12 · 수강 등록 | 조이루모스',
      },
      description: {
        en: 'Websites for Korean-American academies, SAT prep, and K-12 tutoring. Bilingual instructor profiles, KakaoTalk inquiry, registration. Builds from $1,900.',
        ko: '한인 학원 · SAT · K-12 튜터링을 위한 홈페이지. 이중언어 강사 프로필, 카카오톡 문의, 수강 등록. 제작 $1,900부터.',
      },
    },
  },

  /* ─── Clinic & hospital websites, every specialty, Korea + US ──── */
  {
    slug: { en: 'clinic-websites', ko: '병원-홈페이지-제작' },
    name: { en: 'Clinic & Hospital Websites', ko: '병원 · 치과 홈페이지' },
    eyebrow: { en: 'For doctors of every specialty · Korea and the US', ko: '모든 진료과 의사를 위한 · 한국 · 미국' },
    headline: {
      en: ['Websites for doctors.', 'See the draft first.'],
      ko: ['병원 전문 홈페이지,', '시안부터 먼저 보여드립니다.'],
    },
    intro: {
      en: 'From dentistry to dermatology, orthopedics and Korean medicine. We draw your treatments as precise illustrations, sketch the design, and bring the first screen to life with motion. Before you sign anything, we share a working draft. Copy is checked against medical-advertising rules, and the site is built to be found on Naver, Google and AI search.',
      ko: '치과부터 피부과, 정형외과, 한의원까지. 진료 내용을 정확한 일러스트로 그리고, 디자인 스케치에서 움직이는 첫 화면(모션그래픽)까지 만듭니다. 계약 전에 움직이는 시안 초안을 먼저 보여드리고, 의료법 기준 문구와 네이버 · 구글 · AI 검색까지 한 팀이 맡습니다.',
    },
    image: '/medical/dental-arch.jpg',
    accent: '#E7D9CF',
    newLaunch: true,
    stats: [
      { num: '132', suf: 'p', label: { en: 'pages in the Seoul Choice Dental rebuild (KO · EN · JA · ZH, Nov 2026)', ko: '서울초이스치과의원 리뉴얼 페이지 수 (한·영·일·중, 2026.11 오픈)' } },
      { num: '1', suf: '주', label: { en: 'typical time from consult to first draft', ko: '상담 후 시안 초안까지 (보통)' } },
      { num: '90', suf: '+', label: { en: 'mobile speed target (Google Lighthouse)', ko: '휴대폰 속도 목표 (Google Lighthouse)' } },
    ],
    problems: [
      { icon: 'mobile', title: { en: 'Search engines cannot tell it is a clinic', ko: '검색엔진이 병원인 줄 모르는 홈페이지' }, body: { en: 'We checked 556 Korean dental clinic websites in December 2026. Only 19% describe the clinic in structured data, the part search engines and AI assistants can read without guessing.', ko: '2026년 12월 전국 치과 홈페이지 556곳을 점검했습니다. 검색엔진과 AI가 읽는 구조화 데이터에 병원 정보를 넣은 곳은 19%뿐이었습니다.' } },
      { icon: 'lock', title: { en: 'No secure connection', ko: '보안 연결(https)이 없는 사이트' }, body: { en: 'In the same check, 52% opened without https, so browsers warn patients before they read a word.', ko: '같은 점검에서 52%가 https 없이 열렸습니다. 환자가 글을 읽기도 전에 브라우저가 "주의 요함"을 띄웁니다.' } },
      { icon: 'shield', title: { en: 'Copy that breaks medical-ad rules', ko: '의료법에 걸리는 문구' }, body: { en: '42% showed a word Korean medical-ad reviewers often question: reviews, events, "free", "best".', ko: '42%의 첫 화면에 의료광고 심의에서 자주 문제 되는 단어가 있었습니다. 후기, 이벤트, 무료, 최고 같은 표현입니다.' } },
      { icon: 'palette', title: { en: 'Templates that all look alike', ko: '어디서 본 듯한 템플릿' }, body: { en: 'The same banner and stock smile. If the treatment is never drawn, patients cannot tell one clinic from the next.', ko: '같은 배너, 같은 모델 사진. 진료가 그림으로 보이지 않으면 환자는 병원의 차이를 알 수 없습니다.' } },
    ],
    features: [
      { title: { en: 'Treatment illustrations', ko: '진료 일러스트' }, body: { en: 'Tooth charts, crown sections, shade guides, CT planning: drawn precisely, as artwork. Other specialties get the same care: skin layers, joints, the eye, the spine.', ko: '치아 배열도, 크라운 단면, 셰이드 가이드, CT 계획처럼 진료를 정확한 그림으로 그립니다. 다른 진료과도 피부층, 관절, 눈, 척추를 같은 방식으로 그립니다.' } },
      { title: { en: 'Design sketch → motion graphics', ko: '디자인 스케치 → 모션그래픽' }, body: { en: 'We set the direction in sketches, then animate the first screen in SVG and WebGL. Light enough to stay fast on phones.', ko: '스케치로 방향을 잡고, 첫 화면은 SVG · WebGL로 움직이게 만듭니다. 휴대폰에서도 빠르도록 가볍게 만듭니다.' } },
      { title: { en: 'A draft before you sign', ko: '계약 전 시안 초안' }, body: { en: 'After a short consult we share one or two key screens as a live, moving link. Decide after you have seen it.', ko: '상담 후 대표 화면 1–2개를 움직이는 링크로 먼저 보내드립니다. 보시고 결정하시면 됩니다.' } },
      { title: { en: 'Medical-ad compliant copy', ko: '의료법 기준 문구' }, body: { en: 'No patient reviews, before/after photos, discounts or superlatives; specialist titles exactly as licensed.', ko: '후기, 전후 사진, 가격 할인, 과장 표현 없이 씁니다. "전문" 표기는 실제 전문의 자격대로만 합니다.' } },
      { title: { en: 'Naver, Google and AI search', ko: '네이버 · 구글 · AI 검색' }, body: { en: 'Built to Naver Search Advisor\'s official guide and Google\'s, with structured clinic data for AI answers.', ko: '네이버 서치어드바이저 공식 가이드와 구글 기준으로 만들고, AI 검색이 읽는 병원 정보까지 넣습니다.' } },
      { title: { en: 'Hours and booking that work', ko: '진료시간 · 예약 연결' }, body: { en: 'Late hours shown automatically; booking, KakaoTalk and phone one tap away.', ko: '야간진료를 자동으로 표시하고, 네이버 예약 · 카카오톡 · 전화를 한 번에 연결합니다.' } },
    ],
    gallery: {
      eyebrow: { en: 'Illustration · sketch · motion', ko: '일러스트 · 디자인 스케치 · 모션그래픽' },
      title: { en: ['Treatments, drawn.', 'First screens that move.'], ko: ['진료를 그림으로,', '첫 화면은 움직이게.'] },
      body: { en: 'Frames from real concept drafts we made for a dental clinic in Seoul. Every specialty can be drawn this way.', ko: '서울의 한 치과를 위해 만든 실제 시안의 장면들입니다. 어떤 진료과든 같은 방식으로 그립니다.' },
      videos: [
        { mp4: '/medical/dental-arch-motion.mp4', webm: '/medical/dental-arch-motion.webm', poster: '/medical/dental-arch-motion.jpg', caption: { en: 'Tooth chart that inks itself, then points to each treatment', ko: '선이 그려지며 진료 자리를 짚어 주는 치아 배열도' } },
        { mp4: '/medical/crown-motion.mp4', webm: '/medical/crown-motion.webm', poster: '/medical/crown-motion.jpg', caption: { en: 'Crown seating onto the prepared tooth', ko: '지대치에 맞춰 내려앉는 크라운 단면' } },
      ],
      images: [
        { src: '/medical/veneer-shade.jpg', width: 1200, height: 1046, alt: { en: 'Front tooth with a shade guide', ko: '앞니 정면과 셰이드 가이드 일러스트' }, caption: { en: 'Veneers: matching shade to the neighbouring teeth', ko: '라미네이트 · 옆 치아 색 맞추기' } },
        { src: '/medical/implant-cbct.jpg', width: 1200, height: 834, alt: { en: 'CT-style implant planning drawing', ko: 'CT 위 임플란트 계획 그림' }, caption: { en: 'Implants: planned on CT before placement', ko: '임플란트 · CT 위에서 먼저 계획' } },
        { src: '/medical/wisdom-loupe.jpg', width: 1200, height: 763, alt: { en: 'Impacted wisdom tooth under a loupe', ko: '확대경으로 본 누운 사랑니' }, caption: { en: 'Wisdom teeth: the nerve canal under a loupe', ko: '사랑니 · 확대경으로 본 신경관 거리' } },
        { src: '/medical/gum-probe.jpg', width: 1200, height: 984, alt: { en: 'Gums with a periodontal probe', ko: '잇몸과 치주 탐침 일러스트' }, caption: { en: 'Gum care: pocket depth, tooth by tooth', ko: '잇몸 치료 · 치아별 잇몸 깊이' } },
        { src: '/medical/molar-engraving.jpg', width: 1120, height: 1280, alt: { en: 'Engraving-style molar illustration', ko: '판화 느낌의 어금니 일러스트' }, caption: { en: 'Natural teeth first: an engraving-style molar', ko: '자연치아 우선 · 판화 스타일 어금니' } },
        { src: '/medical/crown-section.jpg', width: 1200, height: 1165, alt: { en: 'Crown section drawing with materials', ko: '크라운 단면과 재료 선택 일러스트' }, caption: { en: 'Crowns: zirconia, ceramic or gold', ko: '보철 · 지르코니아 · 세라믹 · 골드' } },
      ],
    },
    specialties: {
      eyebrow: { en: 'Every specialty', ko: '모든 진료과' },
      title: { en: ['Whatever you treat,', 'we can draw it.'], ko: ['어떤 진료든,', '그림과 화면으로.'] },
      body: { en: 'Clinics in Korea get Naver, KakaoTalk and Korean medical-ad rules; practices in the US get Google, HIPAA-ready forms and bilingual pages.', ko: '한국 병원은 네이버 · 카카오톡 · 의료법 기준으로, 미국 병원은 구글 · HIPAA 양식 · 한영 페이지로 만듭니다.' },
      items: [
        { en: 'Dentistry', ko: '치과', href: { en: '/industries/dental-website-design', ko: '/industries/치과-홈페이지-제작' } }, { en: 'Dermatology', ko: '피부과', href: { en: '/industries/dermatology-med-spa-website-design', ko: '/industries/피부과-홈페이지-제작' } }, { en: 'Plastic surgery', ko: '성형외과' },
        { en: 'Ophthalmology', ko: '안과' }, { en: 'Orthopedics', ko: '정형외과' }, { en: 'Rehabilitation', ko: '재활의학과' },
        { en: 'Neurosurgery', ko: '신경외과' }, { en: 'Pain medicine', ko: '마취통증의학과' }, { en: 'Internal medicine', ko: '내과' },
        { en: 'Family medicine', ko: '가정의학과' }, { en: 'Pediatrics', ko: '소아청소년과' }, { en: 'OB/GYN', ko: '산부인과' },
        { en: 'ENT', ko: '이비인후과' }, { en: 'Urology', ko: '비뇨의학과' }, { en: 'Psychiatry', ko: '정신건강의학과' },
        { en: 'Radiology', ko: '영상의학과' }, { en: 'Korean medicine', ko: '한의원' }, { en: 'Hospitals', ko: '병원 · 종합병원' },
      ],
    },
    process: {
      eyebrow: { en: 'How it works', ko: '진행 순서' },
      title: { en: ['Draft first,', 'contract second.'], ko: ['시안 먼저,', '계약은 그다음.'] },
      steps: [
        { title: { en: 'Consult', ko: '상담' }, body: { en: 'Your specialty, the treatments to feature and the searches patients use near you.', ko: '진료과, 강조할 진료, 우리 동네 환자들의 검색어를 확인합니다.' } },
        { title: { en: 'Draft shared', ko: '시안 초안 공유' }, body: { en: 'One or two key screens as a moving link, usually within a week. No contract yet.', ko: '대표 화면 1–2개를 움직이는 링크로 보통 1주 안에 보내드립니다. 아직 계약 전입니다.' } },
        { title: { en: 'Build', ko: '계약 · 제작' }, body: { en: 'About 5–7 weeks once materials arrive, paid in stages.', ko: '자료를 받은 날부터 약 5–7주, 단계별로 결제합니다.' } },
        { title: { en: 'Launch and care', ko: '오픈 · 관리' }, body: { en: 'Speed and search checks at launch; monthly care if you want it.', ko: '오픈 때 속도와 검색을 점검하고, 원하시면 월 관리로 이어갑니다.' } },
      ],
    },
    faqs: [
      { q: { en: 'Can we really see a draft before signing?', ko: '계약 전에 정말 시안을 볼 수 있나요?' }, a: { en: 'Yes. We send one or two key screens as a live link at no cost. If you like it, we sign then.', ko: '네. 대표 화면 1–2개를 움직이는 링크로 비용 없이 먼저 보내드립니다. 마음에 드시면 그때 계약합니다.' } },
      { q: { en: 'Can you illustrate specialties other than dentistry?', ko: '치과 말고 다른 진료과도 일러스트가 되나요?' }, a: { en: 'Yes: skin layers for dermatology, joints and spine for orthopedics, the eye for ophthalmology, and so on, drawn in the same precise way.', ko: '네. 피부과는 피부층, 정형외과는 관절과 척추, 안과는 눈 구조처럼 같은 방식으로 정확하게 그립니다.' } },
      { q: { en: 'Do you work with clinics in Korea? How do we pay?', ko: '한국 병원도 가능한가요? 결제는요?' }, a: { en: 'Yes. Consults and builds run in Korean; payment is by card on our zoelumos.com payment link, charged in USD.', ko: '네. 상담과 제작은 한국어로 하고, 결제는 zoelumos.com 결제 링크에서 해외 결제 카드로 합니다(USD 청구).' } },
      { q: { en: 'Do you also do Naver marketing?', ko: '네이버 마케팅도 하나요?' }, a: { en: 'Yes, for clinics in Korea: we manage your Naver Place (Smartplace) listing, run your own Naver brand blog, and run Naver search ads (Powerlink, Place ads) inside your own ad account, with a monthly Naver and Google rank report. Every account stays in your name. We never rent agency blogs, buy reviews or promise rankings.', ko: '네. 한국 병원이라면 네이버 플레이스(스마트플레이스) 관리, 병원 명의 네이버 브랜드 블로그 운영, 네이버 검색광고(파워링크 · 플레이스 광고) 운영을 함께 맡고, 매달 네이버 · 구글 순위를 보고드립니다. 모든 계정은 병원 명의 그대로이고, 대행사 블로그 임대 · 리뷰 구매 · 순위 보장은 하지 않습니다.' } },
      { q: { en: 'What about Korean medical-ad law?', ko: '의료법 위반이 걱정됩니다.' }, a: { en: 'We write and review copy against Medical Service Act Art. 56. Final approval stays with the clinic, and our review is not legal advice.', ko: '문구를 의료법 56조 기준으로 쓰고 검토합니다. 최종 승인은 병원에서 하시며, 저희 검토는 법률 자문이 아닙니다.' } },
      { q: { en: 'How much does it cost?', ko: '비용은 얼마인가요?' }, a: { en: 'It depends on the number of pages and languages. You get a fixed quote after seeing the draft.', ko: '페이지 수와 언어에 따라 달라집니다. 시안 초안을 보신 뒤 확정 견적을 드립니다.' } },
    ],
    schema: {
      audience: { en: 'Doctors and clinic owners in Korea and the United States', ko: '한국 · 미국의 병원 · 치과 원장' },
      areaServed: ['South Korea', 'United States'],
    },
    related: [
      { label: { en: 'Dental website design', ko: '치과 홈페이지 제작' }, href: { en: '/industries/dental-website-design', ko: '/industries/치과-홈페이지-제작' } },
      { label: { en: 'Dermatology and med spa website design', ko: '피부과 · 메디스파 홈페이지 제작' }, href: { en: '/industries/dermatology-med-spa-website-design', ko: '/industries/피부과-홈페이지-제작' } },
      { label: { en: 'Naver marketing for clinics', ko: '병원 네이버 마케팅' }, href: { en: '/naver-marketing', ko: '/naver-marketing' } },
      { label: { en: 'Clinic website and marketing guide', ko: '병원 홈페이지 · 마케팅 가이드' }, href: { en: '/clinic-website-marketing-guide', ko: '/clinic-website-marketing-guide' } },
      { label: { en: 'Case study: Seoul Choice Dental', ko: '사례: 서울초이스치과의원 리뉴얼' }, href: { en: '/blog/seoul-dental-clinic-website-case-study', ko: '/blog/seoul-dental-clinic-website-case-study' } },
      { label: { en: 'Case study: TopSkin Clinic Med Spa', ko: '사례: TopSkin Clinic Med Spa' }, href: { en: '/blog/med-spa-website-case-study-duluth-ga', ko: '/blog/med-spa-website-case-study-duluth-ga' } },
    ],
    cta: { en: 'Want to see a draft first?', ko: '시안 초안부터 받아보시겠어요?' },
    seo: {
      title: {
        en: 'Clinic & Dental Website Design for Doctors, Korea and US | Zoe Lumos',
        ko: '병원·치과 홈페이지 제작 — 서울·미국 의사를 위한 홈페이지, 시안 먼저 | 조이루모스',
      },
      description: {
        en: 'Clinic and dental websites for doctors in Korea and the US, with Naver and Google marketing. See a working draft before you sign. Recent: Seoul Choice Dental, 132 pages.',
        ko: '치과 · 피부과 · 정형외과 · 한의원 등 모든 진료과 병원 홈페이지 제작 · 리뉴얼. 의료법 기준 문구, 네이버 · 구글 등록, 네이버 마케팅까지. 서울초이스치과의원(4개 국어 132페이지) 사례. 계약 전 시안 먼저.',
      },
    },
  },

  /* ─── Dental websites (specialty page under the clinic hub) ───── */
  {
    slug: { en: "dental-website-design", ko: "치과-홈페이지-제작" },
    name: { en: "Dental Website Design", ko: "치과 홈페이지 제작" },
    eyebrow: { en: "For dentists · Korea and the US", ko: "치과 원장님을 위한 · 한국 · 미국" },
    headline: {
      en: ["Dental websites,", "one page per treatment."],
      ko: ["치과 홈페이지,", "진료마다 한 페이지씩."],
    },
    intro: {
      en: "Implants, orthodontics, wisdom teeth, gum care, veneers: every treatment gets its own page, drawn as an illustration, written within medical-ad rules and registered on Naver and Google. Our latest, Seoul Choice Dental in Seoul, opened in November 2026 with 132 pages in four languages. You see a working draft before you sign.",
      ko: "임플란트, 교정, 사랑니, 잇몸 치료, 라미네이트까지 진료마다 한 페이지씩 만듭니다. 진료는 일러스트로 그리고, 문구는 의료법 기준으로 쓰고, 네이버와 구글에 등록합니다. 2026년 11월 오픈한 서울초이스치과의원은 4개 국어 132페이지입니다. 계약 전에 움직이는 시안 초안을 먼저 보여드립니다.",
    },
    image: "/medical/implant-cbct.jpg",
    accent: "#DCE5E1",
    newLaunch: true,
    cityPages: false,
    schema: {
      audience: { en: "Dentists and dental clinic owners in Korea and the United States", ko: "한국 · 미국의 치과 원장" },
      areaServed: ["South Korea", "United States"],
    },
    stats: [
      { num: "19", suf: "", label: { en: "treatment pages per language in the Seoul Choice Dental rebuild", ko: "서울초이스치과의원 리뉴얼의 언어별 진료 페이지 수" } },
      { num: "4", suf: "", label: { en: "languages on one site: Korean, English, Japanese, Chinese", ko: "한 사이트에 담은 언어: 한국어 · 영어 · 일본어 · 중국어" } },
      { num: "556", suf: "", label: { en: "Korean dental websites we checked in December 2026", ko: "2026년 12월에 직접 점검한 전국 치과 홈페이지 수" } },
    ],
    problems: [
      { icon: "search", title: { en: "Every treatment on one page", ko: "모든 진료가 한 페이지에" }, body: { en: "One \"treatments\" page cannot answer a search for implants, braces and wisdom teeth at the same time. Patients look up one treatment and one neighbourhood at a time.", ko: "\"진료 안내\" 한 페이지로는 임플란트, 교정, 사랑니 검색에 동시에 답할 수 없습니다. 환자는 진료 하나와 동네 하나를 묶어 검색합니다." } },
      { icon: "mobile", title: { en: "No https, nothing for machines to read", ko: "https가 없고, 검색엔진이 못 읽고" }, body: { en: "Of the 556 dental sites we checked, 52% opened without a secure connection and only 19% described the clinic in structured data.", ko: "점검한 치과 홈페이지 556곳 중 52%는 보안 연결(https) 없이 열렸고, 구조화 데이터에 병원 정보를 넣은 곳은 19%뿐이었습니다." } },
      { icon: "shield", title: { en: "Words a review would flag", ko: "심의에 걸릴 수 있는 단어" }, body: { en: "42% showed a word Korean medical-ad reviewers often question: reviews, events, \"free\", \"best\".", ko: "42%의 첫 화면에 의료광고 심의에서 자주 문제 되는 단어가 있었습니다. 후기, 이벤트, 무료, 최고 같은 표현입니다." } },
      { icon: "calendar", title: { en: "Hours shown as a picture", ko: "그림 한 장으로 올린 진료시간" }, body: { en: "Evening and Saturday hours often decide the choice. A timetable saved as an image goes stale the first time the schedule changes, and search engines cannot read it.", ko: "야간 · 토요 진료는 병원을 고르는 큰 이유입니다. 이미지로 올린 진료시간표는 일정이 바뀌는 순간 틀린 정보가 되고, 검색엔진도 읽지 못합니다." } },
    ],
    features: [
      { title: { en: "A page for each treatment", ko: "진료별 페이지" }, body: { en: "Implants, orthodontics, wisdom teeth, gum care, crowns, veneers, children's dentistry. Each page covers what it is, who it suits, how the visit goes and what to watch for afterwards.", ko: "임플란트, 교정, 사랑니, 잇몸 치료, 보철, 라미네이트, 소아치과. 페이지마다 어떤 진료인지, 누구에게 맞는지, 내원 순서와 주의사항을 담습니다." } },
      { title: { en: "Treatment illustrations", ko: "진료 일러스트" }, body: { en: "Tooth charts, crown sections, shade guides and CT planning, drawn precisely so patients can see what the words mean.", ko: "치아 배열도, 크라운 단면, 셰이드 가이드, CT 계획을 정확한 그림으로 그려 환자가 설명을 눈으로 이해하게 합니다." } },
      { title: { en: "Medical-ad compliant copy", ko: "의료법 기준 문구" }, body: { en: "No patient reviews, before/after photos, discounts or superlatives; specialist titles exactly as licensed. Our review is not legal advice, and final approval stays with the clinic.", ko: "후기, 전후 사진, 가격 할인, 과장 표현 없이 씁니다. \"전문\" 표기는 실제 전문의 자격대로만 합니다. 저희 검토는 법률 자문이 아니며 최종 승인은 병원에서 하십니다." } },
      { title: { en: "Open-now status and booking", ko: "지금 진료 중 표시 · 예약 연결" }, body: { en: "The site reads your timetable and shows whether you are open right now, with Naver booking, KakaoTalk and the phone one tap away.", ko: "진료시간표를 읽어 지금 진료 중인지 자동으로 표시하고, 네이버 예약 · 카카오톡 · 전화를 한 번에 연결합니다." } },
      { title: { en: "Naver, Google and AI search", ko: "네이버 · 구글 · AI 검색" }, body: { en: "Registered with Naver Search Advisor and Google Search Console, with Dentist structured data so AI answers can read your hours, address and treatments.", ko: "네이버 서치어드바이저와 구글 서치 콘솔에 등록하고, AI 검색이 진료시간 · 주소 · 진료 과목을 읽도록 치과 구조화 데이터를 넣습니다." } },
      { title: { en: "Real pages in each language", ko: "언어마다 실제 페이지" }, body: { en: "Korean, English, Japanese and Chinese for clinics in Seoul; English and Korean for Korean-American practices in the US. Real pages, not a translate button.", ko: "서울의 치과는 한국어 · 영어 · 일본어 · 중국어, 미국 한인 치과는 영어 · 한국어. 번역 버튼이 아니라 언어마다 실제 페이지를 만듭니다." } },
    ],
    gallery: {
      eyebrow: { en: "Recent work", ko: "최근 작업" },
      title: { en: ["Seoul Choice Dental,", "rebuilt in four languages."], ko: ["서울초이스치과의원,", "4개 국어로 다시 만들었습니다."] },
      body: { en: "Screens from the live site, opened in November 2026. The old site was on Wix.", ko: "2026년 11월 오픈한 실제 사이트 화면입니다. 이전 사이트는 Wix였습니다." },
      cols: 2,
      videos: [],
      images: [
        { src: "/blog/seoul-choice-dental/home.jpg", width: 1600, height: 1000, alt: { en: "Seoul Choice Dental home page with an illustrated tooth chart", ko: "치아 배열도 일러스트가 있는 서울초이스치과의원 첫 화면" }, caption: { en: "Home: a tooth chart that points to each treatment", ko: "첫 화면 · 진료 자리를 짚어 주는 치아 배열도" } },
        { src: "/blog/seoul-choice-dental/implant.jpg", width: 1600, height: 1000, alt: { en: "Implant treatment page with a step-by-step illustration", ko: "단계별 일러스트가 있는 임플란트 진료 페이지" }, caption: { en: "Implants: one page, explained step by step", ko: "임플란트 · 한 페이지에서 단계별로 설명" } },
        { src: "/blog/seoul-choice-dental/japanese.jpg", width: 1600, height: 1000, alt: { en: "Japanese version of the Seoul Choice Dental site", ko: "서울초이스치과의원 일본어 페이지" }, caption: { en: "Japanese: a real page, not machine translation", ko: "일본어 · 번역 버튼이 아닌 실제 페이지" } },
        { src: "/blog/seoul-choice-dental/mobile.jpg", width: 1600, height: 1000, alt: { en: "Seoul Choice Dental on a phone with call and Naver booking buttons", ko: "전화 · 네이버 예약 버튼이 있는 휴대폰 화면" }, caption: { en: "Phone: call and Naver booking always in reach", ko: "휴대폰 · 전화와 네이버 예약이 항상 아래에" } },
      ],
    },
    process: {
      eyebrow: { en: "How it works", ko: "진행 순서" },
      title: { en: ["Draft first,", "contract second."], ko: ["시안 먼저,", "계약은 그다음."] },
      steps: [
        { title: { en: "Consult", ko: "상담" }, body: { en: "The treatments to feature, your hours, and the searches patients use near you.", ko: "강조할 진료, 진료시간, 우리 동네 환자들의 검색어를 확인합니다." } },
        { title: { en: "Draft shared", ko: "시안 초안 공유" }, body: { en: "One or two key screens as a moving link, usually within a week. No contract yet.", ko: "대표 화면 1–2개를 움직이는 링크로 보통 1주 안에 보내드립니다. 아직 계약 전입니다." } },
        { title: { en: "Build", ko: "계약 · 제작" }, body: { en: "About 5–7 weeks once materials arrive, paid in stages.", ko: "자료를 받은 날부터 약 5–7주, 단계별로 결제합니다." } },
        { title: { en: "Launch and care", ko: "오픈 · 관리" }, body: { en: "Naver and Google registration at launch; monthly care and Naver marketing if you want them.", ko: "오픈과 함께 네이버 · 구글에 등록하고, 원하시면 월 관리와 네이버 마케팅으로 이어갑니다." } },
      ],
    },
    related: [
      { label: { en: "Clinic and hospital websites, every specialty", ko: "병원 홈페이지 제작 (모든 진료과)" }, href: { en: "/industries/clinic-websites", ko: "/industries/병원-홈페이지-제작" } },
      { label: { en: "Naver marketing for clinics", ko: "병원 네이버 마케팅" }, href: { en: "/naver-marketing", ko: "/naver-marketing" } },
      { label: { en: "Case study: Seoul Choice Dental", ko: "사례: 서울초이스치과의원 리뉴얼" }, href: { en: "/blog/seoul-dental-clinic-website-case-study", ko: "/blog/seoul-dental-clinic-website-case-study" } },
      { label: { en: "Dental redesign: cost, timeline and 7 quote checks", ko: "치과 홈페이지 리뉴얼 비용 · 기간 · 견적서 체크 7가지" }, href: { en: "/blog/dental-website-redesign-cost-timeline-quote-checklist-2026", ko: "/blog/dental-website-redesign-cost-timeline-quote-checklist-2026" } },
      { label: { en: "Website checklist for Korean-American dental practices", ko: "미국 한인 치과 홈페이지 체크리스트" }, href: { en: "/blog/korean-american-dental-clinic-website-checklist-2026", ko: "/blog/korean-american-dental-clinic-website-checklist-2026" } },
      { label: { en: "Clinic website and marketing guide", ko: "병원 홈페이지 · 마케팅 가이드" }, href: { en: "/clinic-website-marketing-guide", ko: "/clinic-website-marketing-guide" } },
    ],
    faqs: [
      { q: { en: "How much does a dental website cost?", ko: "치과 홈페이지 제작 비용은 얼마인가요?" }, a: { en: "It depends on how many treatment pages and languages you need. We share a draft first, then give a fixed quote, so the number does not move during the build.", ko: "진료 페이지 수와 언어 수에 따라 달라집니다. 시안 초안을 먼저 보여드린 뒤 확정 견적을 드리기 때문에 제작 중에 금액이 바뀌지 않습니다." } },
      { q: { en: "How long does it take?", ko: "기간은 얼마나 걸리나요?" }, a: { en: "The first draft usually arrives within a week of the consult. The full build takes about 5 to 7 weeks from the day we receive your materials.", ko: "상담 후 시안 초안은 보통 1주 안에 드립니다. 전체 제작은 자료를 받은 날부터 약 5–7주입니다." } },
      { q: { en: "Can you move us off Wix, imweb or an old agency site?", ko: "Wix · 아임웹이나 기존 업체 사이트에서 옮길 수 있나요?" }, a: { en: "Yes. Seoul Choice Dental moved from Wix. We carry the content over, keep the domain in the clinic's name, and register the new site with Naver Search Advisor and Google Search Console.", ko: "네. 서울초이스치과의원도 Wix에서 옮겼습니다. 내용을 그대로 옮기고, 도메인은 병원 명의로 유지하며, 새 사이트를 네이버 서치어드바이저와 구글 서치 콘솔에 등록합니다." } },
      { q: { en: "Can we show patient reviews or before/after photos?", ko: "환자 후기나 전후 사진을 올려도 되나요?" }, a: { en: "For clinics in Korea we leave them out, along with discounts and superlatives, because Medical Service Act Art. 56 restricts them. For practices in the US we follow US rules and patient consent. Our review is not legal advice.", ko: "한국 병원은 의료법 56조가 제한하는 내용이라 후기 · 전후 사진 · 할인 · 과장 표현을 넣지 않습니다. 미국 병원은 미국 규정과 환자 동의 기준으로 진행합니다. 저희 검토는 법률 자문이 아닙니다." } },
      { q: { en: "Do you build for dental practices in the US?", ko: "미국 치과도 제작하나요?" }, a: { en: "Yes. Korean-American practices get English and Korean pages, a Google Business Profile that matches the site, and HIPAA-ready forms.", ko: "네. 미국 한인 치과는 영어 · 한국어 페이지, 사이트와 일치하는 구글 비즈니스 프로필, HIPAA 기준 양식으로 만듭니다." } },
      { q: { en: "Do you also handle Naver marketing?", ko: "네이버 마케팅도 같이 하나요?" }, a: { en: "Yes, for clinics in Korea: Naver Place, a brand blog on the clinic's own Naver account, and Powerlink and Place ads inside the clinic's own ad account. We do not rent blogs, buy reviews or promise rankings.", ko: "네. 한국 병원은 네이버 플레이스 관리, 병원 명의 네이버 브랜드 블로그, 병원 광고 계정 안에서 운영하는 파워링크 · 플레이스 광고까지 맡습니다. 블로그 임대, 리뷰 구매, 순위 보장은 하지 않습니다." } },
    ],
    cta: { en: "Want to see a draft for your dental clinic?", ko: "우리 치과 시안 초안부터 받아보시겠어요?" },
    seo: {
      title: {
        en: "Dental Website Design for Dentists in Korea & the US | Zoe Lumos",
        ko: "치과 홈페이지 제작 · 리뉴얼 — 진료별 페이지, 의료법 문구, 네이버 등록 | 조이루모스",
      },
      description: {
        en: "Dental websites with a page per treatment, medical-ad compliant copy, and Naver and Google registration. Recent: Seoul Choice Dental, 132 pages in 4 languages.",
        ko: "치과 홈페이지 제작 · 리뉴얼. 진료별 페이지, 의료법 기준 문구, 네이버 · 구글 등록, 다국어 지원. 서울초이스치과의원(4개 국어 132페이지) 사례. 계약 전 시안 초안을 먼저 보여드립니다.",
      },
    },
  },

  /* ─── Dermatology & med spa websites (specialty page) ─────────── */
  {
    slug: { en: "dermatology-med-spa-website-design", ko: "피부과-홈페이지-제작" },
    name: { en: "Dermatology & Med Spa Website Design", ko: "피부과 · 메디스파 홈페이지 제작" },
    eyebrow: { en: "For dermatology and aesthetic clinics · Korea and the US", ko: "피부과 · 에스테틱 클리닉을 위한 · 한국 · 미국" },
    headline: {
      en: ["Skin clinic websites,", "organised by concern."],
      ko: ["피부과 홈페이지,", "고민별로 정리합니다."],
    },
    intro: {
      en: "Most patients start from a concern, not a device name: acne scars, pigmentation, pores, lifting. We organise a skin clinic site by concern, explain each treatment in plain words, and keep the copy within the rules of the country you practise in. Our latest, TopSkin Clinic Med Spa in Duluth, Georgia, opened in November 2026 in English, Korean and Vietnamese.",
      ko: "환자는 장비 이름보다 고민으로 검색합니다. 여드름 흉터, 기미, 모공, 리프팅. 피부과 홈페이지를 고민별로 정리하고, 시술을 쉬운 말로 설명하고, 진료하시는 나라의 광고 규정에 맞춰 씁니다. 2026년 11월 오픈한 미국 조지아 둘루스의 TopSkin Clinic Med Spa는 영어 · 한국어 · 베트남어로 만들었습니다.",
    },
    image: "/blog/topskin-clinic/og.jpg",
    accent: "#E9DDD0",
    cityPages: false,
    schema: {
      audience: { en: "Dermatologists and med spa owners in Korea and the United States", ko: "한국 · 미국의 피부과 · 메디스파 원장" },
      areaServed: ["South Korea", "United States"],
    },
    stats: [
      { num: "36", suf: "", label: { en: "pages in the TopSkin Clinic Med Spa rebuild (Nov 2026)", ko: "TopSkin Clinic Med Spa 리뉴얼 페이지 수 (2026.11 오픈)" } },
      { num: "3", suf: "", label: { en: "languages on one site: English, Korean, Vietnamese", ko: "한 사이트에 담은 언어: 영어 · 한국어 · 베트남어" } },
      { num: "6", suf: "", label: { en: "treatment pages, each organised around a skin concern", ko: "피부 고민별로 나눈 시술 페이지 수" } },
    ],
    problems: [
      { icon: "search", title: { en: "Menus built on device names", ko: "장비 이름으로 짠 메뉴" }, body: { en: "A list of laser names means little to a first-time patient. Pages built around a concern match the words people type into search.", ko: "레이저 이름만 나열한 메뉴는 처음 오는 환자에게 의미가 없습니다. 고민별 페이지가 환자가 실제로 입력하는 검색어와 맞습니다." } },
      { icon: "shield", title: { en: "Rules differ by country", ko: "나라마다 다른 광고 규정" }, body: { en: "In Korea, patient reviews, misleading before/after photos and discount offers can breach the Medical Service Act. In the US, results photos need consent and claims must be accurate. One template cannot serve both.", ko: "한국에서는 후기, 오해를 부르는 전후 사진, 할인 문구가 의료법 위반이 될 수 있습니다. 미국에서는 결과 사진에 환자 동의가 필요하고 표현이 정확해야 합니다. 템플릿 하나로 두 나라를 맞출 수 없습니다." } },
      { icon: "translate", title: { en: "One language for a mixed patient base", ko: "환자는 여러 언어, 사이트는 한 언어" }, body: { en: "TopSkin sees English, Korean and Vietnamese speakers. A translate button does not get a page found in any of those languages.", ko: "TopSkin에는 영어 · 한국어 · 베트남어 환자가 옵니다. 번역 버튼으로는 어느 언어의 검색에도 페이지가 잡히지 않습니다." } },
      { icon: "mobile", title: { en: "Heavy pages on phones", ko: "휴대폰에서 무거운 페이지" }, body: { en: "Photo sliders and autoplay video slow a skin clinic site down exactly where most visits happen: on a phone.", ko: "사진 슬라이더와 자동 재생 영상은 방문이 가장 많은 휴대폰에서 사이트를 느리게 만듭니다." } },
    ],
    features: [
      { title: { en: "Pages by skin concern", ko: "고민별 페이지" }, body: { en: "Pigmentation, pores and acne scars, lifting, and so on. Each page names the concern first, then the treatments that address it.", ko: "색소, 모공 · 여드름 흉터, 리프팅 등. 페이지마다 고민을 먼저 말하고, 그 고민에 쓰는 시술을 이어서 설명합니다." } },
      { title: { en: "Plain-language treatment pages", ko: "쉬운 말로 쓴 시술 설명" }, body: { en: "Where the concern shows, which devices the clinic uses for it, how a series of sessions goes and the questions people ask at a consultation.", ko: "고민이 어디에 나타나는지, 병원이 어떤 장비를 쓰는지, 여러 회 시술이 어떻게 진행되는지, 상담 때 자주 묻는 질문까지 정리합니다." } },
      { title: { en: "Results shown honestly", ko: "결과는 있는 그대로" }, body: { en: "For US clinics we show real cases from the clinic's own records and label model photography as such. For clinics in Korea we leave results photos and reviews out.", ko: "미국 병원은 병원이 보유한 실제 사례만 싣고, 모델 사진은 모델 사진이라고 표시합니다. 한국 병원은 결과 사진과 후기를 넣지 않습니다." } },
      { title: { en: "Real pages in each language", ko: "언어마다 실제 페이지" }, body: { en: "English, Korean, Vietnamese, Japanese or Chinese, each with its own URL and search registration.", ko: "영어, 한국어, 베트남어, 일본어, 중국어. 언어마다 주소가 따로 있고 검색에도 따로 등록합니다." } },
      { title: { en: "Naver, Google and AI search", ko: "네이버 · 구글 · AI 검색" }, body: { en: "Naver Place and Search Advisor in Korea, Google Business Profile in the US, and structured clinic data that AI answers can read.", ko: "한국은 네이버 플레이스와 서치어드바이저, 미국은 구글 비즈니스 프로필. AI 검색이 읽는 병원 구조화 데이터까지 넣습니다." } },
      { title: { en: "Hours, map and booking", ko: "진료시간 · 지도 · 예약" }, body: { en: "A visit page with today's hours, a map, and call and booking buttons that stay in reach on a phone.", ko: "오늘 진료시간, 지도, 그리고 휴대폰에서 항상 손이 닿는 전화 · 예약 버튼이 있는 방문 안내 페이지." } },
    ],
    gallery: {
      eyebrow: { en: "Recent work", ko: "최근 작업" },
      title: { en: ["TopSkin Clinic Med Spa,", "in three languages."], ko: ["TopSkin Clinic Med Spa,", "3개 국어로 만들었습니다."] },
      body: { en: "Screens from the live site in Duluth, Georgia. Every line of content came from the clinic's previous site.", ko: "미국 조지아 둘루스의 실제 사이트 화면입니다. 내용은 모두 병원의 이전 사이트에 있던 그대로입니다." },
      cols: 2,
      videos: [],
      images: [
        { src: "/blog/topskin-clinic/home.jpg", width: 1600, height: 1000, alt: { en: "TopSkin Clinic Med Spa home page in English", ko: "TopSkin Clinic Med Spa 영어 첫 화면" }, caption: { en: "Home: the concern the clinic is known for, first", ko: "첫 화면 · 병원이 잘하는 고민을 가장 먼저" } },
        { src: "/blog/topskin-clinic/treatment.jpg", width: 1600, height: 1000, alt: { en: "Pores and acne scars treatment page", ko: "모공 · 여드름 흉터 시술 페이지" }, caption: { en: "Treatment page: pores and acne scars", ko: "시술 페이지 · 모공과 여드름 흉터" } },
        { src: "/blog/topskin-clinic/vietnamese.jpg", width: 1600, height: 1000, alt: { en: "Vietnamese version of the TopSkin site", ko: "TopSkin 베트남어 페이지" }, caption: { en: "Vietnamese: a real page with its own URL", ko: "베트남어 · 주소가 따로 있는 실제 페이지" } },
        { src: "/blog/topskin-clinic/visit.jpg", width: 1600, height: 1000, alt: { en: "Visit page with hours and a map", ko: "진료시간과 지도가 있는 방문 안내 페이지" }, caption: { en: "Visit: today's hours, map, call and booking", ko: "방문 안내 · 오늘 진료시간, 지도, 전화 · 예약" } },
      ],
    },
    process: {
      eyebrow: { en: "How it works", ko: "진행 순서" },
      title: { en: ["Draft first,", "contract second."], ko: ["시안 먼저,", "계약은 그다음."] },
      steps: [
        { title: { en: "Consult", ko: "상담" }, body: { en: "The concerns you treat most, the languages your patients speak, and the rules that apply where you practise.", ko: "가장 많이 보시는 고민, 환자들이 쓰는 언어, 진료하시는 나라의 광고 규정을 확인합니다." } },
        { title: { en: "Draft shared", ko: "시안 초안 공유" }, body: { en: "One or two key screens as a moving link, usually within a week. No contract yet.", ko: "대표 화면 1–2개를 움직이는 링크로 보통 1주 안에 보내드립니다. 아직 계약 전입니다." } },
        { title: { en: "Build", ko: "계약 · 제작" }, body: { en: "About 5–7 weeks once materials arrive, paid in stages.", ko: "자료를 받은 날부터 약 5–7주, 단계별로 결제합니다." } },
        { title: { en: "Launch and care", ko: "오픈 · 관리" }, body: { en: "Domain move, search registration and speed checks at launch; monthly care if you want it.", ko: "오픈 때 도메인 이전, 검색 등록, 속도 점검까지 하고, 원하시면 월 관리로 이어갑니다." } },
      ],
    },
    related: [
      { label: { en: "Clinic and hospital websites, every specialty", ko: "병원 홈페이지 제작 (모든 진료과)" }, href: { en: "/industries/clinic-websites", ko: "/industries/병원-홈페이지-제작" } },
      { label: { en: "Naver marketing for clinics", ko: "병원 네이버 마케팅" }, href: { en: "/naver-marketing", ko: "/naver-marketing" } },
      { label: { en: "Case study: TopSkin Clinic Med Spa, Duluth GA", ko: "사례: TopSkin Clinic Med Spa (조지아 둘루스)" }, href: { en: "/blog/med-spa-website-case-study-duluth-ga", ko: "/blog/med-spa-website-case-study-duluth-ga" } },
      { label: { en: "Med spa and aesthetic clinic website guide", ko: "메디스파 · 에스테틱 클리닉 홈페이지 가이드" }, href: { en: "/blog/korean-medspa-aesthetic-clinic-website", ko: "/blog/korean-medspa-aesthetic-clinic-website" } },
      { label: { en: "Medical ad pre-review: blog, Instagram and Naver ads", ko: "의료광고 사전심의: 블로그 · 인스타 · 네이버 광고" }, href: { en: "/blog/medical-ad-pre-review-blog-instagram-naver-ads-2026", ko: "/blog/medical-ad-pre-review-blog-instagram-naver-ads-2026" } },
      { label: { en: "Clinic website and marketing guide", ko: "병원 홈페이지 · 마케팅 가이드" }, href: { en: "/clinic-website-marketing-guide", ko: "/clinic-website-marketing-guide" } },
    ],
    faqs: [
      { q: { en: "How much does a dermatology or med spa website cost?", ko: "피부과 홈페이지 제작 비용은 얼마인가요?" }, a: { en: "It depends on the number of treatment pages and languages. We share a draft first and then give a fixed quote.", ko: "시술 페이지 수와 언어 수에 따라 달라집니다. 시안 초안을 먼저 보여드린 뒤 확정 견적을 드립니다." } },
      { q: { en: "Can we show before/after photos?", ko: "전후 사진을 올릴 수 있나요?" }, a: { en: "In the US, yes, with patient consent. TopSkin shows nine real cases from its own records; both photos of a pair get the same adjustment and nothing is AI-generated or altered. For clinics in Korea we leave before/after photos and reviews out because the Medical Service Act restricts them. Our review is not legal advice.", ko: "미국은 환자 동의를 받으면 가능합니다. TopSkin은 병원이 보유한 실제 사례 9건을 실었고, 전후 한 쌍에는 똑같은 보정만 적용하며 AI로 만들거나 고친 사진은 쓰지 않습니다. 한국 병원은 의료법이 제한하는 내용이라 전후 사진과 후기를 넣지 않습니다. 저희 검토는 법률 자문이 아닙니다." } },
      { q: { en: "Will we lose our Google ranking if we rebuild?", ko: "리뉴얼하면 기존 검색 순위가 떨어지지 않나요?" }, a: { en: "We keep the domain, carry the existing content over, redirect old addresses to their new pages and resubmit the sitemap at launch, which is what protects the pages that already rank.", ko: "도메인을 그대로 두고, 기존 내용을 옮기고, 옛 주소를 새 페이지로 연결(리디렉션)한 뒤 오픈 때 사이트맵을 다시 제출합니다. 이미 검색되던 페이지를 지키는 방법입니다." } },
      { q: { en: "Which languages can you build in?", ko: "어떤 언어로 만들 수 있나요?" }, a: { en: "English and Korean in-house, plus Vietnamese, Japanese and Chinese as we did for TopSkin and Seoul Choice Dental. Each language gets its own pages and URLs.", ko: "영어와 한국어는 직접 쓰고, TopSkin과 서울초이스치과의원에서 한 것처럼 베트남어 · 일본어 · 중국어도 만듭니다. 언어마다 페이지와 주소가 따로 있습니다." } },
      { q: { en: "Do you work with skin clinics in Korea?", ko: "한국 피부과도 가능한가요?" }, a: { en: "Yes. Consults and builds run in Korean, copy follows Medical Service Act Art. 56, and we can manage Naver Place, your brand blog and Naver search ads after launch.", ko: "네. 상담과 제작은 한국어로 하고, 문구는 의료법 56조 기준으로 쓰며, 오픈 뒤에는 네이버 플레이스 · 브랜드 블로그 · 네이버 검색광고까지 맡을 수 있습니다." } },
    ],
    cta: { en: "Want to see a draft for your skin clinic?", ko: "우리 피부과 시안 초안부터 받아보시겠어요?" },
    seo: {
      title: {
        en: "Dermatology & Med Spa Website Design, Korea and US | Zoe Lumos",
        ko: "피부과 · 메디스파 홈페이지 제작 — 고민별 페이지, 다국어, 의료법 문구 | 조이루모스",
      },
      description: {
        en: "Skin clinic and med spa websites organised by concern, in several languages, with copy that fits local ad rules. Recent: TopSkin Clinic Med Spa, Duluth GA.",
        ko: "피부과 · 메디스파 홈페이지 제작 · 리뉴얼. 고민별 시술 페이지, 다국어, 의료법 기준 문구, 네이버 · 구글 등록. 미국 조지아 TopSkin Clinic Med Spa(3개 국어 36페이지) 사례.",
      },
    },
  },

  /* ─── Korean Medical / Dental ─────────────────────────────────── */
  {
    slug: { en: 'korean-medical-dental', ko: '한인-병원-웹사이트' },
    name: { en: 'Korean Medical + Dental Practices', ko: '한인 의료 · 치과' },
    eyebrow: { en: 'For Korean-speaking doctors + dentists', ko: '한국어 진료 의원 · 치과를 위한' },
    headline: {
      en: ['Practices Korean-American', 'families trust.'],
      ko: ['한인 가족이', '신뢰하는 의원.'],
    },
    intro: {
      en: 'Korean-speaking primary care, dental, pediatric, and dermatology practices are the first call for Korean-American families in NJ, NY, and LA. We build HIPAA-conscious, bilingual websites that reassure, book appointments, and rank for "Korean dentist near me" and "한인 내과".',
      ko: 'NJ · NY · LA의 한인 가족이 가장 먼저 찾는 한국어 진료 내과 · 치과 · 소아과 · 피부과. HIPAA를 고려한 이중언어 웹사이트로 환자를 안심시키고, 예약을 받고, "Korean dentist near me" · "한인 내과" 검색에서 상위 노출됩니다.',
    },
    image: '/blog/korean-dental-practice-website-guide.png',
    accent: '#D4CAAF',
    stats: [
      { num: '81', suf: '%', label: { en: 'of Korean patients pick providers by language', ko: '한인 환자 81%가 언어로 의료진 선택' } },
      { num: '35', suf: '%', label: { en: 'lower no-show with online booking', ko: '온라인 예약 시 노쇼 감소율' } },
      { num: '100', suf: '%', label: { en: 'HIPAA-compliant infrastructure', ko: 'HIPAA 준수 인프라' } },
    ],
    problems: [
      { icon: 'lock', title: { en: 'HIPAA compliance is non-negotiable', ko: 'HIPAA 준수는 필수입니다' }, body: { en: 'Forms, scheduling, and patient communication all have to live on HIPAA-compliant infrastructure. Most website templates don\'t.', ko: '양식 · 스케줄 · 환자 커뮤니케이션 모두 HIPAA 준수 인프라 위에 있어야 합니다. 대부분 템플릿은 그렇지 않습니다.' } },
      { icon: 'translate', title: { en: 'Patients pick based on language first', ko: '환자는 언어를 먼저 봅니다' }, body: { en: 'First-gen Korean patients filter providers by "한국어 진료 가능" before anything else. The site has to announce it clearly.', ko: '1세대 한인 환자는 "한국어 진료 가능" 여부로 먼저 필터링합니다. 사이트가 명확히 알려야 합니다.' } },
      { icon: 'calendar', title: { en: 'Booking systems stuck in 2010', ko: '2010년에 멈춘 예약 시스템' }, body: { en: 'Patients expect to book online, see openings this week, and get a reminder. Phone-only scheduling loses younger patients.', ko: '환자들은 온라인 예약, 이번 주 빈 시간 확인, 리마인더 발송을 기대합니다. 전화 전용은 젊은 환자를 놓칩니다.' } },
      { icon: 'shield', title: { en: 'Insurance confusion scares patients off', ko: '보험 관련 혼란이 환자를 돌립니다' }, body: { en: 'Clear insurance lists (Horizon BCBS, Aetna, MetLife PPO, etc.) in both Korean and English removes the #1 pre-visit question.', ko: '명확한 보험 리스트 (Horizon BCBS · Aetna · MetLife PPO 등)를 한국어 · 영어로 제공하면 방문 전 1순위 질문이 사라집니다.' } },
    ],
    features: [
      { title: { en: 'HIPAA-compliant intake forms', ko: 'HIPAA 준수 접수 양식' }, body: { en: 'New patient paperwork, medical history, and insurance info all secured and routed to your practice management system.', ko: '신규 환자 서류, 병력, 보험 정보 모두 보안 처리 후 원내 관리 시스템으로 전송.' } },
      { title: { en: 'Online appointment booking', ko: '온라인 진료 예약' }, body: { en: 'Integrates with Dentrix, Eaglesoft, athenahealth, or simple Google Calendar. Patients see real open slots.', ko: 'Dentrix · Eaglesoft · athenahealth · 구글 캘린더와 연동. 환자가 실제 빈 시간을 확인.' } },
      { title: { en: 'Provider profiles with Korean credentials', ko: '한국 경력 포함 의료진 프로필' }, body: { en: 'Yonsei, Seoul National, KAIST — display your providers\' Korean education credentials alongside US licensing.', ko: '연세대 · 서울대 · KAIST 등 의료진의 한국 교육 경력과 미국 면허를 함께 표시.' } },
      { title: { en: 'Insurance accepted list (searchable)', ko: '수용 보험 리스트 (검색 가능)' }, body: { en: 'Patients type their plan, see "yes we accept" instantly. Major Korean-preferred plans prioritized.', ko: '환자가 보험명 입력 시 "수용 가능" 즉시 확인. 한인 선호 보험 우선 표시.' } },
      { title: { en: 'Services × conditions explainers', ko: '진료 서비스 · 질환 안내' }, body: { en: 'Bilingual pages for each service (dental implants, skin care, pediatric wellness) — each ranks in Korean search.', ko: '각 서비스별 이중언어 페이지 (임플란트 · 피부 관리 · 소아 건강) — 한국어 검색에서 각각 상위 노출.' } },
      { title: { en: 'Review aggregation + Google profile sync', ko: '리뷰 통합 · 구글 프로필 동기화' }, body: { en: 'Zocdoc, Google, Healthgrades reviews pulled into your homepage. Review request flow after every visit.', ko: 'Zocdoc · 구글 · Healthgrades 리뷰를 홈페이지 통합 표시. 방문 후 리뷰 요청 플로우 자동 실행.' } },
    ],
    faqs: [
      { q: { en: 'Is the website HIPAA compliant?', ko: '웹사이트가 HIPAA를 준수하나요?' }, a: { en: 'Yes. All forms and patient data flow through HIPAA-compliant infrastructure (typically Jotform HIPAA, SimplePractice, or custom encrypted submission with BAA). We sign a Business Associate Agreement.', ko: '네. 모든 양식과 환자 데이터는 HIPAA 준수 인프라(Jotform HIPAA · SimplePractice · 또는 BAA 체결한 맞춤 암호화 시스템)를 통해 처리. BAA(비즈니스 어소시에이트 계약) 체결.' } },
      { q: { en: 'How much does a medical or dental website cost?', ko: '의료 · 치과 웹사이트 비용은 얼마인가요?' }, a: { en: 'Clinics and medical or dental practices start at our Premium build, $4,500–$8,500, whatever the page count, with online booking, insurance list and provider profiles. HIPAA-compliant intake forms and practice-software integrations are quoted separately based on the provider you use.', ko: '병원·의원·치과는 페이지 수와 관계없이 프리미엄 제작 $4,500–$8,500부터 시작합니다. 온라인 예약 · 보험 리스트 · 의료진 프로필 포함. HIPAA 양식과 진료 소프트웨어 연동은 사용하는 업체에 따라 별도 견적.' } },
      { q: { en: 'Can you integrate with my practice management software?', ko: '기존 진료 관리 소프트웨어와 연동되나요?' }, a: { en: 'Yes — common integrations include Dentrix, Eaglesoft, Open Dental, athenahealth, DrChrono, and Kareo. Appointment requests flow into your existing schedule.', ko: '네 — Dentrix · Eaglesoft · Open Dental · athenahealth · DrChrono · Kareo 등 연동 가능. 예약 요청이 기존 스케줄로 바로 반영.' } },
      { q: { en: 'Can you help us rank for "Korean dentist near me"?', ko: '"Korean dentist near me" 검색에서 상위 노출 가능한가요?' }, a: { en: 'Yes. Local SEO for bilingual search ("Korean dentist Fort Lee" + "포트리 한인 치과") is a core deliverable. We optimize Google Business Profile, structured data, and localized service pages.', ko: '네. 이중언어 로컬 SEO ("Korean dentist Fort Lee" + "포트리 한인 치과")가 핵심 서비스. 구글 비즈니스 프로필, 구조화 데이터, 지역화된 서비스 페이지 최적화 포함.' } },
    ],
    cta: { en: 'Ready to be the practice every Korean family recommends?', ko: '모든 한인 가족이 추천하는 의원이 되실 준비되셨나요?' },
    seo: {
      title: {
        en: 'Korean Medical + Dental Website Design — HIPAA, Bilingual, Online Booking | Zoe Lumos',
        ko: '한인 병원·치과 홈페이지 제작 — 이중언어 · 온라인 예약 | 조이루모스',
      },
      description: {
        en: 'Websites for Korean-speaking doctors, dentists, pediatricians, and dermatologists. Bilingual, insurance-ready, online booking. Builds from $4,500.',
        ko: '한국어 진료 내과 · 치과 · 소아과 · 피부과를 위한 홈페이지. 이중언어, 보험 리스트, 온라인 예약. 제작 $4,500부터.',
      },
    },
  },

  /* ─── Korean E-commerce / Shopify ─────────────────────────────── */
  {
    slug: { en: 'korean-ecommerce', ko: '한인-쇼핑몰-제작' },
    name: { en: 'Korean E-commerce + Shopify', ko: '한인 쇼핑몰 · Shopify' },
    eyebrow: { en: 'For Korean product brands + K-beauty', ko: '한인 제품 브랜드 · K-뷰티를 위한' },
    headline: {
      en: ['Shopify stores for Korean', 'brands that ship.'],
      ko: ['실제로 배송하는', '한인 브랜드 Shopify.'],
    },
    intro: {
      en: 'Korean brands — skincare, snacks, fashion, home goods — are winning American shelves because the product is genuinely better. We build Shopify stores that match the product quality: editorial, fast, bilingual, and built to convert the K-beauty, K-food, and K-lifestyle audiences that already love what you make.',
      ko: '한인 브랜드 — 스킨케어 · 스낵 · 패션 · 생활용품 — 이 미국 매대에서 이기고 있습니다. 제품이 정말 좋기 때문입니다. 제품 품질에 어울리는 Shopify 스토어를 만듭니다: 에디토리얼, 빠름, 이중언어, K-뷰티 · K-푸드 · K-라이프스타일 고객을 전환시키는 구조.',
    },
    image: '/portfolio/mochinut.jpg',
    accent: '#F4E4D4',
    stats: [
      { num: '2.6', suf: '×', label: { en: 'conversion vs. generic Shopify themes', ko: '일반 Shopify 테마 대비 전환율' } },
      { num: '98', suf: '/100', label: { en: 'median Lighthouse score', ko: 'Lighthouse 점수 중앙값' } },
      { num: '42', suf: '%', label: { en: 'mobile checkout completion lift', ko: '모바일 체크아웃 완료율 상승' } },
    ],
    problems: [
      { icon: 'cart', title: { en: 'Abandoned carts at checkout', ko: '체크아웃에서 버려진 장바구니' }, body: { en: 'Slow load, too many fields, confusing shipping. Shopify has the fix — most themes don\'t use it.', ko: '느린 로딩, 과도한 입력 필드, 복잡한 배송. Shopify는 해결책을 갖고 있지만 대부분 테마가 쓰지 않습니다.' } },
      { icon: 'translate', title: { en: 'English-only stores missing the K-audience', ko: '영문 전용 스토어가 K-오디언스를 놓칩니다' }, body: { en: 'Your Korean-American customers share in Korean. Bilingual product descriptions turn shares into purchases.', ko: '한인 고객은 한국어로 공유합니다. 이중언어 상품 설명이 공유를 구매로 바꿉니다.' } },
      { icon: 'search', title: { en: 'Invisible in K-beauty + K-food search', ko: 'K-뷰티 · K-푸드 검색에서 안 보임' }, body: { en: '"Korean skincare for sensitive skin", "한국 스낵 온라인" — long-tail Korean product searches are where demand lives.', ko: '"Korean skincare for sensitive skin" · "한국 스낵 온라인" — 한국어 제품 롱테일 검색에 수요가 있습니다.' } },
      { icon: 'palette', title: { en: 'Template themes that embarrass the product', ko: '제품을 부끄럽게 만드는 템플릿' }, body: { en: 'If your packaging is beautiful and your site isn\'t, customers assume the product is wrong.', ko: '포장은 예쁜데 사이트가 아니라면, 고객은 제품이 잘못되었다고 생각합니다.' } },
    ],
    features: [
      { title: { en: 'Custom Shopify theme (not templates)', ko: '맞춤 Shopify 테마 (템플릿 아님)' }, body: { en: 'Built ground-up in Liquid + Tailwind to match your brand. Fast, editorial, mobile-first.', ko: 'Liquid + Tailwind로 처음부터 구축. 빠르고, 에디토리얼하고, 모바일 우선.' } },
      { title: { en: 'Bilingual product descriptions', ko: '이중언어 상품 설명' }, body: { en: 'Every product ships with professionally written English + Korean copy. SEO-optimized in both languages.', ko: '모든 상품에 전문적으로 작성된 한국어 · 영어 카피. 양 언어 모두 SEO 최적화.' } },
      { title: { en: 'Subscription + bundles', ko: '구독 · 번들' }, body: { en: 'Recharge or Shopify-native subscriptions. Bundle builders for skincare routines, K-snack boxes, etc.', ko: 'Recharge · Shopify 기본 구독. 스킨케어 루틴 · K-스낵 박스 등 번들 빌더.' } },
      { title: { en: 'KakaoPay + international shipping', ko: 'KakaoPay · 국제 배송' }, body: { en: 'Accept KakaoPay for Korean customers. DHL + USPS international shipping with accurate duties + calculations.', ko: '한인 고객을 위한 KakaoPay 결제. 정확한 관세 계산과 함께 DHL · USPS 국제 배송.' } },
      { title: { en: 'Instagram Shop + TikTok Shop sync', ko: 'Instagram Shop · TikTok Shop 동기화' }, body: { en: 'Products auto-sync to IG and TikTok for in-app checkout. Huge for K-beauty discovery.', ko: '상품이 IG · TikTok으로 자동 동기화되어 인앱 체크아웃. K-뷰티 디스커버리에 결정적.' } },
      { title: { en: 'Reviews with photo upload', ko: '사진 업로드 가능한 리뷰' }, body: { en: 'Judge.me or Loox with Korean + English review flows. Photo + video reviews boost conversion 40%+.', ko: 'Judge.me · Loox를 한국어 · 영어 리뷰 플로우로 설정. 사진 · 영상 리뷰가 전환율 40%+ 상승시킵니다.' } },
    ],
    faqs: [
      { q: { en: 'How much does a custom Shopify store cost?', ko: '맞춤 Shopify 스토어 비용은 얼마인가요?' }, a: { en: 'Our Store build is $2,900–$4,500 for a bilingual Shopify store. Subscriptions, custom theme work and extra integrations are quoted separately. Shopify and app fees (roughly $80–$300/month) are paid to Shopify directly.', ko: '이중언어 Shopify 스토어는 쇼핑몰 플랜 $2,900–$4,500. 구독, 맞춤 테마, 추가 연동은 별도 견적. Shopify·앱 비용(월 약 $80–$300)은 Shopify에 직접 지불.' } },
      { q: { en: 'Can you migrate from WordPress/WooCommerce?', ko: 'WordPress/WooCommerce에서 이전할 수 있나요?' }, a: { en: 'Yes. Products, customers, orders, reviews, and SEO URLs all migrate cleanly with 301 redirects so your Google rankings transfer.', ko: '네. 상품 · 고객 · 주문 · 리뷰 · SEO URL 모두 301 리다이렉트와 함께 깨끗이 이전 — 구글 랭킹 유지.' } },
      { q: { en: 'Do you handle Korean + US shipping calculations?', ko: '한국 · 미국 배송 계산도 가능한가요?' }, a: { en: 'Yes. US shipping via Shopify rates or ShipStation. Korea shipping via DHL Express or CJ Logistics with accurate duties. KakaoPay and domestic Korean cards supported.', ko: '네. 미국 배송은 Shopify 요율 · ShipStation. 한국 배송은 DHL Express · CJ대한통운, 정확한 관세 계산. KakaoPay · 한국 국내 카드 지원.' } },
      { q: { en: 'Can we sell on Coupang or 11번가 too?', ko: '쿠팡 · 11번가에서도 판매할 수 있나요?' }, a: { en: 'Yes — we handle the multi-channel sync so your US Shopify is the source of truth and Korean marketplaces stay in stock.', ko: '네 — 멀티채널 동기화로 미국 Shopify를 소스로, 한국 마켓플레이스 재고 자동 연동.' } },
    ],
    cta: { en: 'Ready to ship your Korean brand to the world?', ko: '한인 브랜드를 전 세계로 보내실 준비가 되셨나요?' },
    seo: {
      title: {
        en: 'Korean E-commerce + Shopify Design — K-Beauty, K-Food, Bilingual Stores | Zoe Lumos',
        ko: '한인 쇼핑몰 제작 · Shopify — K-뷰티 · K-푸드 · 이중언어 | 조이루모스',
      },
      description: {
        en: 'Shopify stores for Korean brands — K-beauty, K-food, fashion, home. Bilingual, Instagram/TikTok Shop sync. Store builds $2,900–$4,500.',
        ko: 'K-뷰티 · K-푸드 · 패션 · 홈 — 한인 브랜드를 위한 Shopify 스토어. 이중언어, Instagram/TikTok Shop 동기화. 쇼핑몰 제작 $2,900–$4,500.',
      },
    },
  },
]

export function industryBySlug(slug: string, locale: 'en' | 'ko'): Industry | undefined {
  return industries.find((i) => i.slug[locale] === slug)
}
