/**
 * Words to look at before a Korean medical ad goes out. Each group points to an item of 의료법 제56조 제2항 and the
 * matching line of 의료법 시행령 제23조 제1항, both read on law.go.kr on 2027-01-02 (version in force 2026-12-24).
 * A match means "read this sentence again", never "this is illegal": the law judges whole ads, not single words.
 */
export const LAW_VERSION = '2026-12-24'
export const LAW_URL = 'https://www.law.go.kr/법령/의료법/제56조'

export type RuleId = 'story' | 'sure' | 'best' | 'safe' | 'title' | 'price' | 'compare' | 'award' | 'newtech'
export type Rule = { id: RuleId; item: number[]; re: RegExp; law: string; ko: { label: string; why: string; try: string }; en: { label: string; why: string; try: string } }

export const RULES: Rule[] = [
  {
    id: 'story', item: [2], re: /(?:치료|시술|수술|진료|내원|리얼|솔직|생생|환자)?\s?(?:후기|체험담|경험담|수기)|리뷰\s?이벤트|전후\s?사진|비포\s?(?:&|앤|and)?\s?애프터|before\s?(?:&|and|\/)\s?after/gi,
    law: '환자에 관한 치료경험담 등 소비자로 하여금 치료 효과를 오인하게 할 우려가 있는 내용의 광고',
    ko: { label: '치료 경험담', why: '환자의 치료 경험담은 광고에 쓸 수 없습니다. 효과를 실제보다 좋게 보이게 하는 자료인지도 확인하세요.', try: '환자 이야기 대신 진료 과정, 걸리는 시간, 주의할 점을 설명합니다.' },
    en: { label: 'Patient stories', why: 'A patient\'s treatment story cannot be used in an ad. Also check anything that could make results look better than they are.', try: 'Explain the steps, how long it takes and what to watch for, in place of a patient\'s story.' },
  },
  {
    id: 'sure', item: [2, 3], re: /100\s?%|완벽|완치|확실(?:한|히|하게|합니다)|보장|무조건|반드시|영구(?:적|히)|평생\s?(?:보장|유지)|재발\s?(?:이\s?)?(?:없|안)|단\s?한\s?번(?:에|으로)|한\s?번에\s?(?:끝|해결)|즉시\s?효과|누구나\s?(?:가능|효과)/g,
    law: '거짓된 내용을 표시하는 광고',
    ko: { label: '효과를 약속하는 말', why: '치료가 반드시 효과가 있다고 표현하는 광고는 금지됩니다. 결과는 사람마다 다릅니다.', try: '"개인에 따라 결과가 다를 수 있습니다"처럼 사실대로 쓰고, 약속하는 말은 뺍니다.' },
    en: { label: 'Promised results', why: 'An ad may not say a treatment is sure to work. Results differ from person to person.', try: 'State facts and say that results vary. Take out the promise.' },
  },
  {
    id: 'best', item: [8], re: /최고|최상|최초|유일|제일|최대|최다|최첨단|1\s?위|일등|넘버\s?원|No\.?\s?1|독보적|압도적|세계적|가장\s?(?:좋|빠르|빠른|안전|저렴|많|뛰어)|명의|권위자|대가(?=[\s.,]|$)/gi,
    law: '객관적인 사실을 과장하는 내용의 광고',
    ko: { label: '최상급 · 과장', why: '객관적으로 증명할 수 없는 "최고", "유일" 같은 말은 사실을 과장하는 광고가 될 수 있습니다.', try: '숫자와 사실로 바꿉니다. 예: 진료 연수, 장비 이름, 진료 시간.' },
    en: { label: 'Superlatives', why: 'Words like "best" or "only" that cannot be proven may count as exaggerating the facts.', try: 'Use facts: years in practice, equipment names, opening hours.' },
  },
  {
    id: 'safe', item: [7], re: /부작용\s?(?:이|은|도|걱정)?\s?(?:없|제로|zero|0\s?%)|통증\s?(?:이|은|도|걱정)?\s?(?:없|제로)|무통|안\s?아(?:픈|파)|아프지\s?않|흉터\s?(?:가|도|걱정)?\s?(?:없|안\s?남)|붓기\s?(?:가|도)?\s?없|(?:절대|완전히?|가장)\s?안전|안전\s?보장|회복\s?기간\s?(?:이|도)?\s?없/gi,
    law: '의료인등의 기능, 진료 방법과 관련하여 심각한 부작용 등 중요한 정보를 누락하는 광고',
    ko: { label: '부작용 · 통증이 없다는 말', why: '부작용 같은 중요한 정보를 빠뜨리거나 잘 안 보이게 쓰는 광고는 금지됩니다.', try: '생길 수 있는 부작용과 주의할 점을 본문과 같은 크기로 함께 적습니다.' },
    en: { label: 'No side effects, no pain', why: 'An ad may not leave out important information such as side effects, or hide it in small print.', try: 'List possible side effects and cautions in the same size as the main text.' },
  },
  {
    id: 'title', item: [9], re: /전문(?!대|학)|특화\s?(?:병원|의원|치과|센터)|달인|장인(?=[\s.,]|$)/g,
    law: '법적 근거가 없는 자격이나 명칭을 표방하는 내용의 광고',
    ko: { label: '자격 · 명칭', why: '"전문"처럼 자격이나 지정을 뜻하는 말은 실제로 그 자격이나 지정을 받은 경우에만 쓸 수 있는지 확인하세요.', try: '전문의 자격이 있는 과목만 "전문의"로 쓰고, 나머지는 "진료합니다"로 씁니다.' },
    en: { label: 'Titles and qualifications', why: 'Words such as 전문 (specialist) imply a licence or an official designation. Check that the clinic really holds it.', try: 'Use "specialist" only for a licensed specialty. For the rest, say what you treat.' },
  },
  {
    id: 'price', item: [13], re: /할인|이벤트|특가|반값|무료|공짜|1\s?\+\s?1|쿠폰|최저가|파격|프로모션|세일|체험가|얼리버드|선착순|\d+\s?%\s?(?:off|↓)|\d[\d,]*\s?(?:만\s?)?원\s?(?:부터|대)/gi,
    law: '소비자를 속이거나 소비자로 하여금 잘못 알게 할 우려가 있는 방법으로 제45조에 따른 비급여 진료비용을 할인하거나 면제하는 내용의 광고',
    ko: { label: '할인 · 이벤트 · 가격', why: '비급여 진료비를 할인하거나 면제한다고 알릴 때, 금액, 대상, 기간, 범위, 할인 전 가격이 사실과 다르거나 분명하지 않으면 금지됩니다.', try: '할인 전 가격, 할인 금액, 대상, 기간을 모두 분명하게 적거나, 가격 문구를 뺍니다.' },
    en: { label: 'Discounts, events, prices', why: 'A discount on non-covered fees may not be advertised if the amount, who it is for, the period, the scope or the price before the discount is false or unclear.', try: 'State the original price, the discount, who it is for and the dates, or remove the price line.' },
  },
  {
    id: 'compare', item: [4, 5], re: /타\s?(?:병원|의원|치과|원)(?=[\s과와보에의])|다른\s?(?:병원|의원|치과)(?:보다|과\s?달리|와\s?달리|에서\s?(?:실패|못|안))|보다\s?(?:우수|뛰어|저렴|빠르|안전|정확)|비교\s?(?:불가|할\s?수\s?없)|차원이\s?다른/g,
    law: '다른 의료인등의 기능 또는 진료 방법과 비교하는 내용의 광고',
    ko: { label: '다른 병원과 비교', why: '다른 병원보다 우수하다고 비교하거나, 다른 병원을 깎아내리는 광고는 금지됩니다.', try: '다른 곳 이야기는 빼고, 우리 병원이 하는 방법만 설명합니다.' },
    en: { label: 'Comparing with other clinics', why: 'An ad may not say you are better than other clinics, or speak badly of them.', try: 'Leave other clinics out and describe only how you work.' },
  },
  {
    id: 'award', item: [14], re: /수상|어워드|awards?|감사장|표창|브랜드\s?대상|인증|보증|추천|선정|공식\s?(?:지정|파트너|협력)|만족도\s?1\s?위/gi,
    law: '각종 상장ㆍ감사장 등을 이용하는 광고 또는 인증ㆍ보증ㆍ추천을 받았다는 내용을 사용하거나 이와 유사한 내용을 표현하는 광고',
    ko: { label: '상 · 인증 · 추천', why: '상장, 감사장, 인증, 보증, 추천을 내세우는 광고는 금지됩니다. 의료기관 인증이나 정부, 공공기관에서 받은 인증처럼 법에 정해진 예외만 쓸 수 있습니다.', try: '법에 정해진 인증이 아니면 뺍니다.' },
    en: { label: 'Awards, certifications, endorsements', why: 'Ads built on awards, certifications, guarantees or recommendations are not allowed, except for the few the law names, such as hospital accreditation or certification by a government body.', try: 'Remove it unless it is one of the exceptions in the law.' },
  },
  {
    id: 'newtech', item: [1], re: /신의료기술|신기술|신개념|세계\s?최초\s?(?:도입|기술)|국내\s?최초\s?도입/g,
    law: '제53조에 따른 평가를 받지 아니한 신의료기술에 관한 광고',
    ko: { label: '새로운 의료기술', why: '신의료기술평가를 받지 않은 기술은 광고할 수 없습니다.', try: '평가를 받은 기술인지 확인하고, 아니면 뺍니다.' },
    en: { label: 'New medical technology', why: 'A new medical technology that has not passed the official assessment may not be advertised.', try: 'Check that it has been assessed. If not, remove it.' },
  },
]

export type Hit = { start: number; end: number; rule: RuleId; text: string }

/** Every match, longest first where two overlap. */
export function findHits(text: string): Hit[] {
  const all: Hit[] = []
  for (const r of RULES) {
    r.re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = r.re.exec(text))) {
      const t = m[0].trim()
      if (!t) { r.re.lastIndex++; continue }
      const start = m.index + m[0].indexOf(t)
      all.push({ start, end: start + t.length, rule: r.id, text: t })
    }
  }
  all.sort((a, b) => a.start - b.start || b.end - a.end)
  const out: Hit[] = []
  for (const h of all) if (!out.length || h.start >= out[out.length - 1].end) out.push(h)
  return out
}
