import { clinicStudy, pct } from '@/data/clinicStudy'
import type { CheckId } from '@/lib/siteCheck/types'

/** Words and comparison figures for the website check (/audit and the home page band). Every figure comes from our study. */
const n = (id: string) => clinicStudy.results.find((r) => r.id === id)!.count
export const SAMPLE = clinicStudy.sample
/** How many of the 556 sites pass each check. Our study did not publish a figure for the page title. */
export const PASS: Partial<Record<CheckId, { count: number; pct: number }>> = {
  https: { count: n('https'), pct: pct('https') },
  viewport: { count: n('mobileViewport'), pct: pct('mobileViewport') },
  desc: { count: n('metaDescription'), pct: pct('metaDescription') },
  h1: { count: n('h1'), pct: pct('h1') },
  jsonld: { count: n('anyJsonLd'), pct: pct('anyJsonLd') },
  tel: { count: n('tapToCall'), pct: pct('tapToCall') },
  clinic: { count: n('clinicSchema'), pct: pct('clinicSchema') },
  text: { count: SAMPLE - n('thinText'), pct: +(100 - pct('thinText')).toFixed(1) },
  aibot: { count: SAMPLE - n('blocksOaiSearchBot'), pct: +(100 - pct('blocksOaiSearchBot')).toFixed(1) },
  naver: { count: n('naverVerified'), pct: pct('naverVerified') },
  kakao: { count: n('kakaoChannel'), pct: pct('kakaoChannel') },
  hreflang: { count: n('hreflang'), pct: pct('hreflang') },
}
export const ALL_SIX = { count: n('allSix'), pct: pct('allSix') }

export const FOUND: CheckId[] = ['tel', 'clinic', 'text', 'aibot']
export const EXTRA: CheckId[] = ['naver', 'kakao', 'hreflang']
/** What to fix first when several things are missing. */
export const PRIORITY: CheckId[] = ['https', 'viewport', 'aibot', 'text', 'title', 'tel', 'desc', 'clinic', 'jsonld', 'h1']

type Row = { label: string; no: string; todo: string; fix: string }
type Copy = {
  crumb: [string, string]
  h1: [string, string]
  lead: string
  input: string
  placeholder: string
  run: string
  running: string
  own: string
  dots: { chips: [string, string, number][]; caption: (c: number) => string; note: string }
  rows: Record<CheckId, Row>
  httpsCert: string
  httpsNoRedirect: string
  basicsTitle: string
  verdict: (basics: number) => string
  of: (pct: number) => string
  ok: string
  missing: string
  foundTitle: string
  extraTitle: string
  extraNote: string
  aiTitle: string
  aiNote: string
  aiEmpty: string
  facts: { name: string; phone: string; address: string; hours: string; none: string; schema: string }
  wordsTitle: string
  wordsNote: string
  fixTitle: string
  fixNone: string
  ref: string
  share: string
  shared: string
  consult: string
  speed: string
  again: string
  draft: (host: string, missing: string[]) => string
  errors: Record<string, string>
  howTitle: string
  how: string
  studyLink: string
  faqTitle: string
  faq: [string, string][]
  band: { kicker: string; h2: [string, string]; body: string }
}

