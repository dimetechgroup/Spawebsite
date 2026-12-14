/**
 * Categories in the contact form's required "What can we help with?" dropdown.
 * public/api/contact.php accepts only these values, so change both together.
 */
export const CONTACT_CATEGORIES = [
  'Book a demo',
  'Pricing inquiry',
  'Technical support',
  'Partnership',
  'Other'
] as const

export type ContactCategory = (typeof CONTACT_CATEGORIES)[number]

/**
 * `?topic=` values that preselect a category, so a CTA can open the form with
 * the right one already chosen. Unknown topics preselect nothing.
 */
export const CONTACT_TOPICS: Record<string, ContactCategory> = {
  demo: 'Book a demo',
  pricing: 'Pricing inquiry'
}

/** Where every "Book a free demo" style button goes: the form with "Book a demo" chosen. */
export const DEMO_CONTACT_PATH = '/contact?topic=demo'
