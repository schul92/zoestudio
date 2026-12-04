import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import dynamic from 'next/dynamic'
import { GeistSans } from 'geist/font/sans'
import { Instrument_Serif, Noto_Serif_KR, IBM_Plex_Mono } from 'next/font/google'
import '../globals.css'

const ppSerif = Instrument_Serif({ weight: ['400'], style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-pp-serif', display: 'swap' })
const ppSerifKo = Noto_Serif_KR({ weight: ['400', '500', '600'], subsets: ['latin'], variable: '--font-pp-serif-ko', display: 'swap', preload: false })
const ppMono = IBM_Plex_Mono({ weight: ['400', '500'], subsets: ['latin'], variable: '--font-pp-mono', display: 'swap' })
import { seoConfig, structuredData } from '@/config/seo'
import { ServiceProvider } from '@/context/ServiceContext'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import AnalyticsWrapper from '@/components/AnalyticsWrapper'
import AfterInteraction from '@/components/AfterInteraction'
import { SITE_URL } from '@/lib/siteUrl'
import { analyticsBoot } from '@/lib/analyticsBoot'

// Floating KakaoTalk chat — site-wide (blogs and service pages drive most
// sessions; the button was previously homepage-only).
const StickyMobileCTA = dynamic(() => import('@/components/ui/StickyMobileCTA'), {
  ssr: false,
})

const KakaoFloatingButton = dynamic(() => import('@/components/ui/KakaoFloatingButton'), {
  ssr: false,
})

// AI chat — answers pricing/process questions from src/lib/chatKnowledge.ts.
// Sits above the Kakao button (desktop) and the sticky CTA bar (mobile).
const ChatWidget = dynamic(() => import('@/components/ui/ChatWidget'), {
  ssr: false,
})

// Korean glyphs use the platform's system face (Apple SD Gothic Neo, Malgun
// Gothic, Noto Sans CJK) — a Korean webfont adds ~90 KB of @font-face CSS.

// Naver Search Advisor ownership code (searchadvisor.naver.com › 사이트 등록 › HTML 태그 → the content value).
// Public by design; renders <meta name="naver-site-verification"> only once filled in.
const NAVER_SITE_VERIFICATION = 'f58b021d76f73d58bbc098b12372b94e0adba064'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // No maximumScale — Lighthouse a11y deducts for it; some screen readers
  // respect it and prevent users from zooming. Default (no cap) is correct.
  themeColor: '#000000',
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const locale: 'en' | 'ko' = params?.locale === 'ko' ? 'ko' : 'en'
  const seo = seoConfig[locale]
  
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: 'ZOE LUMOS' }],
    creator: 'ZOE LUMOS',
    publisher: 'ZOE LUMOS',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(SITE_URL),
    manifest: '/manifest.json',
    category: 'business',
    // Canonical + hreflang are set per-page to avoid layout-level collision.
    openGraph: {
      title: seo.openGraph.title,
      description: seo.openGraph.description,
      url: locale === 'ko' ? `${SITE_URL}/ko` : SITE_URL,
      siteName: seo.openGraph.siteName,
      locale: seo.openGraph.locale,
      type: 'website',
      images: [
        {
          url: `https://www.zoelumos.com/api/og?title=${encodeURIComponent(seo.openGraph.title)}&subtitle=${encodeURIComponent(locale === 'ko' ? '뉴저지 · LA · 전국 한인 비즈니스 웹디자인 스튜디오' : 'Korean-American Web Design Studio · Fort Lee NJ')}`,
          width: 1200,
          height: 630,
          alt: locale === 'ko' ? 'ZOE LUMOS — 한인 비즈니스 웹디자인 스튜디오' : 'ZOE LUMOS — Korean-American Web Design Studio',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.openGraph.title,
      description: seo.openGraph.description,
      images: [`https://www.zoelumos.com/api/og?title=${encodeURIComponent(seo.openGraph.title)}&subtitle=${encodeURIComponent(locale === 'ko' ? '뉴저지 · LA · 전국 한인 비즈니스 웹디자인 스튜디오' : 'Korean-American Web Design Studio · Fort Lee NJ')}`],
      creator: '@zoestudio',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
      yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || '',
      ...(NAVER_SITE_VERIFICATION ? { other: { 'naver-site-verification': NAVER_SITE_VERIFICATION } } : {}),
    },
    other: {
      'msapplication-TileColor': '#000000',
      'mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-status-bar-style': 'black',
    },
    icons: {
      icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M50 20C36.193 20 25 31.193 25 45C25 53.284 29.163 60.622 35.547 65.047C36.719 65.922 37.5 67.266 37.5 68.75V75C37.5 76.381 38.619 77.5 40 77.5H60C61.381 77.5 62.5 76.381 62.5 75V68.75C62.5 67.266 63.281 65.922 64.453 65.047C70.837 60.622 75 53.284 75 45C75 31.193 63.807 20 50 20Z' stroke='black' stroke-width='3' fill='none'/><path d='M42.5 77.5V80C42.5 82.761 44.739 85 47.5 85H52.5C55.261 85 57.5 82.761 57.5 80V77.5' stroke='black' stroke-width='3'/></svg>",
    },
  }
}

