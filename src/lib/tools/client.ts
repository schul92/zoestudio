'use client'

import { loadDraft, saveDraft } from '@/lib/leadCapture'
import { trackGAEvent } from '@/utils/analytics'

/** Puts a tool's result into the contact form, unless the visitor has typed a message of their own there. */
export function draftToContact(message: string) {
  const d = loadDraft<{ message: string; auto: boolean }>('home_contact')
  if (!d?.message || d.auto) saveDraft('home_contact', { ...(d ?? {}), message, auto: true })
}

const fired = new Set<string>()
/** One analytics event per tool and visit. Only the tool's name is sent, never what was typed. */
export function toolUsed(id: string) {
  if (fired.has(id)) return
  fired.add(id)
  trackGAEvent('tool_use', { category: 'tool', label: id })
}

export type SiteHint = { host: string; url?: string; name?: string | null; phone?: string | null; address?: string | null }
/** The last website this visitor checked, kept in this tab only, so the next tool can start from it. */
export const saveSite = (s: SiteHint) => { try { sessionStorage.setItem('zl_site', JSON.stringify(s)) } catch { /* private mode */ } }
export const lastSite = (): SiteHint | null => { try { return JSON.parse(sessionStorage.getItem('zl_site') || 'null') } catch { return null } }

export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true } catch { return false }
}
