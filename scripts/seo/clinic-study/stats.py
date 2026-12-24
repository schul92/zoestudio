import json,re,sys,collections as C,urllib.parse as U,statistics as st
d=json.load(open('raw.json')); ok=[r for r in d if r.get('ok')]
PARK=re.compile(r'카지노|베팅|정보넷|parking|서비스 ?기간|만료 ?안내|servicestop|for sale|HugeDomains|domain (is )?for sale|Premium Domain|도메인.{0,12}(만료|판매|등록|주차)|호스팅.{0,10}(만료|종료|정지)|서비스 ?종료|404|403|not found|error|에러|Welcome to nginx|IIS|Apache|준비 ?중|공사 ?중|카페24 호스팅|Index of|가비아|닷홈|parking|접속.{0,6}차단|modoo.{0,20}종료|warning|suspended',re.I)
def host(r):
    p=U.urlsplit(r['final']); h=p.netloc.lower().split(':')[0]; h=re.sub(r'^(www|m|mobile)\.','',h); return h
drop=C.Counter(); keep={}
for r in ok:
    if 'ckattempt' in r['final'] or re.search('servicestop|parking',r['final']) or re.search('자동등록방지|prove that you|Access denied|Cannot access the requested|Just a moment|보안절차',r['sample']): drop['bot check / blocked page']+=1; continue
    s=r['title']+' '+(r['sample'] if r['chars']<600 else '')
    h=host(r)
    if PARK.search(r['title']) or (r['chars']<600 and PARK.search(r['sample'])): drop['parked/error/closed']+=1; continue
    if re.search(r'(^|\.)(gabia|sedo|dan|afternic|hugedomains)\.',h) : drop['parked/error/closed']+=1; continue
    if re.search(r'naver\.(com|me)|instagram|kakao|facebook|daum\.net|tistory|google',h): drop['goes to a portal/SNS']+=1; continue
    if r['kb']<1 and r['chars']<50: drop['empty/stub page']+=1; continue
    if not re.search(r'[가-힣]',r['title']+r['sample']) and not re.search(r'dent|치과|clinic|ortho|implant',(r['title']+r['sample']+h),re.I): drop['not a clinic page']+=1; r['x']=1; print('NC',h,'|',r['title'][:50],'|',r['chars'],'|',r['sample'][:60]); continue
    if not re.search(r'치과|치아|교정|임플란트|구강|dent|implant|ortho|teeth|tooth',r['title']+r['sample']+h,re.I): drop['not a clinic page']+=1; print('NC2',h,'|',r['title'][:40]); continue
    if h in keep: drop['duplicate of a site already counted']+=1; continue
    keep[h]=r
k=list(keep.values()); n=len(k)
print('requested',len(d),'responded',len(ok),dict(drop),'N',n)
p=lambda a,f:print(f'{a}: {sum(map(f,k))} = {100*sum(map(f,k))/n:.1f}%')
p('https',lambda r:r['https']);p('viewport',lambda r:r['viewport']);p('title',lambda r:bool(r['title']));p('desc',lambda r:r['desc']);p('og',lambda r:r['og']);p('h1',lambda r:r['h1']);p('jsonld',lambda r:r['jsonld'])
p('ld dentist/medical',lambda r:bool(set(r['ldtypes'])&{'Dentist','MedicalClinic','MedicalOrganization','MedicalBusiness','Hospital','Physician','LocalBusiness'}))
p('naver verif',lambda r:r['naver']);p('google verif',lambda r:r['google']);p('tel',lambda r:r['tel']);p('booking/map naver',lambda r:r['booking']);p('talktalk',lambda r:r['talk']);p('kakao ch',lambda r:r['kakao']);p('hreflang',lambda r:r['hreflang'])
p('text<200',lambda r:r['chars']<200);p('text<500',lambda r:r['chars']<500);p('risk any',lambda r:bool(r['risk']));p('risk excl 100%',lambda r:bool(set(r['risk'])-{'100%'}))
print(C.Counter(x for r in k for x in r['risk']))
p('all6',lambda r:r['https'] and r['viewport'] and bool(r['title']) and r['desc'] and r['jsonld'] and r['h1'])
p('basic4',lambda r:r['https'] and r['viewport'] and bool(r['title']) and r['desc'])
p('neither https nor vp',lambda r:not r['https'] and not r['viewport'])
p('robots file',lambda r:bool(r.get('robots')))
def blocks(t,bots):
    if not t: return False
    g=[];cur=[];rules={};last=False
    for l in t.splitlines():
        m=re.match(r'\s*(user-agent|allow|disallow)\s*:\s*([^#]*)',l,re.I)
        if not m: continue
        a,v=m.group(1).lower(),m.group(2).strip()
        if a=='user-agent':
            if not last: cur=[]
            cur.append(v.lower()); last=True; [rules.setdefault(v.lower(),[])]
        else:
            last=False
            for c in cur: rules[c].append((a,v))
    for b in bots:
        rs=rules.get(b, rules.get('*',[]))
        if ('disallow','/') in rs and not any(a=='allow' and v in('/','/*') for a,v in rs): return True
    return False
for b in ['googlebot','yeti','gptbot','oai-searchbot','claudebot','perplexitybot','bingbot']: p('blocks '+b,lambda r:blocks(r.get('robots'),[b]))
json.dump(k,open('clean.json','w'),ensure_ascii=False)
print('chars median',st.median(r['chars'] for r in k),'secs',st.median(r['secs'] for r in k)); print(C.Counter(r['sido'] for r in k).most_common(6))
import random; random.seed(4)
for r in random.sample(k,14): print(r['final'][:60],r['title'][:30],'vp',r['viewport'],'h',r['https'],'c',r['chars'],r['risk'])