// Scroll reveals (see globals.css "Scroll reveals"). Plain inline scripts, not part of the JS bundle: the flag
// runs in <head>; the scanner runs at the end of <body>, before hydration, and keeps watching for elements that
// client-side navigation adds later. [data-reveal-group] children are observed one by one (the group as a whole used
// to need 10% of its full height in view, which left tall grids blank for ~420px of scroll); children that enter in
// the same observer batch get --rv-i 0,1,2… so a row staggers as a row.
const REVEAL_FLAG = `(function(){try{var d=document.documentElement;if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.setAttribute('data-rv','');setTimeout(function(){if(!window.__rvok)d.removeAttribute('data-rv')},2500)}catch(e){}})();`
const REVEAL_SCAN = `(function(){try{var d=document.documentElement;if(!d.hasAttribute('data-rv'))return;var S='[data-reveal],[data-reveal-group],.reveal,.mask-rise,.hair-draw',G='[data-reveal-group]';var io=new IntersectionObserver(function(es){var k=0;for(var i=0;i<es.length;i++){var t=es[i].target;if(es[i].isIntersecting){if(t.__rvg)t.style.setProperty('--rv-i',String(k++));t.setAttribute('data-in','');io.unobserve(t)}}},{rootMargin:'0px 0px -8% 0px',threshold:0});function one(el,anim){if(el.hasAttribute('data-in')||el.__rv)return;el.__rv=1;var r=el.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){el.setAttribute('data-in',anim?'':'now')}else io.observe(el)}function prep(el){if(el.matches(G)){if(el.__rv)return;el.__rv=1;for(var c=el.firstElementChild;c;c=c.nextElementSibling){c.__rvg=1;one(c,false)}}else one(el,el.matches('.reveal,.mask-rise'))}function scan(n){if(n.matches){if(n.matches(S))prep(n);else{var p=n.parentElement;if(p&&p.__rv&&p.matches(G)){n.__rvg=1;one(n,false)}}}if(n.querySelectorAll){var l=n.querySelectorAll(S);for(var i=0;i<l.length;i++)prep(l[i])}}scan(document);window.__rvok=1;new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)if(a[j].nodeType===1)scan(a[j])}}).observe(document.body,{childList:true,subtree:true})}catch(e){document.documentElement.removeAttribute('data-rv')}})();`

// Only /en and /ko exist. The middleware skips any path containing .md/.txt/.html, so /x.md/about arrives with
// locale "x.md"; without this, pages render it (soft 404) or crash on it (500) before the check below runs.
export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ko' }]
}
export const dynamicParams = false

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (params?.locale !== 'en' && params?.locale !== 'ko') notFound()
  const locale = params.locale as 'en' | 'ko'

  return (
    <html lang={locale} className="paper">
      <head>
        <meta name="theme-color" content="#F3EEE4" />
        {/* Scroll-reveal flag, set before first paint so off-screen reveals start paused instead of half-playing.
            Released after 2.5s if the scanner at the end of <body> never ran, so nothing can stay hidden. */}
        <script dangerouslySetInnerHTML={{ __html: REVEAL_FLAG }} />
        <script dangerouslySetInnerHTML={{ __html: analyticsBoot(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) }} />
        <style dangerouslySetInnerHTML={{
          __html: `
            /* Critical CSS for above-the-fold content */
            * { margin: 0; padding: 0; box-sizing: border-box; }
            html, body { background-color: #000; color: #F5F5F7; }
            body { font-family: system-ui, -apple-system, sans-serif; line-height: 1.5; }
            .min-h-screen { min-height: 100vh; }
            .flex { display: flex; }
            .items-center { align-items: center; }
            .justify-center { justify-content: center; }
            .font-bold { font-weight: 700; }
            .text-center { text-align: center; }
            .container { width: 100%; margin: 0 auto; padding: 0 1.5rem; max-width: 1280px; }
            @media (min-width: 768px) { .md\\:text-8xl { font-size: 6rem; } }
          `
        }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M50 20C36.193 20 25 31.193 25 45C25 53.284 29.163 60.622 35.547 65.047C36.719 65.922 37.5 67.266 37.5 68.75V75C37.5 76.381 38.619 77.5 40 77.5H60C61.381 77.5 62.5 76.381 62.5 75V68.75C62.5 67.266 63.281 65.922 64.453 65.047C70.837 60.622 75 53.284 75 45C75 31.193 63.807 20 50 20Z' stroke='black' stroke-width='3' fill='none'/><path d='M42.5 77.5V80C42.5 82.761 44.739 85 47.5 85H52.5C55.261 85 57.5 82.761 57.5 80V77.5' stroke='black' stroke-width='3'/></svg>" />
        <meta name="google" content="notranslate" />
        <meta property="og:type" content="website" />
        <meta property="og:locale:alternate" content={locale === 'en' ? 'ko_KR' : 'en_US'} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData.organization),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData.localBusiness),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://www.zoelumos.com/#website",
              "url": "https://www.zoelumos.com",
              "publisher": { "@id": "https://www.zoelumos.com/#organization" },
              "name": "ZOE LUMOS",
              "alternateName": locale === 'ko' ? "조이루모스 - 뉴저지 웹사이트 제작" : "ZOE LUMOS",
              "description": locale === 'ko'
                ? "뉴저지 웹사이트 제작, 뉴욕 웹사이트 제작 전문. 구글광고, 옐프광고, SEO 서비스."
                : "Professional SEO Services, Google Ads Management & Web Design",
              "inLanguage": ["en-US", "ko-KR"],
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://www.zoelumos.com/blog?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
              }
            }),
          }}
        />
        {/* FAQPage schema moved to homepage only — Google requires FAQ content to be visible on the page */}
      </head>
      <body className={`kn ${GeistSans.variable} ${ppSerif.variable} ${ppSerifKo.variable} ${ppMono.variable} font-sans text-ink antialiased`} style={{ position: 'relative' }}>
                <AfterInteraction>
          {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
            <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
          )}
          <AnalyticsWrapper />
        </AfterInteraction>
        <ServiceProvider>
          {children}
          <KakaoFloatingButton />
          <StickyMobileCTA locale={locale} />
          <AfterInteraction>
            <ChatWidget locale={locale} />
          </AfterInteraction>
        </ServiceProvider>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCAN }} />
      </body>
    </html>
  )
}
