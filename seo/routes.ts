import type { Article } from '@/types'

/**
 * Canonical origin. MUST match the host that public/.htaccess 301-redirects to,
 * otherwise ranking signals split across two hostnames.
 */
export const SITE_URL = 'https://myspa.co.ke'

export const SITE_NAME = 'MySpa'
export const DEFAULT_OG_IMAGE = '/images/Dashboard.png'

export interface RouteMeta {
  path: string
  title: string
  description: string
  /** Root-relative or absolute; absolutised for og:image / twitter:image. */
  ogImage: string
  ogType: 'website' | 'article'
  /** Sitemap priority. */
  priority: number
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly'
  /** ISO date for <lastmod>. */
  lastmod?: string
  noindex?: boolean
  /** Excluded from sitemap.xml when false. */
  inSitemap?: boolean
  /** Label used by the Navbar when present. */
  navLabel?: string
  /** Also listed in the Footer "Explore" column. */
  inFooter?: boolean
  /** Listed in the Footer's legal links under this label. */
  legalLabel?: string
}

/**
 * The non-article routes, in Navbar display order.
 * Titles stay under ~60 chars and descriptions land in the 140–160 range so
 * Google is unlikely to truncate or rewrite them.
 */
export const staticRoutes: RouteMeta[] = [
  {
    path: '/',
    title: 'Spa and Salon Management Software in Kenya | MySpa',
    description:
      'MySpa is spa management software built for Kenyan spas and salons. Bookings, POS, commissions, inventory and accounting in one system. Book a free demo.',
    ogImage: '/images/Dashboard.png',
    ogType: 'website',
    priority: 1.0,
    changefreq: 'weekly',
    navLabel: 'Home',
    inFooter: true
  },
  {
    path: '/features',
    title: 'Spa Management System Features & Modules | MySpa',
    description:
      'Every MySpa module in one place: appointment scheduling, spa POS, customer management, inventory, payroll, accounting and real-time reports.',
    ogImage: '/images/modules.png',
    ogType: 'website',
    priority: 0.9,
    changefreq: 'monthly',
    navLabel: 'Features',
    inFooter: true
  },
  {
    path: '/pricing',
    title: 'Spa Software Pricing in Kenya from KES 3,000/mo | MySpa',
    description:
      'MySpa spa management software pricing in Kenya: three plans from KES 3,000 per month with a 14-day free trial and no credit card required.',
    ogImage: '/images/Dashboard.png',
    ogType: 'website',
    priority: 0.9,
    changefreq: 'monthly',
    navLabel: 'Pricing',
    inFooter: true
  },
  {
    path: '/faq',
    title: 'Spa Software FAQs: Booking, Pricing & Setup | MySpa',
    description:
      'Answers to common questions about MySpa spa management software: how booking works, pricing, onboarding, data security and multi-branch support.',
    ogImage: '/images/Dashboard.png',
    ogType: 'website',
    priority: 0.8,
    changefreq: 'monthly',
    navLabel: 'FAQ',
    inFooter: true
  },
  {
    path: '/insights',
    title: 'Spa Management Guides & Insights | MySpa Blog',
    description:
      'Practical guides on running a spa: cutting no-shows, managing inventory, tracking the metrics that matter and scaling a multi-branch spa business.',
    ogImage: '/images/Dash.png',
    ogType: 'website',
    priority: 0.8,
    changefreq: 'weekly',
    navLabel: 'Insights',
    inFooter: true
  },
  {
    path: '/contact',
    title: 'Contact MySpa: Spa Software Support in Nairobi',
    description:
      'Talk to the MySpa team in Nairobi about spa and salon management software. Request a demo, ask about pricing, or get help with onboarding.',
    ogImage: '/images/Dashboard.png',
    ogType: 'website',
    priority: 0.7,
    changefreq: 'yearly',
    navLabel: 'Contact Us',
    inFooter: true
  },
  {
    path: '/about',
    title: 'About MySpa: Spa Software Built in Kenya',
    description:
      'MySpa is built by Dimetech Group, an ERP team with over a decade of delivery experience across Africa, serving spas from Nairobi and beyond.',
    ogImage: '/images/DSC06620.jpg',
    ogType: 'website',
    priority: 0.6,
    changefreq: 'yearly',
    navLabel: 'About Us',
    inFooter: true
  },
  // Legal pages. lastmod doubles as the "Last updated" date shown on the page,
  // so bump it whenever the policy text changes.
  {
    path: '/privacy',
    title: 'Privacy Policy | MySpa',
    description:
      'How MySpa and Dimetech Group collect, use and protect personal data on myspa.co.ke and in the MySpa software, and your rights under Kenyan law.',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    priority: 0.3,
    changefreq: 'yearly',
    lastmod: '2026-11-24',
    legalLabel: 'Privacy Policy'
  },
  {
    path: '/terms',
    title: 'Terms of Service | MySpa',
    description:
      'The terms for using the MySpa website and spa management software: subscriptions, free trial, payment, your data, acceptable use and liability.',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    priority: 0.3,
    changefreq: 'yearly',
    lastmod: '2026-11-24',
    legalLabel: 'Terms of Service'
  },
  {
    path: '/404',
    title: 'Page Not Found | MySpa',
    description:
      'The page you are looking for does not exist. Browse MySpa spa management software features, pricing and guides instead.',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    priority: 0,
    changefreq: 'yearly',
    noindex: true,
    inSitemap: false
  }
]

/** The route metadata for one article: its title, description and share image. */
export const articleRouteMeta = (article: Article): RouteMeta => ({
  path: `/insights/${article.slug}`,
  title: article.metaTitle ?? article.title,
  description: article.metaDescription ?? article.intro.slice(0, 155),
  ogImage: article.image,
  ogType: 'article',
  priority: 0.6,
  changefreq: 'yearly',
  lastmod: article.dateModified
})

/** Every route, for the prerender and sitemap. Articles come from the CMS. */
export const allRoutes = (articles: Article[] = []): RouteMeta[] => [
  ...staticRoutes,
  ...articles.map(articleRouteMeta)
]

/** Navbar entries, in declaration order. */
export const navRoutes = (): RouteMeta[] =>
  staticRoutes.filter(route => Boolean(route.navLabel))

/** Footer "Explore" entries. */
export const footerRoutes = (): RouteMeta[] =>
  staticRoutes.filter(route => route.inFooter)

/** Footer legal links (Privacy Policy, Terms of Service). */
export const legalRoutes = (): RouteMeta[] =>
  staticRoutes.filter(route => Boolean(route.legalLabel))

/** Turns a root-relative path into an absolute URL on the canonical origin. */
export const absoluteUrl = (path: string): string => {
  if (/^https?:\/\//.test(path)) return path
  const clean = path.startsWith('/') ? path : `/${path}`
  // Canonicals are trailing-slash-free everywhere except the root.
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean.replace(/\/$/, '')}`
}

/** Metadata for a static route. Article pages pass theirs to <Seo> directly. */
export const routeMetaFor = (path: string): RouteMeta | undefined =>
  staticRoutes.find(route => route.path === path)
