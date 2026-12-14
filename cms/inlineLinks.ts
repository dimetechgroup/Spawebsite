/**
 * Links inside CMS text, written the Markdown way: `[see our pricing](/pricing)`.
 * Lets an editor put a link in an FAQ answer from Cockpit without a developer.
 *
 * Only site paths (`/pricing`) and http(s) URLs become links; anything else,
 * such as `javascript:`, stays as the plain text the editor typed.
 */
export type TextPart = string | { text: string; href: string }

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g
const SAFE_HREF = /^(\/(?!\/)|https?:\/\/)/

export const splitLinks = (text: string): TextPart[] => {
  const parts: TextPart[] = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    const [whole, label, href] = m
    if (!SAFE_HREF.test(href)) continue
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push({ text: label, href })
    last = m.index + whole.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}
