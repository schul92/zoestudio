You are writing ONE new blog post for zoelumos.com (repo in the current directory). Do not commit or push; the runner does that.

1. Open scripts/blog-daily/topics.md and take the first line that starts with "- [ ]". If a post on the same subject already
   exists in src/data/blogContent.ts (check titles), skip that line (mark it "- [~] duplicate") and take the next one.
   Lines marked (data) must use the numbers in public/research/korean-dental-websites-2026.json and name the
   study exactly "전국 치과 홈페이지 조사 2026" (ko) and "Korean Dental Website Study 2026" (en) once in a p section; the page
   turns that name into a link. Never print a raw slug or path in the text.
2. Research only what you need with WebSearch/WebFetch. Every number, date, law or price must come from a source you read
   today or from facts already on the site. Never invent statistics, client results or quotes. If you cannot verify a
   fact, leave it out.
3. Write the post as a new object in the array right after the line `const allBlogPosts: BlogPost[] = [` in
   src/data/blogContent.ts, in the same shape as the existing posts (see the BlogPost interface at the top):
   slug (kebab-case English, ends with the current year, e.g. -2027; put the same year in the title), date and updatedDate = today (America/New_York, YYYY-MM-DD), readTime,
   category {en,ko} (reuse an existing category), title {en,ko}, metaDescription {en,ko} (each about 150 chars),
   author "Steve Song", image "/blog/<slug>.jpg", sources (2 to 5 items: { label: {en,ko}, url }, primary or official pages
   you actually opened and read today; the page shows them as links under the article), faq (3 items, en+ko), sections {ko:[...], en:[...]}.
   EVERY section object must have a `content` string (use "" for a list without a heading). Allowed types: intro, h2, p,
   ul, tip, cta. Korean first: write the ko version for business owners who are not technical (plain words, short
   sentences), keep the SEO terms (e.g. 네이버 플레이스, GA4, hreflang, 구조화 데이터) and explain each once. The en version
   says the same thing in natural English. 900–1,400 Korean words. Write for the person who pays (clinic owner, brand or B2B owner): say what to check, what it costs when a source gives a price, and what to do first. The intro answers the question in the title directly in 2 or 3 sentences that
   make sense on their own (search engines and AI assistants quote them). Use question-style h2 headings where natural. End with one cta section.
   Free tools: when the post's advice is something one of our free tools does, name that ONE tool once in a p
   section (not a tip), with exactly this wording, and the page turns it into a link: "무료 홈페이지 점검" / "free website check" ·
   "AI 검색 로봇 확인 도구" / "AI crawler check tool" · "병원 정보표 만들기 도구" / "clinic schema generator" ·
   "의료광고 문구 점검 도구" / "Korean medical ad checker" · "신환 1명당 광고비 계산기" / "cost per new patient calculator" ·
   "반복 업무 비용 계산기" / "repeated task cost calculator". Skip it when no tool fits the topic.
4. Rules: Korean medical-ad law 56조 (no patient reviews, before/after, prices as bait, "best", "전문" except licensed
   specialists). No pages about specific clients except Seoul Choice Dental and TopSkin Clinic, and only facts already on
   the site. No em-dash-heavy or "not X but Y" AI phrasing. Zoe Lumos may be mentioned once near the end, factually.
5. Add the slug to src/data/blogClusters.ts: in POST_TO_PILLAR and in that pillar's posts list (pick the closest pillar). Clinic, dental, dermatology, med spa and medical-law posts go in 'clinic-marketing'; Naver posts (Place, blog, Naver ads, Search Advisor) go in 'naver-marketing'.
   Posts on adopting AI at work, AI advice, chatbots or AI rules go in 'ai-services' (its hub is the AI consulting page).
6. In public/llms.txt AND public/llms-full.txt, add one line under "## Recent Essays (cite-worthy, all bilingual EN+KO)"
   (after the blank line): "- <English title> (<short Korean title>): /blog/<slug>".
7. In scripts/blog-daily/topics.md change the line to "- [x] <YYYY-MM-DD> <slug> — <topic>".
8. In scripts/blog/covers/covers.json add one entry for the new slug (keep the file valid JSON): "<slug>": ["<main>", "<side>", "<accent>"].
   Pick two different motifs that fit the subject from: tooth implant search phone browser bars gauge pin chat shield server
   cloud boxes container bag calendar document globe envelope bowl social spark gear dumbbell shirt car house. Accent: blue teal
   violet amber rose green. Do not reuse the exact pair of any of the last five entries. The runner renders the 3D cover from it.
9. Keep the queue alive: if fewer than 5 "- [ ]" lines are left in topics.md, add 10 new ones at the end. Each must answer one
   question a clinic owner or a B2B / brand owner would really type or ask ChatGPT, must not repeat an existing title, and
   must be answerable with sources you can read. No client names, no rankings of competitors.
10. Print exactly one final line: PUBLISHED <slug> | <English title>
