'use client'

import { SITE_CHECK } from '@/data/siteCheck'

/** Address box. On the home page it is a plain GET form to /audit, so it works before any script has loaded. */
export default function CheckForm({ locale, value, onChange, onSubmit, busy = false, id }: {
  locale: 'en' | 'ko'
  id: string
  value?: string
  onChange?: (v: string) => void
  onSubmit?: () => void
  busy?: boolean
}) {
  const t = SITE_CHECK[locale]
  return (
    <form action={`${locale === 'ko' ? '/ko' : ''}/audit`} method="get" role="search" onSubmit={onSubmit ? (e) => { e.preventDefault(); onSubmit() } : undefined} className="sc-form">
      <label htmlFor={id} className="sr-only">{t.input}</label>
      <input
        id={id} name="u" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} required maxLength={300}
        placeholder={t.placeholder} {...(onChange ? { value: value ?? '', onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value) } : {})}
        className="zl-field"
      />
      <button type="submit" disabled={busy} className="btn-ink justify-center whitespace-nowrap disabled:opacity-60">{busy ? t.running : t.run}{!busy && <span className="arrow">→</span>}</button>
    </form>
  )
}
