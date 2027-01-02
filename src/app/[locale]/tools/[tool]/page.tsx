import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ToolShell from '@/components/tools/ToolShell'
import AdChecker from '@/components/tools/AdChecker'
import CrawlerCheck from '@/components/tools/CrawlerCheck'
import SchemaMaker from '@/components/tools/SchemaMaker'
import { PatientCost, TaskCost } from '@/components/tools/Calculators'
import { TOOL, TOOL_SLUGS } from '@/data/tools'
import { ogImage } from '@/lib/og'
import { SITE_URL } from '@/lib/siteUrl'

export const dynamicParams = false
export function generateStaticParams() {
  return ['en', 'ko'].flatMap((locale) => Object.keys(TOOL_SLUGS).map((tool) => ({ locale, tool })))
}

export async function generateMetadata({ params }: { params: { locale: string; tool: string } }): Promise<Metadata> {
  const id = TOOL_SLUGS[params.tool]
  if (!id) return {}
  const ko = params.locale === 'ko', t = TOOL[id][ko ? 'ko' : 'en'], path = TOOL[id].path
  const url = `${SITE_URL}${ko ? '/ko' : ''}${path}`
  return {
    title: t.title, description: t.description,
    alternates: { canonical: url, languages: { 'x-default': `${SITE_URL}${path}`, en: `${SITE_URL}${path}`, ko: `${SITE_URL}/ko${path}` } },
    openGraph: { images: [ogImage(t.h1!.join(' '), ko ? '무료 도구 · 가입 없이 바로' : 'Free tool · No signup')], title: t.name, description: t.description, url, siteName: 'ZOE LUMOS', locale: ko ? 'ko_KR' : 'en_US', type: 'website' },
  }
}

export default function ToolPage({ params }: { params: { locale: string; tool: string } }) {
  const id = TOOL_SLUGS[params.tool]
  if (!id) notFound()
  const locale = params.locale === 'ko' ? 'ko' : 'en'
  return (
    <ToolShell locale={locale} id={id}>
      {id === 'ad' && <AdChecker locale={locale} />}
      {id === 'crawler' && <CrawlerCheck locale={locale} />}
      {id === 'schema' && <SchemaMaker locale={locale} />}
      {id === 'patient' && <PatientCost locale={locale} />}
      {id === 'task' && <TaskCost locale={locale} />}
    </ToolShell>
  )
}
