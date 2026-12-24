import json,re
k=json.load(open('clean.json')); n=len(k)
import os; src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'stats.py')).read(); i=src.index('def blocks'); j=src.index("for b in ['googlebot'"); exec(src[i:j])
RISKW=set
L=[('https','Opens over https (or redirects to it)','https로 열림 (자동 전환 포함)',lambda r:r['https']),
('mobileViewport','Has a mobile viewport setting','휴대폰 화면 설정(viewport) 있음',lambda r:r['viewport']),
('metaDescription','Has a meta description','검색 설명문(meta description) 있음',lambda r:r['desc']),
('h1','Has an H1 heading','대표 제목(H1) 있음',lambda r:r['h1']),
('tapToCall','Has a tap-to-call link','누르면 전화되는 링크 있음',lambda r:r['tel']),
('naverVerified','Verified with Naver Search Advisor by meta tag','네이버 서치어드바이저 확인 태그 있음',lambda r:r['naver']),
('kakaoChannel','Links to a KakaoTalk Channel','카카오톡 채널 링크 있음',lambda r:r['kakao']),
('anyJsonLd','Has any structured data (JSON-LD)','구조화 데이터(JSON-LD)가 하나라도 있음',lambda r:r['jsonld']),
('clinicSchema','Structured data names it as a clinic or local business','구조화 데이터에 병원 · 업체 정보 있음',lambda r:bool(set(r['ldtypes'])&{'Dentist','MedicalClinic','MedicalOrganization','MedicalBusiness','Hospital','Physician','LocalBusiness'})),
('hreflang','Marks other language versions (hreflang)','다른 언어 페이지 표시(hreflang) 있음',lambda r:r['hreflang']),
('allSix','Has all six basics: https, viewport, title, description, H1, JSON-LD','기본 6가지 모두 갖춤 (https · viewport · 제목 · 설명문 · H1 · JSON-LD)',lambda r:bool(r['https'] and r['viewport'] and r['title'] and r['desc'] and r['jsonld'] and r['h1'])),
('thinText','Home page HTML holds under 200 characters of text','첫 화면 HTML 글자 수 200자 미만',lambda r:r['chars']<200),
('blocksGptBot','robots.txt blocks GPTBot (OpenAI training)','robots.txt에서 GPTBot(OpenAI 학습용) 차단',lambda r:blocks(r.get('robots'),['gptbot'])),
('blocksOaiSearchBot','robots.txt blocks OAI-SearchBot (ChatGPT search)','robots.txt에서 OAI-SearchBot(ChatGPT 검색용) 차단',lambda r:blocks(r.get('robots'),['oai-searchbot'])),
('blocksGooglebot','robots.txt blocks Googlebot','robots.txt에서 Googlebot 차단',lambda r:blocks(r.get('robots'),['googlebot'])),
('watchWords','Home page text contains a word medical-ad reviewers often question','첫 화면에 의료광고 심의에서 자주 문제 되는 단어가 있음',lambda r:bool(r['risk']))]
import collections
w=collections.Counter(x for r in k for x in r['risk'])
o={'name':'Korean dental clinic website study 2026','publisher':'ZOE LUMOS (ZOE STUDIO LLC)','url':'https://www.zoelumos.com/korean-dental-website-study-2026','license':'https://creativecommons.org/licenses/by/4.0/','collected':'2026-12-24','sample':n,
'funnel':{'clinicsInHiraFile':19681,'withHomepageListed':1718,'ownWebsiteAddresses':1654,'answered':876,'countedAfterCleaning':n},
'results':[{'id':a,'en':e,'ko':q,'count':sum(map(bool,map(f,k))),'percent':round(100*sum(map(bool,map(f,k)))/n,1)} for a,e,q,f in L],
'watchWords':[{'word':a,'count':b,'percent':round(100*b/n,1)} for a,b in w.most_common()]}
import os; d=os.path.dirname(os.path.abspath(__file__))+'/../../../'; os.makedirs(d+'public/research',exist_ok=True)
json.dump(o,open(d+'public/research/korean-dental-websites-2026.json','w'),ensure_ascii=False,indent=1)
open(d+'public/research/korean-dental-websites-2026.csv','w').write('\ufeffid,finding_en,finding_ko,count,sample,percent\n'+''.join(f"{r['id']},\"{r['en']}\",\"{r['ko']}\",{r['count']},{n},{r['percent']}\n" for r in o['results']))
for r in o['results']: print(r['id'],r['count'],r['percent'])
print(o['watchWords'])
