import { PASS, SAMPLE } from '@/data/siteCheck'

/** The free tools: names, search text and page copy. The tools link to each other through `next`. */
export type ToolId = 'check' | 'ad' | 'schema' | 'crawler' | 'patient' | 'task' | 'estimate'
type Copy = {
  name: string
  short: string
  title?: string
  description?: string
  h1?: [string, string]
  lead?: string
  notes?: { title: string; body: string[] }
  faq?: [string, string][]
}
export type Tool = { id: ToolId; path: string; group: 'site' | 'ads' | 'work'; next: ToolId[]; ko: Copy; en: Copy }

export const TOOLS: Tool[] = [
  {
    id: 'check', path: '/audit', group: 'site', next: [],
    ko: { name: '홈페이지 점검', short: `주소를 넣으면 직접 조사한 치과 ${SAMPLE}곳과 같은 기준으로 비교해 드립니다.` },
    en: { name: 'Website check', short: `Type your address and compare it with ${SAMPLE} dental websites on the same checks.` },
  },
  {
    id: 'crawler', path: '/tools/ai-crawler-check', group: 'site', next: ['check', 'schema', 'ad'],
    ko: {
      name: 'AI 검색 로봇 확인',
      short: 'ChatGPT, Claude, Perplexity, 구글, 네이버 로봇이 우리 홈페이지에 들어올 수 있는지 확인합니다.',
      title: 'AI 검색 로봇 허용 확인: OAI-SearchBot · GPTBot · robots.txt | 조이루모스',
      description: '홈페이지 주소를 넣으면 robots.txt를 읽어 구글, 네이버, ChatGPT(OAI-SearchBot), Claude, Perplexity 로봇이 들어올 수 있는지 하나씩 보여줍니다. 검색용과 학습용을 나눠서 알려드립니다. 무료.',
      h1: ['ChatGPT가 우리 홈페이지를', '읽을 수 있을까요?'],
      lead: '주소를 넣으면 robots.txt 파일을 읽어, 검색 로봇과 AI 로봇 13가지가 들어올 수 있는지 하나씩 보여드립니다. 검색에 나오는 데 필요한 로봇과 AI 학습용 로봇을 나눠서 알려드립니다.',
      notes: { title: '알아 두면 좋은 것', body: [
        'robots.txt는 홈페이지 맨 위 폴더에 있는 작은 글 파일입니다. 로봇마다 들어와도 되는 곳을 적어 둡니다.',
        'OpenAI는 OAI-SearchBot을 막은 사이트는 ChatGPT 검색 답변에 나오지 않는다고 안내합니다. 학습용인 GPTBot을 막는 것은 이와 별개입니다.',
        '사용자가 직접 페이지를 열 때 쓰는 로봇은 robots.txt를 따르지 않을 수 있습니다. OpenAI와 Perplexity가 그렇게 안내합니다.',
        '이 확인은 robots.txt와 첫 화면만 봅니다. 서버나 보안 서비스가 로봇을 막는 경우는 알 수 없습니다.',
      ] },
      faq: [
        ['robots.txt가 없으면 어떻게 되나요?', '파일이 없으면 모든 로봇이 들어올 수 있는 것으로 봅니다. 문제는 아닙니다.'],
        ['AI 학습은 막고 검색에는 나오고 싶어요.', '가능합니다. GPTBot, ClaudeBot 같은 학습용 로봇만 막고 OAI-SearchBot, Claude-SearchBot, PerplexityBot은 허용하면 됩니다. 결과 아래에서 그대로 쓸 수 있는 문장을 만들어 드립니다.'],
        ['로봇을 허용하면 ChatGPT 답변에 꼭 나오나요?', '아니요. 들어올 수 있게 하는 것은 첫 단계입니다. 답변에 나오는지는 홈페이지 내용과 다른 곳에서의 언급 등에 달려 있습니다.'],
        ['llms.txt는 꼭 있어야 하나요?', '꼭 필요한 것은 아닙니다. AI에게 사이트를 소개하는 파일로, 아직 제안 단계의 형식입니다.'],
        ['바꾼 내용은 언제 반영되나요?', 'OpenAI와 Perplexity는 robots.txt를 바꾼 뒤 반영까지 24시간쯤 걸릴 수 있다고 안내합니다.'],
      ],
    },
    en: {
      name: 'AI crawler check',
      short: 'See whether ChatGPT, Claude, Perplexity, Google and Naver crawlers may enter your website.',
      title: 'AI Crawler Check: OAI-SearchBot, GPTBot and robots.txt | ZOE LUMOS',
      description: 'Type a website address. We read its robots.txt and show, one by one, whether Google, Naver, ChatGPT (OAI-SearchBot), Claude and Perplexity crawlers may enter. Search and training crawlers are shown apart. Free.',
      h1: ['Can ChatGPT read', 'your website?'],
      lead: 'Type an address and we read its robots.txt file, then show whether 13 search and AI crawlers may enter. Crawlers you need for search and crawlers used for AI training are listed apart.',
      notes: { title: 'Good to know', body: [
        'robots.txt is a small text file at the top folder of a website. It tells each crawler where it may go.',
        'OpenAI says a site that blocks OAI-SearchBot will not be shown in ChatGPT search answers. Blocking GPTBot, which is for training, is a separate choice.',
        'Crawlers that fetch a page because a user asked may not follow robots.txt. OpenAI and Perplexity both say so.',
        'This check reads robots.txt and the home page only. It cannot see a server or security service that turns crawlers away.',
      ] },
      faq: [
        ['What if there is no robots.txt?', 'Then every crawler may enter. That is not a problem.'],
        ['Can I block AI training and still appear in AI search?', 'Yes. Block the training crawlers such as GPTBot and ClaudeBot, and allow OAI-SearchBot, Claude-SearchBot and PerplexityBot. The lines to paste are made for you under the result.'],
        ['If I allow the crawlers, will ChatGPT mention me?', 'Not by itself. Access is the first step. Whether you are mentioned depends on your content and on what other sites say about you.'],
        ['Do I need llms.txt?', 'No. It is a file that introduces a site to AI tools, and the format is still a proposal.'],
        ['How soon do changes count?', 'OpenAI and Perplexity both say it can take about 24 hours after robots.txt changes.'],
      ],
    },
  },
  {
    id: 'schema', path: '/tools/clinic-schema-generator', group: 'site', next: ['check', 'crawler', 'ad'],
    ko: {
      name: '병원 정보표 만들기',
      short: '이름, 주소, 전화, 진료시간을 넣으면 검색엔진이 읽는 정보표(JSON-LD)를 만들어 줍니다.',
      title: '병원 구조화 데이터(JSON-LD) 생성기: 치과 · 의원 · 병원 | 조이루모스',
      description: '병원 이름, 주소, 전화번호, 진료시간을 넣으면 구글과 AI 검색이 읽는 구조화 데이터(JSON-LD)를 바로 만들어 줍니다. 치과, 의원, 병원 유형을 고를 수 있고, 복사해서 홈페이지에 붙이면 됩니다. 무료.',
      h1: ['검색엔진이 읽는', '병원 정보표 만들기'],
      lead: `이름, 주소, 전화, 진료시간을 넣으면 검색엔진과 AI가 읽는 정보표(JSON-LD)가 만들어집니다. 저희가 조사한 치과 ${SAMPLE}곳 중 정보표에 병원이라고 적어 둔 곳은 ${PASS.clinic!.pct}%였습니다.`,
      notes: { title: '넣는 방법', body: [
        '만들어진 코드를 복사해서 홈페이지 첫 화면의 <head> 안에 붙여 넣습니다. 홈페이지 관리 업체에 그대로 전달해도 됩니다.',
        '넣은 뒤에는 구글의 리치 결과 테스트에 주소를 넣어 오류가 없는지 확인하세요.',
        '화면에 보이는 이름, 주소, 전화, 진료시간과 정보표 내용이 같아야 합니다.',
      ] },
      faq: [
        ['정보표(JSON-LD)가 뭔가요?', '사람 눈에는 안 보이지만 검색엔진이 읽는 병원 소개입니다. 이름, 주소, 전화, 진료시간을 정해진 형식으로 적어 둡니다.'],
        ['넣으면 검색 순위가 오르나요?', '순위를 약속할 수는 없습니다. 검색엔진이 병원의 기본 정보를 정확히 읽는 데 도움이 됩니다.'],
        ['어떤 종류를 골라야 하나요?', '치과는 Dentist, 의원과 클리닉은 MedicalClinic, 병원은 Hospital을 고릅니다. 병원이 아닌 가게나 회사는 LocalBusiness를 고르세요.'],
        ['지점이 여러 곳이면요?', '지점마다 따로 만들어 각 지점 페이지에 넣습니다.'],
        ['입력한 내용은 저장되나요?', '아니요. 브라우저 안에서만 만들고 서버로 보내지 않습니다.'],
      ],
    },
    en: {
      name: 'Clinic schema generator',
      short: 'Enter your name, address, phone and hours and get the structured data (JSON-LD) search engines read.',
      title: 'Clinic Schema Generator: JSON-LD for Dentists and Clinics | ZOE LUMOS',
      description: 'Enter a clinic name, address, phone number and opening hours and get structured data (JSON-LD) that Google and AI search can read. Dentist, MedicalClinic and Hospital types. Copy it into your website. Free.',
      h1: ['Structured data', 'for your clinic.'],
      lead: `Enter your name, address, phone and hours, and the fact sheet that search engines and AI read (JSON-LD) is written for you. Of the ${SAMPLE} dental websites we checked, ${PASS.clinic!.pct}% said in structured data that they are a clinic.`,
      notes: { title: 'How to add it', body: [
        'Copy the code and paste it inside the <head> of your home page. You can also hand it to whoever looks after your website.',
        'Afterwards, put your address into Google\'s Rich Results Test and check that it shows no errors.',
        'The name, address, phone and hours in the code must match what visitors see on the page.',
      ] },
      faq: [
        ['What is JSON-LD?', 'A description of your clinic that people do not see and search engines read. It lists your name, address, phone and hours in a fixed format.'],
        ['Will it raise my ranking?', 'Nobody can promise that. It helps search engines read your basic facts correctly.'],
        ['Which type should I choose?', 'Dentist for a dental office, MedicalClinic for a clinic, Hospital for a hospital. For a shop or company that is not medical, choose LocalBusiness.'],
        ['What if I have several locations?', 'Make one for each location and put it on that location\'s page.'],
        ['Do you store what I type?', 'No. It is built in your browser and nothing is sent to our server.'],
      ],
    },
  },
  {
    id: 'ad', path: '/tools/medical-ad-checker', group: 'ads', next: ['check', 'patient', 'schema'],
    ko: {
      name: '의료광고 문구 점검',
      short: '광고나 블로그 글을 붙여 넣으면 의료법 제56조에 비춰 다시 볼 표현을 찾아 줍니다.',
      title: '의료광고 문구 점검기: 의료법 56조 금지 표현 확인 | 조이루모스',
      description: '병원 광고, 블로그, 홈페이지 글을 붙여 넣으면 후기, 최고, 100%, 할인처럼 의료법 제56조에 비춰 다시 봐야 할 표현을 찾아 이유와 함께 보여줍니다. 글은 서버로 보내지 않습니다. 무료.',
      h1: ['이 문구,', '광고에 써도 될까요?'],
      lead: '병원 광고나 블로그 글을 붙여 넣어 보세요. 의료법 제56조에 비춰 다시 봐야 할 표현을 찾아 이유와 함께 보여드립니다. 글은 이 화면 안에서만 확인하고 서버로 보내지 않습니다.',
      notes: { title: '이 도구가 보는 것과 보지 않는 것', body: [
        '의료법 제56조 제2항과 시행령 제23조(2026년 12월 24일 시행 기준)의 금지 유형 가운데, 글자로 찾을 수 있는 9가지를 봅니다.',
        '표시된 표현이 곧 위반이라는 뜻은 아닙니다. 법은 단어가 아니라 광고 전체를 보고 판단합니다. 사진, 영상, 글의 흐름은 이 도구가 볼 수 없습니다.',
        '법률 자문이 아닙니다. 심의 대상 광고는 의사협회, 치과의사협회, 한의사협회의 의료광고심의위원회에서 심의를 받아야 합니다.',
      ] },
      faq: [
        ['단어 하나만 있어도 위반인가요?', '아닙니다. "후기"라는 말이 메뉴 이름에만 있는 경우와 환자의 치료 경험담을 실은 경우는 다릅니다. 표시된 곳의 앞뒤 문장을 읽고 판단하세요.'],
        ['블로그와 인스타그램 글도 의료광고인가요?', '의료법은 의료광고를 신문, 잡지, 영상, 인터넷, 인쇄물, 간판, 그 밖의 방법으로 의료행위와 의료기관 정보를 소비자에게 알리는 행위라고 정합니다. 병원이 진료를 알리려고 쓴 글이라면 매체와 관계없이 해당할 수 있습니다.'],
        ['미국 병원에도 해당하나요?', '이 도구는 한국 의료법 기준입니다. 미국은 주마다 규정이 달라 이 도구로는 확인할 수 없습니다.'],
        ['입력한 글은 저장되나요?', '아니요. 글은 브라우저 안에서만 확인하고 서버로 보내지 않습니다.'],
        ['문구를 고쳐 주기도 하나요?', '네. 저희가 병원 홈페이지와 글을 만들 때는 원장님이 확인한 사실만 쓰고, 경험담과 과장 표현은 넣지 않습니다.'],
      ],
    },
    en: {
      name: 'Korean medical ad checker',
      short: 'Paste Korean ad or blog copy and see the wording to read again under Article 56 of Korea\'s Medical Service Act.',
      title: 'Korean Medical Ad Wording Checker (Medical Service Act Art. 56) | ZOE LUMOS',
      description: 'Paste Korean clinic ad, blog or website copy. The checker marks wording to read again under Article 56 of Korea\'s Medical Service Act, such as patient stories, superlatives, promised results and discounts, and says why. Nothing is sent to a server. Free.',
      h1: ['Can a Korean clinic', 'say this in an ad?'],
      lead: 'Paste Korean ad or blog copy for a clinic. The checker marks wording to read again under Article 56 of Korea\'s Medical Service Act and says why. The text stays in your browser and is not sent to our server.',
      notes: { title: 'What this tool sees and does not see', body: [
        'It looks for 9 of the banned kinds of ad in Article 56(2) of the Act and Article 23 of its Enforcement Decree (version in force 24 December 2026): the ones that can be found in words. It checks Korean text.',
        'A marked word is not a violation by itself. The law judges the whole ad, not single words. Photos, video and the flow of the text are outside what this tool can see.',
        'This is not legal advice. Ads that need review go to the review committees of the Korean medical, dental and Korean-medicine associations.',
      ] },
      faq: [
        ['Is one word enough to break the law?', 'No. The word 후기 (review) in a menu name is different from a patient\'s treatment story. Read the sentence around each mark and decide.'],
        ['Do blog and Instagram posts count as medical ads?', 'The Act defines a medical ad as telling consumers about medical treatment or a medical institution through newspapers, magazines, video, the internet, print, signs or any other means. A post written to promote a clinic can count whatever the channel.'],
        ['Does it apply to US clinics?', 'No. It follows Korean law. US rules differ by state and this tool cannot check them.'],
        ['Do you store my text?', 'No. It is checked in your browser and nothing is sent to our server.'],
        ['Can you rewrite the copy?', 'Yes. When we write for clinics we use only facts the doctor has confirmed and leave out patient stories and exaggeration.'],
      ],
    },
  },
  {
    id: 'patient', path: '/tools/patient-cost-calculator', group: 'ads', next: ['ad', 'check', 'task'],
    ko: {
      name: '신환 1명당 광고비 계산기',
      short: '한 달 광고비와 문의 수, 신환 수를 넣으면 신환 한 분을 모시는 데 든 광고비를 계산합니다.',
      title: '신환 1명당 광고비 계산기: 병원 광고 효율 확인 | 조이루모스',
      description: '한 달 광고비, 문의 수, 새로 온 환자 수를 넣으면 문의 1건당 비용과 신환 1명당 광고비를 바로 계산합니다. 문의가 내원으로 이어지는 비율이 바뀌면 비용이 어떻게 달라지는지도 볼 수 있습니다. 무료.',
      h1: ['신환 한 분을 모시는 데', '광고비가 얼마 들었을까요?'],
      lead: '한 달 광고비와 문의 수, 새로 오신 환자 수를 넣어 보세요. 신환 1명당 광고비를 계산하고, 문의가 내원으로 이어지는 비율이 달라지면 어떻게 바뀌는지 보여드립니다.',
      notes: { title: '숫자는 어디서 보나요', body: [
        '광고비는 네이버 광고, 구글 광고, 인스타그램 광고 관리 화면의 한 달 합계를 넣습니다.',
        '문의 수는 전화, 카카오톡, 네이버 예약, 홈페이지 문의를 모두 더합니다.',
        '신환 수는 그 달에 처음 내원한 환자 중 광고를 보고 오신 분의 수입니다. 접수할 때 "어떻게 알고 오셨어요?"를 물어 적어 두면 셀 수 있습니다.',
        '업종 평균 같은 기준 숫자는 넣지 않았습니다. 지역과 진료 과목에 따라 차이가 커서, 지난달의 우리 병원과 비교하는 것이 가장 정확합니다.',
      ] },
      faq: [
        ['신환 1명당 광고비가 얼마면 괜찮은 건가요?', '정해진 답은 없습니다. 신환 한 분이 첫 진료와 이후 진료로 내는 금액보다 낮은지, 지난달보다 나아졌는지를 보세요.'],
        ['광고를 보고 온 환자인지 어떻게 아나요?', '접수할 때 묻는 것이 가장 간단합니다. 전화와 예약이 어느 광고에서 왔는지 자동으로 기록하는 방법도 있습니다.'],
        ['비용을 낮추려면 무엇부터 하나요?', '문의가 내원으로 이어지는 비율부터 보세요. 같은 광고비로 신환이 늘어납니다. 전화를 놓치지 않는지, 예약까지 가는 길이 쉬운지 확인합니다.'],
        ['입력한 숫자는 저장되나요?', '아니요. 브라우저 안에서만 계산합니다.'],
      ],
    },
    en: {
      name: 'Cost per new patient calculator',
      short: 'Enter monthly ad spend, inquiries and new patients to see what one new patient cost in ads.',
      title: 'Cost per New Patient Calculator for Clinic Ads | ZOE LUMOS',
      description: 'Enter a month of ad spend, inquiries and new patients. See the cost per inquiry and the ad cost per new patient, and how the cost moves when more inquiries turn into visits. Free.',
      h1: ['What did one new patient', 'cost you in ads?'],
      lead: 'Enter your monthly ad spend, inquiries and new patients. You get the ad cost per new patient, and you can see how it changes when more inquiries turn into visits.',
      notes: { title: 'Where to find the numbers', body: [
        'Ad spend: the monthly totals in your Google Ads, Naver Ads and Instagram ad accounts.',
        'Inquiries: calls, messages, online bookings and website forms, added together.',
        'New patients: people who came for the first time that month because of an ad. Asking "How did you hear about us?" at the front desk is enough to count them.',
        'There are no industry averages here. They differ too much by city and specialty, so your own last month is the fairest comparison.',
      ] },
      faq: [
        ['What is a good cost per new patient?', 'There is no fixed answer. Check that it is lower than what a new patient pays over the first and later visits, and that it is better than last month.'],
        ['How do I know a patient came from an ad?', 'Asking at the front desk is the simplest way. Calls and bookings can also be traced to an ad automatically.'],
        ['What should I fix first to lower it?', 'Look at how many inquiries turn into visits. The same ad spend then brings more patients. Check that calls are answered and that booking is easy.'],
        ['Do you store my numbers?', 'No. The calculation runs in your browser.'],
      ],
    },
  },
  {
    id: 'task', path: '/tools/task-cost-calculator', group: 'work', next: ['patient', 'estimate', 'check'],
    ko: {
      name: '반복 업무 비용 계산기',
      short: '매주 반복하는 일에 1년 동안 쓰는 시간과 비용을 계산합니다. AI에 맡길 일을 고를 때 씁니다.',
      title: '반복 업무 비용 계산기: AI에 맡길 일 찾기 | 조이루모스',
      description: '문의 답변, 예약 확인, 문서 작성처럼 매주 반복하는 일에 1년 동안 들어가는 시간과 인건비를 계산합니다. 어떤 일부터 AI에 맡길지 정할 때 쓰는 무료 계산기입니다.',
      h1: ['매주 반복하는 일에', '1년에 얼마를 쓰고 있을까요?'],
      lead: '한 번에 걸리는 시간과 횟수를 넣으면 1년 동안 쓰는 시간과 비용이 나옵니다. 어떤 일부터 AI에 맡길지 정할 때 씁니다.',
      notes: { title: '어떻게 계산하나요', body: [
        '한 번에 걸리는 시간 × 일주일 횟수 × 사람 수 × 52주로 1년 시간을 구하고, 시급을 곱해 비용을 구합니다.',
        '"줄어든다고 보는 비율"은 직접 정하는 가정입니다. 실제로 얼마나 줄어드는지는 일의 종류와 지금 쓰는 프로그램에 따라 달라서, 작은 범위로 먼저 시험해 봐야 알 수 있습니다.',
        '시간이 많이 드는 일이 AI에 맡기기 좋은 일과 항상 같지는 않습니다. 실수가 나면 안 되는 일은 사람이 확인하는 단계를 남겨 둡니다.',
      ] },
      faq: [
        ['어떤 일이 AI에 맡기기 좋은가요?', '자주 반복되고, 정해진 형식이 있고, 결과를 사람이 확인하기 쉬운 일입니다. 문의 분류, 예약 안내, 문서 초안, 보고서 정리가 그런 예입니다.'],
        ['AI를 쓰면 이 시간이 다 없어지나요?', '아니요. 확인하고 고치는 시간이 남습니다. 그래서 줄어드는 비율을 직접 정해 보도록 했습니다.'],
        ['자문만 받을 수도 있나요?', '네. 어떤 일에 AI를 쓸지 정하는 자문만 받으실 수 있고, 필요한 도구를 만드는 것까지 맡기실 수도 있습니다.'],
        ['입력한 숫자는 저장되나요?', '아니요. 브라우저 안에서만 계산합니다.'],
      ],
    },
    en: {
      name: 'Repeated task cost calculator',
      short: 'See the hours and money a weekly task takes in a year. Use it to choose what to hand to AI first.',
      title: 'Repeated Task Cost Calculator: What to Hand to AI First | ZOE LUMOS',
      description: 'See how many hours and how much pay go into tasks you repeat every week, such as answering inquiries, confirming bookings and writing documents. A free calculator for choosing what to hand to AI first.',
      h1: ['What do your weekly tasks', 'cost in a year?'],
      lead: 'Enter how long a task takes and how often it happens. You get the hours and cost for a year, which helps you choose what to hand to AI first.',
      notes: { title: 'How it is calculated', body: [
        'Minutes per task × times a week × people × 52 weeks gives the hours in a year. Hours × hourly pay gives the cost.',
        'The share you expect to save is your own assumption. The real figure depends on the task and the software you use, and only a small trial will show it.',
        'The task that takes longest is not always the best one for AI. Where a mistake would be costly, keep a person checking the result.',
      ] },
      faq: [
        ['Which tasks suit AI?', 'Tasks that repeat often, follow a set format and are easy for a person to check. Sorting inquiries, booking messages, first drafts and report summaries are examples.'],
        ['Will AI remove all of this time?', 'No. Checking and fixing still take time. That is why you set the share yourself.'],
        ['Can I hire you for advice only?', 'Yes. You can hire us only to decide where AI fits, or to build the tools as well.'],
        ['Do you store my numbers?', 'No. The calculation runs in your browser.'],
      ],
    },
  },
  {
    id: 'estimate', path: '/tools/website-cost-estimator', group: 'work', next: [],
    ko: { name: '제작 비용 계산기', short: '네 가지 질문에 답하면 홈페이지 제작 비용 범위를 바로 보여줍니다.' },
    en: { name: 'Website cost estimator', short: 'Answer four questions and see a price range for your website.' },
  },
]

