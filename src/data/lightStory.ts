import { AWS_PATHS } from '@/data/enterprise'

/** Copy for the home page's light story (components/home/LightStory). Cities are where the clients on this site are. */
export const lightStory = {
  en: {
    title: ['Three kinds of work.', 'One studio.'],
    chapters: [
      { word: 'Clinics', body: 'Websites for clinics, with treatment pages, booking requests and every language your patients speak.', link: 'Clinic websites', href: '/industries/clinic-websites' },
      { word: 'B2B', body: 'Product catalogs and quote requests, connected to your inventory and accounting. Our clients are in the US and Korea.', link: 'See integrations', href: AWS_PATHS.en },
      { word: 'AI', body: 'We advise on where to use it. If it makes sense, we build it and connect it. Advice on its own is fine too.', link: 'AI consulting', href: '/ai-consulting' },
    ],
    cities: ['Seoul', 'New York · New Jersey', 'Georgia', 'Honolulu'],
    hint: 'Drag to turn it, click to send a wave',
    hintTouch: 'Swipe sideways to turn it, tap to send a wave',
    lamp: 'Light',
  },
  ko: {
    title: ['저희가 하는 일은', '세 가지입니다.'],
    chapters: [
      { word: '병원', body: '진료 안내와 예약 문의, 환자가 쓰는 언어까지 갖춘 병원 홈페이지를 만듭니다.', link: '병원 홈페이지 보기', href: '/ko/industries/병원-홈페이지-제작' },
      { word: 'B2B', body: '제품 카탈로그와 견적 요청을 만들고 재고·회계 시스템에 연결합니다. 고객은 미국과 한국에 있습니다.', link: '시스템 연동 보기', href: AWS_PATHS.ko },
      { word: 'AI', body: '어디에 쓸지 먼저 자문하고, 맞으면 직접 만들어 연결합니다. 자문만 받으셔도 됩니다.', link: 'AI 컨설팅 보기', href: '/ko/ai-consulting' },
    ],
    cities: ['서울', '뉴욕 · 뉴저지', '조지아', '호놀룰루'],
    hint: '드래그하면 돌고, 누르면 흩어집니다',
    hintTouch: '옆으로 밀면 돌고, 누르면 흩어집니다',
    lamp: '전구 켜기',
  },
}
