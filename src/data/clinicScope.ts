/**
 * What we run for Seoul Choice Dental today (Steve, 2026-12-27), shown on the home page and on /video-production.
 * Facts only: no budgets, rankings, patient numbers or results. Counts were checked on 2026-12-27 (51 finished
 * videos in the project, 23 public on the clinic's YouTube Shorts page), so the copy says "more than 50" and dates it.
 */
export const VIDEO_PATH = '/video-production'

type L = { en: string; ko: string }

// Loops cut from Shorts that are already public on the clinic's channel. The clinic's end card is left out.
export const SHORTS: { id: string; youtube: string; title: L }[] = [
  { id: 'grinding', youtube: 'https://www.youtube.com/shorts/cj3v3DPfIHA', title: { en: 'Teeth grinding, shown from the side of the jaw', ko: '이갈이, 턱 옆모습으로 보기' } },
  { id: 'root-canal', youtube: 'https://www.youtube.com/shorts/yOw3z-iJZdk', title: { en: 'A root canal in 30 seconds', ko: '신경치료 과정 30초 요약' } },
  { id: 'directions', youtube: 'https://www.youtube.com/shorts/sLzifU9P8Po', title: { en: 'How to walk to the clinic', ko: '역에서 병원까지 오시는 길' } },
]

// Reels for two other clients, cut from posts that are already public on their Instagram (checked 2027-01-01).
// No view counts or results here. The clinic clips keep the "Illustration. Individual results vary" line in the picture.
export const REELS: { client: string; place: L; body: L; clips: { id: string; url: string; title: L }[] }[] = [
  {
    client: 'TopSkin Clinic Med Spa',
    place: { en: 'Duluth, Georgia', ko: '조지아 덜루스' },
    body: {
      en: 'Each reel explains one treatment question with a simple 3D model, so nobody has to look at a real procedure.',
      ko: '시술 질문 하나를 단순한 3D 모형으로 설명합니다. 실제 시술 장면을 보여주지 않아도 이해할 수 있습니다.',
    },
    clips: [
      { id: 'skin-mattress', url: 'https://www.instagram.com/reel/Dhf6NEAoCyh/', title: { en: 'Why skin sags, shown with a mattress', ko: '피부가 처지는 이유, 매트리스로 보기' } },
      { id: 'sculptra-filler', url: 'https://www.instagram.com/reel/Dhinsy3KzXy/', title: { en: 'Sculptra or filler?', ko: '스컬트라와 필러, 무엇이 다를까' } },
      { id: 'ultherapy-threads', url: 'https://www.instagram.com/reel/DhlscqvBgrs/', title: { en: 'Ultherapy or threads?', ko: '울쎄라와 실리프팅, 무엇이 다를까' } },
    ],
  },
  {
    client: 'Kona Coffee Donut',
    place: { en: 'Waikiki, Hawaii', ko: '하와이 와이키키' },
    body: {
      en: 'The menu becomes a short game. Will the tower fall? How many go down? The answer comes at the end.',
      ko: '메뉴를 짧은 게임으로 만들었습니다. 탑이 무너질까, 몇 개가 쓰러질까. 답은 마지막에 나옵니다.',
    },
    clips: [
      { id: 'mochi-tower', url: 'https://www.instagram.com/reel/DgkxPNRhY_E/', title: { en: 'How tall can a mochi donut tower get?', ko: '모찌도넛, 몇 개까지 쌓일까' } },
      { id: 'mochi-bowling', url: 'https://www.instagram.com/reel/DhWOn1oqBQV/', title: { en: 'One mochi donut, ten corn dogs', ko: '모찌도넛으로 콘도그 볼링' } },
      { id: 'bingsu-drop', url: 'https://www.instagram.com/reel/DgS06slPPn5/', title: { en: 'Drop the mochi, get your shaved ice', ko: '모찌가 떨어진 자리가 내 빙수' } },
    ],
  },
]

export const CLINIC_SCOPE: { name: L; body: L }[] = [
  {
    name: { en: 'Website', ko: '홈페이지' },
    body: { en: 'Design, build and upkeep in Korean, English, Japanese and Chinese.', ko: '한국어 · 영어 · 일본어 · 중국어 4개 국어로 제작하고 계속 관리합니다.' },
  },
  {
    name: { en: '3D shorts and reels', ko: '3D 쇼츠 · 릴스' },
    body: { en: 'More than 50 made so far for YouTube Shorts, Instagram and Facebook: script, 3D scenes, voice and captions.', ko: '유튜브 쇼츠, 인스타그램, 페이스북용으로 50편 넘게 만들었습니다. 대본, 3D 장면, 목소리, 자막까지.' },
  },
  {
    name: { en: 'Card news', ko: '카드뉴스' },
    body: { en: 'Swipeable Instagram posts drawn to match each article.', ko: '블로그 글에 맞춰 그린, 넘겨 보는 인스타그램 게시물입니다.' },
  },
  {
    name: { en: 'Naver blog and site articles', ko: '네이버 블로그 · 칼럼' },
    body: { en: 'Articles that answer what patients ask, on the clinic’s own blog and website.', ko: '환자들이 묻는 질문에 답하는 글을 병원 블로그와 홈페이지에 올립니다.' },
  },
  {
    name: { en: 'Naver Place and Naver ads', ko: '네이버 플레이스 · 네이버 광고' },
    body: { en: 'The map listing, Place ads and Powerlink search ads.', ko: '지도에 나오는 병원 정보, 플레이스 광고, 파워링크 검색광고를 맡습니다.' },
  },
  {
    name: { en: 'Google Ads', ko: '구글 광고' },
    body: { en: 'Search ads aimed at the neighborhood around the clinic.', ko: '병원 주변 지역에 맞춘 검색광고를 만들고 운영합니다.' },
  },
  {
    name: { en: 'Daily rank tracking', ko: '매일 순위 기록' },
    body: { en: 'Naver Place positions are recorded automatically every day.', ko: '네이버 플레이스 순위를 날마다 자동으로 기록합니다.' },
  },
  {
    name: { en: 'A dashboard for the director', ko: '원장님 전용 관리자 화면' },
    body: { en: 'Content calendar, video approvals and ad numbers in one place.', ko: '게시 일정, 영상 확인, 광고 숫자를 한곳에서 봅니다.' },
  },
]
