/**
 * Pillar / cluster map for Zoe Lumos blog.
 *
 * Each pillar groups related blog posts so we can:
 *   1. Build internal linking ("see also" / breadcrumb / hub pages)
 *   2. Designate one post as the temporary "pillar" until a dedicated
 *      pillar page (`pillarUrl`) is published.
 *
 * Every blog post slug from `src/data/blogContent.ts` appears EXACTLY once
 * in `POST_TO_PILLAR`. If a post fits multiple pillars, the strongest fit wins.
 */

export const PILLARS = {
  'clinic-marketing': {
    label: { en: 'Clinic & Dental Websites and Marketing', ko: '병원 · 치과 홈페이지와 마케팅' },
    pillarUrl: '/clinic-website-marketing-guide',
    pillarSlug: 'seoul-dental-clinic-website-case-study', // doctors-first cluster (Korea + US), added 2026-12-01
    posts: [
      'seoul-dental-clinic-website-case-study',
      'med-spa-website-case-study-duluth-ga',
      'chatgpt-doctor-appointments-zocdoc-us-clinics-2026',
      'korean-american-dental-clinic-website-checklist-2026',
      'dental-website-redesign-cost-timeline-quote-checklist-2026',
      'medical-ad-pre-review-blog-instagram-naver-ads-2026',
      'clinic-instagram-medical-ad-law-safe-post-types-2026',
      'clinic-marketing-agency-contract-account-ownership-reports-exit-2026',
      'monthly-marketing-report-impressions-clicks-conversions-2026',
      'how-to-get-more-new-dental-patients-2027',
      'dental-website-rebuild-or-fix-how-many-years-2027',
      'us-clinic-opening-website-timeline-6-months-2027',
      'dental-clinic-marketing-cost-per-month-2027',
      'foreign-patients-korea-us-patients-clinic-website-2027',
      'dental-website-agency-comparison-8-criteria-2026',
      'dental-website-six-basics-self-check-2026',
      'clinic-website-not-secure-warning-https-certificate-fix-2026',
      'clinic-structured-data-dentist-medicalclinic-schema-2026',
      'clinic-consultation-button-naver-talktalk-kakao-channel-phone-2026',
      'google-business-profile-korean-american-dental-checklist-2026',
      'multilingual-clinic-website-foreign-patients-2026',
      'clinic-geo-chatgpt-google-ai-overviews-2026',
      'clinic-website-hipaa-contact-form-2026',
      'clinic-website-ada-accessibility-lawsuit-fixes-2026',
      'google-ads-conversion-tracking-clinic-calls-bookings-2026',
      'clinic-website-mobile-speed-core-web-vitals-2026',
      'korean-language-page-us-clinic-website-hreflang-2026',
      'korean-dental-practice-website-guide',
      'korean-medical-clinic-online-booking-system-guide',
      'korean-medspa-aesthetic-clinic-website',
      'aws-hipaa-cloud-korean-medical-dental-atlanta-2026',
    ],
  },
  'naver-marketing': {
    label: { en: 'Naver Marketing', ko: '네이버 마케팅' },
    pillarUrl: '/naver-marketing',
    pillarSlug: 'naver-marketing-glossary-2026', // Naver cluster, hub doubles as the service page
    posts: [
      'naver-marketing-glossary-2026',
      'naver-search-advisor-registration-guide-2026',
      'naver-blog-vs-website-blog-clinic-2026',
      'naver-place-ranking-clinic-medical-law-2026',
      'naver-ads-conversion-tracking-naver-analytics-2026',
      'korea-us-two-markets-naver-google-2026',
      'naver-seo-from-usa-korean-business',
      'naver-vs-google-korean-business-usa',
      'naver-passport-verification-foreigners-2026',
    ],
  },
  'bilingual-seo': {
    label: { en: 'Bilingual SEO for Korean-American Businesses', ko: '한인 비즈니스 이중언어 SEO' },
    pillarUrl: '/bilingual-seo-guide',
    pillarSlug: 'bilingual-seo-technical-guide-hreflang', // longest, most technical, central topic
    posts: [
      'bilingual-seo-technical-guide-hreflang',
      'bilingual-seo-new-york-korean-business',
      'website-translation-vs-localization-korean-business',
      'local-seo-korean-business-2026',
      'local-seo-guide-korean-business-2026',
      'affordable-seo-new-jersey-korean-business',
      'tj-flowers-shopify-revamp-case-study',
      'website-no-traffic-not-showing-google-2026',
      'florist-online-ordering-korean-flower-shop-2026',
      'korea-hq-us-branch-website-one-site-or-two-2026',
    ],
  },
  'restaurant-marketing': {
    label: { en: 'Korean Restaurant Digital Playbook', ko: '한인 레스토랑 디지털 플레이북' },
    pillarUrl: '/korean-restaurant-marketing-guide',
    pillarSlug: 'korean-restaurant-website-essentials',
    posts: [
      'korean-restaurant-website-essentials',
      'korean-restaurant-own-app-vs-doordash',
      'toast-vs-square-korean-restaurant',
      'chatgpt-search-korean-restaurant-visibility',
      'korean-restaurant-online-ordering-platforms-2026',
      'yelp-ads-vs-google-ads-korean-restaurant',
      'yelp-optimization-korean-restaurant-no-ads-2026',
      'korean-cafe-coffee-shop-website-guide',
      'korean-grocery-mart-online-presence-guide',
      'korean-bakery-cafe-website-essentials-2026',
      'korean-food-truck-catering-website-guide-2026',
      'doordash-vs-ubereats-vs-own-app-korean-restaurant',
      'korean-restaurant-marketing-annandale-va',
      'toast-clover-pos-analytics-goldmine-2026',
      'website-drives-revenue-pizza-catering-case-study-2026',
      'korean-restaurant-chicago-online-ordering-pos-reviews-2026',
      'korean-restaurant-catering-denver-aurora-2026',
      'korean-restaurant-houston-pos-catering-reviews-2026',
    ],
  },
  'beauty-wellness': {
    label: { en: 'Korean Beauty & Wellness Sites', ko: '한인 뷰티 & 웰니스 웹사이트' },
    pillarUrl: '/korean-beauty-wellness-website-guide',
    pillarSlug: 'korean-medspa-aesthetic-clinic-website',
    posts: [
      'korean-nail-salon-website-guide',
      'korean-hair-salon-website-guide',
      'korean-salon-spa-local-seo-new-jersey-2026',
      'pilates-fitness-studio-booking-noshow-seattle-2026',
    ],
  },
  'website-cost': {
    label: { en: 'Website Cost & Decision Framework', ko: '웹사이트 비용 & 의사결정 가이드' },
    pillarUrl: '/website-cost-guide',
    pillarSlug: 'nj-ny-website-cost-2026',
    posts: [
      'nj-ny-website-cost-2026',
      'website-cost-hidden-fees-usa',
      'do-i-need-a-website-korean-business',
      'website-redesign-vs-rebuild-korean-business',
      'squarespace-wordpress-shopify-korean-business',
      'squarespace-vs-wix-vs-nextjs-korean-business',
      'wordpress-to-nextjs-korean-business-migration',
      'shopify-korean-ecommerce',
      'pwa-vs-native-app-korean-smb',
      'app-store-submission-korean-business-guide',
      'korean-business-website-guide-2026',
      'why-anthropic-chose-aws',
      'shopify-korean-product-sellers-why-start-2026',
      'b2b-company-website-korean-business-credibility-2026',
      'aws-cloud-consulting-korean-business-dallas-2026',
      'korean-app-development-hire-guide-2026',
      'b2b-wholesale-quote-leads-seo-los-angeles-korean-2026',
      'korean-import-customs-fda-ecommerce-seattle-2026',
      'aws-network-security-multi-location-korean-restaurant-atlanta-2026',
      'custom-internal-operations-app-korean-business-houston-2026',
      'korean-ecommerce-payments-sales-tax-nexus-bay-area-2026',
      'aws-cloud-consulting-korean-multi-location-business-seattle-2026',
      'b2b-manufacturing-supplier-website-rfq-leads-georgia-2026',
      'ecommerce-fulfillment-3pl-vs-amazon-fba-korean-sellers-2026',
      'korea-sourcing-us-ecommerce-customs-tax-fulfillment-2026',
      'aws-cmmc-security-korean-government-contractor-virginia-2026',
      'korean-beauty-fitness-membership-app-charlotte-2026',
      'korean-grocery-market-ios-app-loyalty-ordering-san-diego-2026',
      'b2b-trading-export-website-rfq-leads-miami-korean-2026',
      'korean-dry-cleaning-laundry-ios-app-multi-location-dallas-2026',
      'korean-bbq-karaoke-booking-app-las-vegas-2026',
      'aws-disaster-recovery-korean-multi-location-business-minneapolis-2026',
      'b2b-freight-forwarding-customs-broker-website-dallas-2026',
      'shopify-cart-abandonment-trust-badges-korean-sellers-nashville-2026',
      'aws-auto-scaling-cdn-traffic-spike-korean-ecommerce-raleigh-2026',
      'korean-taekwondo-academy-app-sacramento-2026',
      'ecommerce-returns-reviews-trust-korean-sellers-san-antonio-2026',
      'korean-auto-repair-shop-ios-app-philadelphia-2026',
      'aws-cost-optimization-korean-business-austin-2026',
      'b2b-trading-distributor-online-catalog-chicago-2026',
      'b2b-vendor-onboarding-website-chicago-korean-trading-2026',
      'korean-ecommerce-email-sms-retention-san-diego-2026',
      'b2b-trade-show-wholesale-website-leads-las-vegas-2026',
      'korean-wholesale-distributor-credit-application-reorder-portal-memphis-2026',
      'b2b-wholesale-sales-rep-order-app-phoenix-2026',
      'b2b-email-deliverability-domain-trust-korean-wholesale-chicago-2026',
      'korean-b2b-english-website-rfq-moq-certification-2026',
      'korean-apparel-kids-brand-us-shopify-amazon-wholesale-2026',
      'kids-product-cpsia-cpc-website-display-2026',
      'medical-device-company-us-website-fda-510k-2026',
      '3pl-customer-portal-features-shippers-want-2026',
    ],
  },
  'kakaotalk-marketing': {
    label: { en: 'KakaoTalk + Korean Channel Marketing', ko: '카카오톡 & 한인 채널 마케팅' },
    pillarUrl: '/kakaotalk-marketing-guide',
    pillarSlug: 'kakaotalk-channel-us-korean-business',
    posts: [
      'kakaotalk-channel-us-korean-business',
      'kakaotalk-account-without-korean-phone-2026',
      'kakaotalk-business-channel-cost-documents-2026',
      'kakaotalk-second-account-one-phone-2026',
      'kakaotalk-foreigner-registration-number-verification-2026',
      'kakaotalk-channel-vs-instagram-korean-business',
      'kakaotalk-channel-automation-korean-restaurants',
      'kakaotalk-advertising-agency-usa-guide-2026',
      'instagram-vs-website-korean-business',
      'korean-business-social-media-marketing-nj-2026',
      'google-business-profile-korean-business-optimization',
      'google-business-profile-multi-location-korean-franchise-2026',
      'google-ads-korean-business',
      'google-ads-vs-meta-ads-korean-business-2026',
    ],
  },
  'professional-services': {
    label: { en: 'Korean Professional Services (Medical / Legal / RE)', ko: '한인 전문 서비스 (의료/법률/부동산)' },
    pillarUrl: '/korean-professional-services-website-guide',
    pillarSlug: 'korean-dental-practice-website-guide',
    posts: [
      'korean-law-firm-website-guide',
      'korean-real-estate-agent-website',
      'korean-insurance-financial-services-website',
      'korean-tutoring-sat-prep-website',
      'korean-church-website-guide',
      'starting-korean-business-america-2026',
      'korean-sat-academy-booking-noshow-irvine-2026',
      'korean-real-estate-agent-showing-booking-noshow-austin-2026',
    ],
  },
  'ai-services': {
    label: { en: 'AI Consulting and AI at Work', ko: 'AI 컨설팅과 업무 활용' },
    pillarUrl: '/ai-consulting',
    pillarSlug: 'ai-consulting-korean-small-business-decision-guide-2026',
    posts: [
      'patient-data-chatgpt-hipaa-baa-korea-privacy-law-2027',
      'chatgpt-ads-cost-how-to-start-clinics-2026',
      'ai-in-clinics-what-to-use-and-avoid-2026',
      'what-ai-consulting-includes-advice-vs-build-2026',
      'first-ai-task-at-work-small-pilot-stop-criteria-2026',
      'ai-voucher-korea-how-to-prepare-clinics-smes-2026',
      'questions-to-ask-ai-consultant-before-contract-2026',
      'why-chatgpt-does-not-mention-your-business-2026',
      'chatgpt-traffic-ga4-ai-assistant-channel-2026',
      'ai-consulting-korean-small-business-decision-guide-2026',
      'chatgpt-for-korean-restaurant-owners-2026',
      'ai-bilingual-customer-service-korean-business-2026',
      'ai-photography-korean-small-business-2026',
      'ai-google-review-response-korean-business-2026',
      'google-ai-overviews-korean-business-citation-2026',
      'ai-search-korean-business-owner-survival-guide-2026',
      'ai-tools-korean-small-business-catch-up-2026',
    ],
  },
  'switching-vendor': {
    label: { en: 'Switching Your Web Agency — Red Flags & Owner Rights', ko: '웹업체 갈아타기 — 위험신호 & 사장님 권리' },
    pillarUrl: '/switching-web-agency-guide',
    pillarSlug: 'do-you-own-your-website-domain-hostage-2026', // strongest trust/ownership post
    posts: [
      'do-you-own-your-website-domain-hostage-2026',
      'web-designer-ghosted-take-back-website-2026',
      'website-maintenance-fee-what-it-covers-2026',
      'korean-marketing-agency-usa-how-to-choose-2027',
      'google-ads-agency-wasting-budget-signs-2026',
      'small-business-marketing-dashboard-flying-blind-2026',
      'outdated-slow-website-losing-customers-2026',
      'korean-business-web-vendor-red-flags-2026',
      'why-start-website-right-first-time-lock-in-2026',
      'buy-domain-in-your-own-name-korean-business-2026',
      'website-redesign-301-redirect-checklist-keep-rankings-2026',
    ],
  },
} as const

