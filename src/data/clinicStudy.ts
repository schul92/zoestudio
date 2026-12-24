import raw from '../../public/research/korean-dental-websites-2026.json'

/** Our own check of Korean dental websites (scripts/seo/clinic-study). Every page reads its numbers from here. */
export const clinicStudy = raw
export const CLINIC_STUDY_PATH = '/korean-dental-website-study-2026'

/** Percent of the sample, e.g. pct('https') → 48.2 */
export const pct = (id: string): number => {
  const r = raw.results.find((x) => x.id === id)
  if (!r) throw new Error(`clinicStudy: unknown result "${id}"`)
  return r.percent
}
/** Rounded percent for running text. */
export const rnd = (id: string) => Math.round(pct(id))
export const rndNot = (id: string) => Math.round(100 - pct(id))
