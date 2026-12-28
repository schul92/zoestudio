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