export type PillarKey = keyof typeof PILLARS

/** Reverse lookup: post slug → pillar key. Every slug appears exactly once. */
export const POST_TO_PILLAR: Record<string, PillarKey> = {
  // bilingual-seo
  'bilingual-seo-technical-guide-hreflang': 'bilingual-seo',
  'korea-hq-us-branch-website-one-site-or-two-2026': 'bilingual-seo',
  'bilingual-seo-new-york-korean-business': 'bilingual-seo',
  'naver-vs-google-korean-business-usa': 'naver-marketing',
  'clinic-consultation-button-naver-talktalk-kakao-channel-phone-2026': 'clinic-marketing',
  'naver-seo-from-usa-korean-business': 'naver-marketing',
  'naver-marketing-glossary-2026': 'naver-marketing',
  'naver-passport-verification-foreigners-2026': 'naver-marketing',
  'naver-blog-vs-website-blog-clinic-2026': 'naver-marketing',
  'naver-search-advisor-registration-guide-2026': 'naver-marketing',
  'naver-place-ranking-clinic-medical-law-2026': 'naver-marketing',
  'medical-ad-pre-review-blog-instagram-naver-ads-2026': 'clinic-marketing',
  'clinic-instagram-medical-ad-law-safe-post-types-2026': 'clinic-marketing',
  'clinic-marketing-agency-contract-account-ownership-reports-exit-2026': 'clinic-marketing',
  'monthly-marketing-report-impressions-clicks-conversions-2026': 'clinic-marketing',
  'dental-website-agency-comparison-8-criteria-2026': 'clinic-marketing',
  'dental-website-six-basics-self-check-2026': 'clinic-marketing',
  'dental-website-rebuild-or-fix-how-many-years-2027': 'clinic-marketing',
  'us-clinic-opening-website-timeline-6-months-2027': 'clinic-marketing',
  'clinic-website-not-secure-warning-https-certificate-fix-2026': 'clinic-marketing',
  'chatgpt-doctor-appointments-zocdoc-us-clinics-2026': 'clinic-marketing',
  'clinic-structured-data-dentist-medicalclinic-schema-2026': 'clinic-marketing',
  'korean-american-dental-clinic-website-checklist-2026': 'clinic-marketing',
  'naver-ads-conversion-tracking-naver-analytics-2026': 'naver-marketing',
  'korea-us-two-markets-naver-google-2026': 'naver-marketing',
  'website-translation-vs-localization-korean-business': 'bilingual-seo',
  'local-seo-korean-business-2026': 'bilingual-seo',
  'local-seo-guide-korean-business-2026': 'bilingual-seo',
  'affordable-seo-new-jersey-korean-business': 'bilingual-seo',
  'tj-flowers-shopify-revamp-case-study': 'bilingual-seo',

  // restaurant-marketing
  'korean-restaurant-website-essentials': 'restaurant-marketing',
  'korean-restaurant-own-app-vs-doordash': 'restaurant-marketing',
  'korean-restaurant-online-ordering-platforms-2026': 'restaurant-marketing',
  'yelp-ads-vs-google-ads-korean-restaurant': 'restaurant-marketing',
  'korean-cafe-coffee-shop-website-guide': 'restaurant-marketing',
  'korean-grocery-mart-online-presence-guide': 'restaurant-marketing',

  // beauty-wellness
  'korean-medspa-aesthetic-clinic-website': 'clinic-marketing',
  'korean-nail-salon-website-guide': 'beauty-wellness',
  'korean-hair-salon-website-guide': 'beauty-wellness',

  // website-cost
  'nj-ny-website-cost-2026': 'website-cost',
  'website-cost-hidden-fees-usa': 'website-cost',
  'do-i-need-a-website-korean-business': 'website-cost',
  'website-redesign-vs-rebuild-korean-business': 'website-cost',
  'squarespace-wordpress-shopify-korean-business': 'website-cost',
  'wordpress-to-nextjs-korean-business-migration': 'website-cost',
  'shopify-korean-ecommerce': 'website-cost',
  'pwa-vs-native-app-korean-smb': 'website-cost',
  'app-store-submission-korean-business-guide': 'website-cost',
  'korean-business-website-guide-2026': 'website-cost',
  'why-anthropic-chose-aws': 'website-cost',

  // kakaotalk-marketing
  'kakaotalk-channel-us-korean-business': 'kakaotalk-marketing',
  'kakaotalk-account-without-korean-phone-2026': 'kakaotalk-marketing',
  'instagram-vs-website-korean-business': 'kakaotalk-marketing',
  'korean-business-social-media-marketing-nj-2026': 'kakaotalk-marketing',
  'google-business-profile-korean-business-optimization': 'kakaotalk-marketing',
  'google-business-profile-korean-american-dental-checklist-2026': 'clinic-marketing',
  'multilingual-clinic-website-foreign-patients-2026': 'clinic-marketing',
  'clinic-geo-chatgpt-google-ai-overviews-2026': 'clinic-marketing',
  'clinic-website-hipaa-contact-form-2026': 'clinic-marketing',
  'clinic-website-ada-accessibility-lawsuit-fixes-2026': 'clinic-marketing',
  'google-ads-conversion-tracking-clinic-calls-bookings-2026': 'clinic-marketing',
  'clinic-website-mobile-speed-core-web-vitals-2026': 'clinic-marketing',
  'korean-language-page-us-clinic-website-hreflang-2026': 'clinic-marketing',
  'google-ads-korean-business': 'kakaotalk-marketing',
  'google-ads-vs-meta-ads-korean-business-2026': 'kakaotalk-marketing',

  // professional-services
  'korean-dental-practice-website-guide': 'clinic-marketing',
  'korean-medical-clinic-online-booking-system-guide': 'clinic-marketing',
  // 2026-11-06 — Seoul Choice Dental launch case study (clinic in Seoul, Korea)
  'seoul-dental-clinic-website-case-study': 'clinic-marketing',
  'dental-website-redesign-cost-timeline-quote-checklist-2026': 'clinic-marketing',
  // 2026-11-13 — TopSkin Clinic Med Spa launch case study (Duluth, Georgia)
  'med-spa-website-case-study-duluth-ga': 'clinic-marketing',
  'korean-law-firm-website-guide': 'professional-services',
  'korean-real-estate-agent-website': 'professional-services',
  'korean-insurance-financial-services-website': 'professional-services',
  'korean-tutoring-sat-prep-website': 'professional-services',
  'korean-church-website-guide': 'professional-services',

  // 2026-05-10 batch
  'kakaotalk-channel-vs-instagram-korean-business': 'kakaotalk-marketing',
  'toast-vs-square-korean-restaurant': 'restaurant-marketing',
  'chatgpt-search-korean-restaurant-visibility': 'restaurant-marketing',
  'squarespace-vs-wix-vs-nextjs-korean-business': 'website-cost',
  'starting-korean-business-america-2026': 'professional-services',

  // 2026-05-11 batch (recent additions before this one)
  'kakaotalk-channel-automation-korean-restaurants': 'kakaotalk-marketing',
  'doordash-vs-ubereats-vs-own-app-korean-restaurant': 'restaurant-marketing',
  'korean-restaurant-marketing-annandale-va': 'restaurant-marketing',
  // ai-search-korean-business-owner-survival-guide-2026 moved to ai-services below

  // 2026-05-12 — 10000X impressions push (6 new bilingual posts)
  'kakaotalk-advertising-agency-usa-guide-2026': 'kakaotalk-marketing',
  'kakaotalk-second-account-one-phone-2026': 'kakaotalk-marketing',
  'kakaotalk-foreigner-registration-number-verification-2026': 'kakaotalk-marketing',
  'kakaotalk-business-channel-cost-documents-2026': 'kakaotalk-marketing',
  'korean-salon-spa-local-seo-new-jersey-2026': 'beauty-wellness',
  'google-business-profile-multi-location-korean-franchise-2026': 'kakaotalk-marketing',
  'yelp-optimization-korean-restaurant-no-ads-2026': 'restaurant-marketing',
  'korean-bakery-cafe-website-essentials-2026': 'restaurant-marketing',
  'korean-food-truck-catering-website-guide-2026': 'restaurant-marketing',

  // 2026-05-13 — AI services cluster (5 new posts + 2 pre-existing moved here)
  'patient-data-chatgpt-hipaa-baa-korea-privacy-law-2027': 'ai-services',
  'chatgpt-ads-cost-how-to-start-clinics-2026': 'ai-services',
  'ai-in-clinics-what-to-use-and-avoid-2026': 'ai-services',
  'what-ai-consulting-includes-advice-vs-build-2026': 'ai-services',
  'first-ai-task-at-work-small-pilot-stop-criteria-2026': 'ai-services',
  'ai-voucher-korea-how-to-prepare-clinics-smes-2026': 'ai-services',
  'questions-to-ask-ai-consultant-before-contract-2026': 'ai-services',
  'how-to-get-more-new-dental-patients-2027': 'clinic-marketing',
  'dental-clinic-marketing-cost-per-month-2027': 'clinic-marketing',
  'korean-marketing-agency-usa-how-to-choose-2027': 'switching-vendor',
  'foreign-patients-korea-us-patients-clinic-website-2027': 'clinic-marketing',
  'why-chatgpt-does-not-mention-your-business-2026': 'ai-services',
  'chatgpt-traffic-ga4-ai-assistant-channel-2026': 'ai-services',
  'ai-consulting-korean-small-business-decision-guide-2026': 'ai-services',
  'chatgpt-for-korean-restaurant-owners-2026': 'ai-services',
  'ai-bilingual-customer-service-korean-business-2026': 'ai-services',
  'ai-photography-korean-small-business-2026': 'ai-services',
  'ai-google-review-response-korean-business-2026': 'ai-services',
  // moved from bilingual-seo (stronger fit in ai-services)
  'google-ai-overviews-korean-business-citation-2026': 'ai-services',
  'ai-search-korean-business-owner-survival-guide-2026': 'ai-services',

  // 2026-05-13 — 2 new case studies (analytics showed 3.7x engagement on case studies)

  // backfill — previously unmapped existing posts (restored internal linking)
  'korean-bbq-restaurant-website-marketing-2026': 'restaurant-marketing',
  'tiktok-shop-korean-smb-us-2026': 'kakaotalk-marketing',
  'korean-immigration-law-firm-website-seo-2026': 'professional-services',

  // 2026-06-13 — GSC-gap batch (Atlanta metro, Korean SEO, KakaoTalk ROI, Bergen County)
  'korean-business-marketing-atlanta-johns-creek-suwanee-2026': 'bilingual-seo',
  'korean-seo-guide-american-businesses-2026': 'bilingual-seo',
  'kakaotalk-advertising-cost-roi-korean-business-2026': 'kakaotalk-marketing',
  'korean-business-local-seo-englewood-bergen-county-nj-2026': 'bilingual-seo',
  'korean-american-business-by-state-2026': 'bilingual-seo',
  'korean-web-design-california-2026': 'bilingual-seo',
  'korean-web-design-new-york-2026': 'bilingual-seo',
  'korean-web-design-new-jersey-2026': 'bilingual-seo',

  // 2026-06-27 — "why owners fire their web agency" pain batch (10 posts)
  'do-you-own-your-website-domain-hostage-2026': 'switching-vendor',
  'web-designer-ghosted-take-back-website-2026': 'switching-vendor',
  'website-maintenance-fee-what-it-covers-2026': 'switching-vendor',
  'google-ads-agency-wasting-budget-signs-2026': 'switching-vendor',
  'small-business-marketing-dashboard-flying-blind-2026': 'switching-vendor',
  'outdated-slow-website-losing-customers-2026': 'switching-vendor',
  'korean-business-web-vendor-red-flags-2026': 'switching-vendor',
  'website-no-traffic-not-showing-google-2026': 'bilingual-seo',
  'toast-clover-pos-analytics-goldmine-2026': 'restaurant-marketing',
  'ai-tools-korean-small-business-catch-up-2026': 'ai-services',

  // 2026-07-15 — "새로 시작하는 한인 사장님" market-entry batch (5 posts)
  'shopify-korean-product-sellers-why-start-2026': 'website-cost',
  'b2b-company-website-korean-business-credibility-2026': 'website-cost',
  'why-start-website-right-first-time-lock-in-2026': 'switching-vendor',
  'buy-domain-in-your-own-name-korean-business-2026': 'switching-vendor',
  'website-redesign-301-redirect-checklist-keep-rankings-2026': 'switching-vendor',
  'florist-online-ordering-korean-flower-shop-2026': 'bilingual-seo',

  // 2026-07-15 — flagship case study (Vito's Pizza, Alpharetta GA)
  'website-drives-revenue-pizza-catering-case-study-2026': 'restaurant-marketing',

  // 2026-07-18 — AWS cloud infrastructure consulting (Dallas–Fort Worth, TX)
  'aws-cloud-consulting-korean-business-dallas-2026': 'website-cost',

  // 2026-07-16/17 backfill — Chicago F&B ordering/POS/reviews + app development hiring guide
  'korean-restaurant-chicago-online-ordering-pos-reviews-2026': 'restaurant-marketing',
  'korean-app-development-hire-guide-2026': 'website-cost',

  // 2026-07-19 — B2B wholesale RFQ/search-lead generation (LA Fashion District)
  'b2b-wholesale-quote-leads-seo-los-angeles-korean-2026': 'website-cost',

  // 2026-07-20 — Korea-to-US import customs/duty/FDA guide for product sellers (Seattle)
  'korean-import-customs-fda-ecommerce-seattle-2026': 'website-cost',

  // 2026-07-21 — Pilates/fitness studio booking + no-show prevention (Seattle, WA)
  'pilates-fitness-studio-booking-noshow-seattle-2026': 'beauty-wellness',

  // 2026-07-24 — AWS network security for multi-location F&B/retail (Atlanta metro)
  'aws-network-security-multi-location-korean-restaurant-atlanta-2026': 'website-cost',

  // 2026-07-25 — custom internal operations app (staff scheduling + inventory), Houston TX
  'custom-internal-operations-app-korean-business-houston-2026': 'website-cost',

  // 2026-07-27 — SAT/academy trial-class booking + no-show deposit + Google Maps (Irvine/OC, CA)
  'korean-sat-academy-booking-noshow-irvine-2026': 'professional-services',

  // 2026-07-28 — E-commerce payments & sales tax nexus for Bay Area Korean sellers
  'korean-ecommerce-payments-sales-tax-nexus-bay-area-2026': 'website-cost',

  // 2026-08-01 — AWS cloud infrastructure consulting, multi-location angle (Seattle–Bellevue, WA)
  'aws-cloud-consulting-korean-multi-location-business-seattle-2026': 'website-cost',

  // 2026-08-02 — F&B catering as a distinct system (Denver–Aurora, CO)
  'korean-restaurant-catering-denver-aurora-2026': 'restaurant-marketing',

  // 2026-08-06 — B2B manufacturing/auto-parts RFQ lead capture (Georgia automotive corridor)
  'b2b-manufacturing-supplier-website-rfq-leads-georgia-2026': 'website-cost',

  // 2026-08-07 — fulfillment decision guide (3PL vs Amazon FBA vs self-fulfillment)
  'ecommerce-fulfillment-3pl-vs-amazon-fba-korean-sellers-2026': 'website-cost',

  // 2026-08-11 — Korea sourcing → US resale (customs, multi-state tax, 3PL/FBA fulfillment)
  'korea-sourcing-us-ecommerce-customs-tax-fulfillment-2026': 'website-cost',

  // 2026-08-13 — AWS/CMMC compliance for Korean-American govcon IT subcontractors (Northern Virginia)
  'aws-cmmc-security-korean-government-contractor-virginia-2026': 'website-cost',

  // 2026-08-15 — membership/loyalty app for multi-location Korean-American
  // beauty & fitness businesses (Charlotte, NC)
  'korean-beauty-fitness-membership-app-charlotte-2026': 'website-cost',

  // 2026-08-16 — HIPAA-compliant AWS infrastructure for Korean medical/dental practices (Atlanta-Duluth)
  'aws-hipaa-cloud-korean-medical-dental-atlanta-2026': 'clinic-marketing',

  // 2026-08-17 — Houston F&B: online ordering, POS (Square/Toast/Clover), catering, reviews
  'korean-restaurant-houston-pos-catering-reviews-2026': 'restaurant-marketing',

  // 2026-08-18 — real estate showing scheduling + no-show prevention + Google Maps
  // (Austin metro, tied to Samsung Taylor semiconductor relocation wave)
  'korean-real-estate-agent-showing-booking-noshow-austin-2026': 'professional-services',
  // 2026-08-19 — native iOS ordering + loyalty app for a Korean grocery/specialty
  // market vs. PWA/web-only, plus Apple Developer account ownership (San Diego, CA)
  'korean-grocery-market-ios-app-loyalty-ordering-san-diego-2026': 'website-cost',
  // 2026-08-20 — B2B trading/export companies in Miami-Doral selling into Latin
  // America through PortMiami: English-first site trust + RFQ lead capture
  'b2b-trading-export-website-rfq-leads-miami-korean-2026': 'website-cost',
  // 2026-08-26 — custom iOS app (Apple App Store) for multi-location Korean dry cleaning chains (DFW)
  'korean-dry-cleaning-laundry-ios-app-multi-location-dallas-2026': 'website-cost',
  // 2026-08-30 — room-based booking app (BBQ tables + karaoke rooms) for
  // tourist-driven Korean businesses in Las Vegas (Spring Mountain Rd)
  'korean-bbq-karaoke-booking-app-las-vegas-2026': 'website-cost',
  // 2026-09-10 — AWS disaster recovery / business continuity for multi-location businesses (Minneapolis–St. Paul)
  'aws-disaster-recovery-korean-multi-location-business-minneapolis-2026': 'website-cost',
  // 2026-09-11 — B2B logistics: freight forwarding & customs brokerage website (Dallas–Fort Worth inland port)
  'b2b-freight-forwarding-customs-broker-website-dallas-2026': 'website-cost',
  // 2026-09-13 — cart abandonment automation + trust signals for Shopify sellers (Nashville, TN)
  'shopify-cart-abandonment-trust-badges-korean-sellers-nashville-2026': 'website-cost',
  // 2026-09-15 — AWS Auto Scaling + CDN for e-commerce/retail traffic spikes (Raleigh–Durham, NC)
  'aws-auto-scaling-cdn-traffic-spike-korean-ecommerce-raleigh-2026': 'website-cost',
  // 2026-09-16 — custom iOS/Android app for a Korean taekwondo/martial arts academy (Sacramento metro)
  'korean-taekwondo-academy-app-sacramento-2026': 'website-cost',
  // 2026-09-17 — E-commerce returns/exchange policy + compliant review management
  // (Shopify/Amazon/Etsy), San Antonio / South Texas
  'ecommerce-returns-reviews-trust-korean-sellers-san-antonio-2026': 'website-cost',
  // 2026-09-18 — custom iOS app (photo-based repair updates + in-app estimate
  // approval) for Korean-American auto repair / auto body shops (Philadelphia, PA)
  'korean-auto-repair-shop-ios-app-philadelphia-2026': 'website-cost',
  // 2026-09-21 — AWS cloud cost optimization for Korean-American tech/e-commerce businesses (Austin, TX)
  'aws-cost-optimization-korean-business-austin-2026': 'website-cost',
  // 2026-09-25 — B2B online catalog gap for Korean trading/distribution companies (Chicago metro)
  'b2b-trading-distributor-online-catalog-chicago-2026': 'website-cost',
  // 2026-09-26 — B2B vendor-onboarding trust (big-retailer supplier vetting), Chicago trading/wholesale
  'b2b-vendor-onboarding-website-chicago-korean-trading-2026': 'website-cost',
  // 2026-09-27 — E-commerce: email/SMS retention automation for Korean product sellers (San Diego, CA)
  'korean-ecommerce-email-sms-retention-san-diego-2026': 'website-cost',
  // 2026-09-30 — B2B/wholesale trade-show lead follow-up gap (Las Vegas trade-show capital)
  'b2b-trade-show-wholesale-website-leads-las-vegas-2026': 'website-cost',
  // 2026-10-04 — B2B wholesale/import distributor credit-application + reorder portal (Memphis, TN)
  'korean-wholesale-distributor-credit-application-reorder-portal-memphis-2026': 'website-cost',
  '3pl-customer-portal-features-shippers-want-2026': 'website-cost',
  // 2026-10-07 — custom mobile order-entry app for wholesale/trading field sales reps (Phoenix, AZ)
  'b2b-wholesale-sales-rep-order-app-phoenix-2026': 'website-cost',
  // 2026-10-16 — B2B email deliverability / domain trust (SPF, DKIM, DMARC) for Korean-American
  // wholesale, import, and trading companies (Chicago — Albany Park / Lincolnwood / Niles)
  'b2b-email-deliverability-domain-trust-korean-wholesale-chicago-2026': 'website-cost',
  // 2026-12-04 — Korea-based B2B exporters: English site RFQ / MOQ / certification pages
  'korean-b2b-english-website-rfq-moq-certification-2026': 'website-cost',
  // 2026-12-05 — Korean apparel / kidswear brands: Shopify vs Amazon vs wholesale (Faire)
  'korean-apparel-kids-brand-us-shopify-amazon-wholesale-2026': 'website-cost',
  'kids-product-cpsia-cpc-website-display-2026': 'website-cost',
  'medical-device-company-us-website-fda-510k-2026': 'website-cost',
}
