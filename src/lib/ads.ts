/**
 * AdSense display units. An empty slot renders nothing, so a locale without an
 * approved site (EN) or without created units never shows an empty box.
 */
export const ADSENSE_CLIENT = 'ca-pub-3526385510396286'

export const AD_SLOTS: Record<'kr' | 'en', { inArticle: string; articleEnd: string }> = {
  kr: { inArticle: '5252651935', articleEnd: '9613046263' },
  en: { inArticle: '', articleEnd: '' },
}

const MIN_CHARS_BEFORE_AD = 700
const MAX_IN_ARTICLE = 2

/**
 * Split rendered article HTML at H2 boundaries so ads sit only between sections:
 * never above the opening section, never next to the source box, and at least
 * MIN_CHARS_BEFORE_AD of readable text apart.
 */
export function splitForAds(html: string): string[] {
  const sections = html.split(/(?=<h2[\s>])/)
  const parts: string[] = []
  let current = ''
  let seenH2 = 0
  for (const section of sections) {
    const isH2 = /^<h2[\s>]/.test(section)
    const readable = current.replace(/<[^>]+>/g, '').length
    if (isH2 && seenH2 >= 1 && readable >= MIN_CHARS_BEFORE_AD && parts.length < MAX_IN_ARTICLE) {
      parts.push(current)
      current = ''
    }
    if (isH2) seenH2++
    current += section
  }
  parts.push(current)
  return parts
}
