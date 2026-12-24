import json,re,ssl,time,sys,html as H,urllib.request,urllib.parse,concurrent.futures as cf
SRC,OUT=sys.argv[1],sys.argv[2]
d=json.load(open(SRC))
SKIP=re.compile(r'blog\.naver|instagram|kakao|facebook|place\.naver|map\.naver|naver\.me|cafe\.naver|youtube',re.I)
sites=[o for o in d if o['homepage'] and not SKIP.search(o['homepage'])]
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
ctx=ssl.create_default_context(); ctx.check_hostname=False; ctx.verify_mode=ssl.CERT_NONE

for c in ('DEFAULT@SECLEVEL=0','ALL'):
    try: ctx.set_ciphers(c); break
    except ssl.SSLError: pass
ctx.options|=0x4
try: ctx.minimum_version=ssl.TLSVersion.TLSv1
except Exception: pass
def norm(u):
    u=u.strip().split()[0]
    if not re.match(r'https?://',u,re.I): u='http://'+re.sub(r'^[:/]+','',u)
    p=urllib.parse.urlsplit(u); host=p.hostname or ''
    try: host=host.encode('ascii').decode()
    except UnicodeEncodeError: host=host.encode('idna').decode()
    return urllib.parse.urlunsplit((p.scheme.lower(),host+(f':{p.port}' if p.port else ''),urllib.parse.quote(p.path,safe='/%~'),urllib.parse.quote(p.query,safe='=&%'),''))
import http.cookiejar
def opener(): return urllib.request.build_opener(urllib.request.HTTPSHandler(context=ctx),urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
def get(u,t=10,lim=1_500_000,op=None):
    req=urllib.request.Request(u,headers={'User-Agent':UA,'Accept':'text/html,*/*','Accept-Language':'ko-KR,ko;q=0.9'})
    with (op or opener()).open(req,timeout=t) as r: return r.read(lim),r.geturl(),r.headers.get('content-type','')
def dec(b,ct):
    try: return b.decode('utf-8')
    except UnicodeDecodeError: pass
    m=re.search(rb'charset=["\']?([\w-]+)',b[:3000],re.I) or re.search(rb'charset=([\w-]+)',ct.encode(),re.I)
    cs=(m.group(1).decode().lower() if m else 'utf-8')
    if cs in('euc-kr','ks_c_5601-1987','ksc5601','cp949'): cs='cp949'
    try: return b.decode(cs,'ignore')
    except LookupError: return b.decode('utf-8','ignore')
def text(h):
    h=re.sub(r'(?is)<(script|style|noscript|template)\b.*?</\1>|<!--.*?-->',' ',h)
    return re.sub(r'\s+',' ',H.unescape(re.sub(r'(?s)<[^>]+>',' ',h))).strip()
def hop(h,base):
    t=text(h)
    if len(t)>200: return None
    for p in (r'http-equiv=["\']?refresh["\']?[^>]*url=\s*["\']?([^"\'>\s]+)',r'location(?:\.href)?\s*=\s*["\']([^"\']+)["\']',r'location\.replace\(\s*["\']([^"\']+)',r'<frame\s[^>]*src=["\']?([^"\'>\s]+)', r'(?s)^(?!.*<iframe.*<iframe).*<iframe[^>]+src=["\']?([^"\'>\s]+)' if len(t)<20 else r'(?!)'):
        m=re.search(p,h,re.I)
        if m and not m.group(1).startswith(('javascript','about:','#')):
            n=urllib.parse.urljoin(base,H.unescape(m.group(1)))
            if n!=base and n.startswith('http') and not re.search(r'googletagmanager|google\.com|facebook|doubleclick',n): return n
RISK={'후기':r'후기','이벤트':r'이벤트','무료':r'무료','할인':r'할인','최고':r'최고','최초':r'최초','유일':r'유일','완벽':r'완벽','100%':r'100\s?%','통증·부작용 없음':r'(?:통증|부작용)\s?(?:이\s?)?없'}
def one(o):
    r={'name':o['name'],'sido':o['sido'],'listed':o['homepage']}
    try:
        u=norm(o['homepage']); r['url']=u; t=time.time(); op=opener(); b,f,ct=get(u,op=op); r['secs']=round(time.time()-t,2); h=dec(b,ct)
        for _ in range(3):
            n=hop(h,f)
            if not n: break
            try: b,f,ct=get(n,op=op); h=dec(b,ct)
            except Exception: break
        tx=text(h); ti=re.search(r'(?is)<title[^>]*>(.*?)</title>',h); g=lambda p: bool(re.search(p,h,re.I))
        r.update(ok=True,final=f,https=f.startswith('https'),kb=round(len(b)/1024,1),title=H.unescape(ti.group(1)).strip()[:90] if ti else '',
          viewport=g(r'name\s*=\s*["\']?viewport'),desc=bool(re.search(r'<meta[^>]+name\s*=\s*["\']?description["\']?[^>]*content\s*=\s*["\'][^"\']{10,}',h,re.I) or re.search(r'<meta[^>]+content\s*=\s*["\'][^"\']{10,}["\'][^>]*name\s*=\s*["\']?description',h,re.I)),
          og=g(r'property\s*=\s*["\']?og:'),jsonld=g(r'application/ld\+json'),ldtypes=sorted(set(re.findall(r'"@type"\s*:\s*"(\w+)"',h)))[:12],naver=g(r'naver-site-verification'),google=g(r'google-site-verification'),
          h1=g(r'<h1[\s>]'),tel=g(r'href\s*=\s*["\']?tel:'),booking=g(r'booking\.naver|naver\.me|map\.naver'),talk=g(r'talk\.naver'),kakao=g(r'pf\.kakao'),hreflang=g(r'hreflang'),
          chars=len(tx),risk=[k for k,p in RISK.items() if re.search(p,tx)],sample=tx[:160])
        try:
            p=urllib.parse.urlsplit(f); rb,_,rct=get(f'{p.scheme}://{p.netloc}/robots.txt',6,60000); rt=dec(rb,rct)
            r['robots']=rt[:3000] if re.search(r'(?im)^\s*user-agent\s*:',rt) else ''
        except Exception: r['robots']=None
    except Exception as e: r.update(ok=False,error=type(e).__name__+': '+str(e)[:90])
    return r
t0=time.time()
with cf.ThreadPoolExecutor(200) as ex: res=list(ex.map(one,sites))
json.dump(res,open(OUT,'w'),ensure_ascii=False)
print(len(sites),'ok',sum(r['ok'] for r in res),'secs',round(time.time()-t0))