export const TOOL = Object.fromEntries(TOOLS.map((t) => [t.id, t])) as Record<ToolId, Tool>
export const toolHref = (locale: 'en' | 'ko', id: ToolId) => `${locale === 'ko' ? '/ko' : ''}${TOOL[id].path}`
export const TOOL_SLUGS: Record<string, ToolId> = Object.fromEntries(TOOLS.filter((t) => t.ko.h1).map((t) => [t.path.replace('/tools/', ''), t.id]))

export const HUB = {
  ko: {
    title: '무료 도구 7가지: 홈페이지 점검, 의료광고 문구, AI 로봇 확인 | 조이루모스',
    description: '병원과 가게를 위한 무료 도구 모음입니다. 홈페이지 점검, AI 검색 로봇 확인, 병원 정보표 만들기, 의료광고 문구 점검, 신환 광고비 계산기 등 7가지를 가입 없이 바로 쓸 수 있습니다.',
    crumb: ['홈', '무료 도구'], h1: ['직접 해볼 수 있는', '무료 도구.'],
    lead: '가입도 이메일도 필요 없습니다. 주소나 숫자를 넣으면 바로 결과가 나옵니다.',
    groups: { site: '홈페이지', ads: '광고', work: '비용과 업무' }, next: '이어서 써볼 도구', all: '무료 도구 모두 보기',
    cta: ['결과를 보고 궁금한 점이 생기셨나요?', '문의하기'],
  },
  en: {
    title: '7 Free Tools: Website Check, AI Crawler Check, Ad Wording | ZOE LUMOS',
    description: 'Free tools for clinics and local businesses: website check, AI crawler check, clinic schema generator, Korean medical ad checker, cost per new patient calculator and more. No signup.',
    crumb: ['Home', 'Free tools'], h1: ['Free tools', 'you can try now.'],
    lead: 'No signup and no email. Type an address or a few numbers and the result appears.',
    groups: { site: 'Website', ads: 'Advertising', work: 'Cost and work' }, next: 'Try next', all: 'See all free tools',
    cta: ['Did the result raise a question?', 'Ask us'],
  },
}