export const SITE_CHECK: Record<'en' | 'ko', Copy> = {
  ko: {
    crumb: ['홈', '무료 홈페이지 점검'],
    h1: ['우리 병원 홈페이지,', '어디쯤일까요?'],
    lead: `저희가 직접 조사한 치과 홈페이지 ${SAMPLE}곳과 같은 기준으로 비교해 드립니다. 주소만 넣으면 됩니다. 이메일은 묻지 않습니다.`,
    input: '홈페이지 주소', placeholder: '병원주소.com', run: '점검하기', running: '읽는 중', own: '조이루모스 사이트로 먼저 해보기',
    dots: {
      chips: [['all', '6가지 모두', ALL_SIX.count], ['https', '자물쇠', PASS.https!.count], ['viewport', '휴대폰 화면', PASS.viewport!.count], ['tel', '눌러서 전화', PASS.tel!.count], ['clinic', 'AI용 병원 정보', PASS.clinic!.count]],
      caption: (c) => `${SAMPLE}곳 중 ${c}곳`,
      note: '불이 켜진 점이 통과한 치과의 수입니다. 한국 치과 기준, 2026년 12월 조사.',
    },
    rows: {
      https: { label: '자물쇠(https)로 열림', no: '브라우저가 주소 옆에 "주의 요함"이라고 표시할 수 있습니다.', todo: '자물쇠(https) 달기', fix: 'SSL 인증서를 넣고, 모든 주소가 https로 자동으로 넘어가게 합니다.' },
      viewport: { label: '휴대폰 화면에 맞춤', no: '휴대폰에서 글자가 아주 작게 보일 수 있습니다.', todo: '휴대폰 화면에 맞추기', fix: '휴대폰 화면 설정을 넣고, 글자와 버튼 크기를 휴대폰에서 직접 확인합니다.' },
      title: { label: '검색 제목이 있음', no: '제목이 비었거나 "홈"뿐이라 검색 결과에서 어떤 곳인지 알기 어렵습니다.', todo: '검색 제목 쓰기', fix: '지역, 병원 이름, 진료 과목이 들어간 제목을 씁니다.' },
      desc: { label: '검색 설명문이 있음', no: '검색 결과에 보여줄 소개 글을 직접 정하지 않은 상태입니다.', todo: '검색 설명문 쓰기', fix: '어디에 있는 어떤 병원인지 두 문장으로 씁니다.' },
      h1: { label: '대표 제목(H1)이 있음', no: '첫 화면에서 무엇이 제목인지 검색 로봇이 구분하기 어렵습니다.', todo: '대표 제목(H1) 넣기', fix: '첫 화면의 가장 큰 글을 이미지가 아닌 글자로 쓰고 제목으로 지정합니다.' },
      jsonld: { label: '검색엔진용 정보표(JSON-LD)가 있음', no: '검색엔진이 읽는 정보표가 없습니다.', todo: '검색엔진용 정보표 넣기', fix: '병원 이름, 주소, 전화, 진료시간을 정보표로 넣습니다.' },
      tel: { label: '번호를 누르면 전화가 걸림', no: '휴대폰에서 번호를 외우거나 복사해야 합니다.', todo: '누르면 전화되게 하기', fix: '전화번호를 누르면 바로 걸리는 링크로 바꿉니다.' },
      clinic: { label: '정보표에 병원 · 업체라고 적혀 있음', no: '정보표에 병원이나 업체라는 표시가 없습니다.', todo: '정보표에 업종 적기', fix: '정보표의 종류를 치과, 의원 등 실제 업종으로 적습니다.' },
      text: { label: '검색 로봇이 읽을 글자가 있음', no: '첫 화면의 글자가 200자도 안 됩니다. 글이 이미지 안에 있거나 나중에 채워지는 경우입니다.', todo: '읽을 수 있는 글자 넣기', fix: '이미지 속 글을 실제 글자로 옮기고, 처음부터 페이지에 담아 보냅니다.' },
      aibot: { label: 'ChatGPT 검색 로봇을 막지 않음', no: 'robots.txt 파일이 ChatGPT 검색 로봇(OAI-SearchBot)을 막고 있습니다.', todo: 'ChatGPT 검색 로봇 허용하기', fix: 'robots.txt에서 검색용 로봇을 허용합니다. 일부러 막은 것이라면 그대로 두셔도 됩니다.' },
      naver: { label: '네이버 서치어드바이저 확인 태그', no: '', todo: '', fix: '' },
      kakao: { label: '카카오톡 채널 링크', no: '', todo: '', fix: '' },
      hreflang: { label: '다른 언어 페이지 표시', no: '', todo: '', fix: '' },
    },
    httpsCert: '보안 인증서에 문제가 있어 브라우저가 경고 화면을 띄울 수 있습니다.',
    httpsNoRedirect: 'https로도 열리지만, 주소를 http로 열면 자동으로 넘어가지 않습니다.',
    basicsTitle: '기본 6가지',
    verdict: (b) => (b === 6 ? `모두 갖췄습니다. 조사한 치과 ${SAMPLE}곳 중 6가지를 다 갖춘 곳은 ${ALL_SIX.count}곳(${ALL_SIX.pct}%)이었습니다.` : `${6 - b}가지가 빠져 있습니다. 조사한 치과 ${SAMPLE}곳 중 6가지를 다 갖춘 곳은 ${ALL_SIX.count}곳(${ALL_SIX.pct}%)이었습니다.`),
    of: (p) => `치과 ${p}%가 통과`, ok: '있음', missing: '없음',
    foundTitle: '손님과 AI가 찾아오는 길', extraTitle: '필요하면 추가', extraNote: '모든 병원에 필요한 것은 아니라서 점수에 넣지 않았습니다.',
    aiTitle: '로봇이 읽은 첫 화면', aiNote: '그림과 디자인을 빼고, 페이지가 처음 보내는 글자만 모았습니다.', aiEmpty: '읽을 수 있는 글자가 없습니다.',
    facts: { name: '이름', phone: '전화', address: '주소', hours: '진료시간', none: '첫 화면에서 못 찾음', schema: '정보표에 있음' },
    wordsTitle: '의료광고 심의 때 확인해 볼 단어', wordsNote: '단어가 있다고 위반이라는 뜻은 아닙니다. 앞뒤 문장을 한 번 읽어보세요. 법률 판단이 아닙니다.',
    fixTitle: '먼저 고치면 좋은 것', fixNone: '기본은 다 되어 있습니다. 이제 내용과 사진, 예약까지 가는 길을 볼 차례입니다.',
    ref: '비교 대상은 한국 치과 홈페이지입니다. 다른 업종이라면 참고로 봐 주세요.',
    share: '결과 링크 보내기', shared: '링크를 복사했습니다', consult: '이 결과로 상담하기', speed: '구글에서 속도 재보기', again: '다른 주소 점검하기',
    draft: (h, m) => `홈페이지 점검 결과로 문의합니다.\n주소: ${h}\n${m.length ? `고치고 싶은 것: ${m.join(', ')}` : '기본 항목은 모두 통과했습니다.'}\n`,
    errors: {
      'invalid-url': '주소를 다시 확인해 주세요. 예: ourclinic.com', unreachable: '이 주소로는 홈페이지가 열리지 않습니다. 철자를 확인해 주세요.', timeout: '홈페이지가 10초 안에 답하지 않았습니다. 잠시 후 다시 해보세요.',
      wall: '이 홈페이지는 자동 점검을 막아 두어서 읽을 수 없습니다. 주소를 보내주시면 직접 열어보고 알려드립니다.', 'rate-limited': '짧은 시간에 여러 번 점검하셨습니다. 10분 뒤에 다시 해주세요.', 'not-html': '홈페이지가 아니라 파일 주소인 것 같습니다. 첫 화면 주소를 넣어 주세요.', other: '점검하지 못했습니다. 잠시 후 다시 해주세요.',
    },
    howTitle: '어떻게 비교하나요',
    how: `2026년 12월, 건강보험심사평가원 공개 자료에 있는 치과 홈페이지를 열어 ${SAMPLE}곳을 같은 항목으로 확인했습니다. 지금 넣으신 주소도 같은 방법으로 첫 화면을 한 번 열어 봅니다.`,
    studyLink: '조사 결과 전체 보기',
    faqTitle: '자주 묻는 질문',
    faq: [
      ['병원이 아니어도 쓸 수 있나요?', '네. 점검 항목은 어느 홈페이지에나 해당합니다. 비교 숫자만 치과 기준입니다.'],
      ['통과하지 못하면 검색 순위가 떨어지나요?', '꼭 그렇지는 않습니다. 순위는 내용, 위치, 후기, 경쟁 상황 등 여러 가지로 정해집니다. 여기서 보는 것은 손님과 검색 로봇이 홈페이지를 읽는 데 필요한 기본입니다.'],
      ['6가지를 다 갖추면 좋은 홈페이지인가요?', '기본이 되어 있다는 뜻입니다. 사진, 설명, 예약하기 쉬운지는 사람이 직접 봐야 합니다.'],
      ['넣은 주소를 저장하나요?', '데이터베이스에 저장하지 않습니다. 같은 주소를 바로 다시 볼 때를 위해 결과를 잠깐만 들고 있습니다.'],
      ['고치는 것도 맡길 수 있나요?', '네. 지금 홈페이지를 고치거나 새로 만들어 드립니다. 비용은 가격표에 공개되어 있습니다.'],
    ],
    band: { kicker: '무료 홈페이지 점검', h2: [`치과 홈페이지 ${SAMPLE}곳.`, '우리는 어디쯤일까요?'], body: '주소를 넣으면 같은 기준으로 바로 비교해 드립니다.' },
  },
  en: {
    crumb: ['Home', 'Free website check'],
    h1: ['Your clinic website.', 'Where does it stand?'],
    lead: `We opened ${SAMPLE} dental websites in Korea and checked each one the same way. Type your address and see how yours compares. No email needed.`,
    input: 'Website address', placeholder: 'yourclinic.com', run: 'Check my site', running: 'Reading', own: 'Try it on our own site first',
    dots: {
      chips: [['all', 'All six basics', ALL_SIX.count], ['https', 'Padlock', PASS.https!.count], ['viewport', 'Fits a phone', PASS.viewport!.count], ['tel', 'Tap to call', PASS.tel!.count], ['clinic', 'Clinic info for AI', PASS.clinic!.count]],
      caption: (c) => `${c} of ${SAMPLE}`,
      note: 'Lit dots show how many passed. Dental websites in Korea, checked in December 2026.',
    },
    rows: {
      https: { label: 'Opens with a padlock (https)', no: 'Browsers may show "Not secure" next to your address.', todo: 'Add the padlock (https)', fix: 'Install an SSL certificate and send every address to https automatically.' },
      viewport: { label: 'Fits a phone screen', no: 'Text may look tiny on a phone.', todo: 'Make it fit a phone', fix: 'Add the mobile viewport setting, then check text and buttons on a real phone.' },
      title: { label: 'Has a search title', no: 'The title is empty or just "Home", so search results do not say who you are.', todo: 'Write a search title', fix: 'Write a title with your city, clinic name and main service.' },
      desc: { label: 'Has a search description', no: 'You have not chosen the text that search results can show.', todo: 'Write a search description', fix: 'Say in two sentences where you are and what you treat.' },
      h1: { label: 'Has a main heading (H1)', no: 'Crawlers cannot tell which line is the headline.', todo: 'Add a main heading (H1)', fix: 'Write the biggest line on the page as real text, not an image, and mark it as the heading.' },
      jsonld: { label: 'Has a fact sheet for search engines (JSON-LD)', no: 'There is no structured data for search engines to read.', todo: 'Add structured data', fix: 'Add your name, address, phone and hours as structured data.' },
      tel: { label: 'Tap the number to call', no: 'People on a phone have to copy or remember the number.', todo: 'Make the number tap to call', fix: 'Turn the phone number into a tap-to-call link.' },
      clinic: { label: 'The fact sheet says it is a clinic or business', no: 'The structured data does not say what kind of business this is.', todo: 'Say what kind of business it is', fix: 'Set the type to what you are, such as Dentist or MedicalClinic.' },
      text: { label: 'Has text that crawlers can read', no: 'The page sends under 200 characters of text. The words may sit inside images or load later.', todo: 'Give crawlers text to read', fix: 'Move words out of images and send them with the page from the start.' },
      aibot: { label: 'Lets ChatGPT search read it', no: 'The robots.txt file blocks the ChatGPT search crawler (OAI-SearchBot).', todo: 'Allow the ChatGPT search crawler', fix: 'Allow search crawlers in robots.txt. If you blocked it on purpose, leave it.' },
      naver: { label: 'Naver Search Advisor tag', no: '', todo: '', fix: '' },
      kakao: { label: 'KakaoTalk Channel link', no: '', todo: '', fix: '' },
      hreflang: { label: 'Marks other language versions', no: '', todo: '', fix: '' },
    },
    httpsCert: 'The security certificate has a problem, so browsers may show a warning page.',
    httpsNoRedirect: 'It opens on https, but the http address does not move people there.',
    basicsTitle: 'The six basics',
    verdict: (b) => (b === 6 ? `All there. Of the ${SAMPLE} dental sites we checked, ${ALL_SIX.count} (${ALL_SIX.pct}%) had all six.` : `${6 - b} missing. Of the ${SAMPLE} dental sites we checked, ${ALL_SIX.count} (${ALL_SIX.pct}%) had all six.`),
    of: (p) => `${p}% of dental sites pass`, ok: 'Yes', missing: 'No',
    foundTitle: 'How people and AI reach you', extraTitle: 'Only if you need them', extraNote: 'Not every clinic needs these, so they do not count.',
    aiTitle: 'Your first page, as a crawler reads it', aiNote: 'No pictures, no design. Only the text the page sends first.', aiEmpty: 'There is no text to read.',
    facts: { name: 'Name', phone: 'Phone', address: 'Address', hours: 'Hours', none: 'Not found on the first page', schema: 'In the fact sheet' },
    wordsTitle: 'Words to check before a Korean medical-ad review', wordsNote: 'A word here does not mean a violation. Read the sentence around it. This is not legal advice.',
    fixTitle: 'Fix these first', fixNone: 'The basics are in place. Next, look at the words, the photos and how easy it is to book.',
    ref: 'The comparison group is dental websites in Korea. For another kind of business, use it as a rough guide.',
    share: 'Share this result', shared: 'Link copied', consult: 'Talk to us about it', speed: 'Test the speed on Google', again: 'Check another address',
    draft: (h, m) => `I ran your website check.\nAddress: ${h}\n${m.length ? `To fix: ${m.join(', ')}` : 'All the basics passed.'}\n`,
    errors: {
      'invalid-url': 'Please check the address. Example: ourclinic.com', unreachable: 'No website opens at this address. Please check the spelling.', timeout: 'The website did not answer within 10 seconds. Please try again in a moment.',
      wall: 'This website blocks automatic checks, so we could not read it. Send us the address and we will open it ourselves.', 'rate-limited': 'That was a lot of checks in a short time. Please try again in 10 minutes.', 'not-html': 'That looks like a file, not a website. Please enter your home page address.', other: 'The check did not finish. Please try again in a moment.',
    },
    howTitle: 'How the comparison works',
    how: `In December 2026 we opened the dental websites listed in public data from Korea's health insurance review agency (HIRA) and checked ${SAMPLE} of them. Your home page is opened once and checked the same way.`,
    studyLink: 'See the full study',
    faqTitle: 'Questions',
    faq: [
      ['Does it work for other businesses?', 'Yes. The checks apply to any website. Only the comparison figures come from dental clinics.'],
      ['Will I rank lower if I miss one?', 'Not by itself. Ranking depends on content, location, reviews, competition and more. These are the basics that people and crawlers need to read your site.'],
      ['Is a site with all six a good site?', 'It means the groundwork is done. Photos, wording and how easy it is to book still need a person to look.'],
      ['Do you store the address I type?', 'We do not save it to a database. The result is held for a short time so that the same address opens quickly again.'],
      ['Can you fix what is missing?', 'Yes. We repair existing websites and build new ones. Our prices are published on the pricing page.'],
    ],
    band: { kicker: 'Free website check', h2: [`${SAMPLE} dental websites.`, 'Where is yours?'], body: 'Type your address and compare it on the same checks.' },
  },
}
