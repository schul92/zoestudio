import fs from 'fs'
import path from 'path'

/**
 * Cover picture of a blog post, the same one for the list, the article, og:image and the schema.
 * Order: rendered cover on disk (scripts/blog/covers) → the post's own `image` → older .png on disk → /api/og text card.
 * Server only: reads public/blog once, at build time.
 */
const FILES: Set<string> = (() => {
  try {
    return new Set(fs.readdirSync(path.join(process.cwd(), 'public', 'blog')))
  } catch {
    return new Set<string>()
  }
})()

export type BlogCover = { src: string; width: number; height: number; generated: boolean }

export function blogCover(post: { slug: string; image?: string; title: { en: string } }): BlogCover {
  const file = [`${post.slug}.jpg`, post.image?.replace('/blog/', ''), `${post.slug}.png`].find((f) => f && (FILES.has(f) || f.includes('/')))
  if (file) {
    const card = file.endsWith('/og.jpg')
    return { src: `/blog/${file}`, width: card ? 1200 : 1376, height: card ? 630 : 768, generated: false }
  }
  return { src: `/api/og?title=${encodeURIComponent(post.title.en.slice(0, 60))}&subtitle=Zoe+Lumos+%C2%B7+Korean+Web+%26+SEO`, width: 1200, height: 630, generated: true }
}
