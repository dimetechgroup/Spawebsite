import React from 'react'
import { Link } from 'react-router-dom'
import Seo from './Seo'
import { legalRoutes, routeMetaFor } from '@/seo/routes'

/** Where privacy requests and legal notices go. The inbox the contact form already emails. */
export const LEGAL_EMAIL = 'sales@dimetechgroup.com'
export const LEGAL_ENTITY = 'Dimetech Group Ltd'
export const LEGAL_ADDRESS = 'Karen Office Park, Karen, Nairobi 00502, Kenya'

export interface LegalSection {
  /** Anchor id, so a section can be linked to directly (e.g. /privacy#your-rights). */
  id: string
  title: string
  body: React.ReactNode
}

interface LegalPageProps {
  path: string
  eyebrow: string
  heading: string
  intro: React.ReactNode
  sections: LegalSection[]
}

const formatDate = (iso?: string) =>
  iso
    ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
      })
    : ''

/**
 * Shared layout for the Privacy Policy and Terms of Service. The "last updated"
 * date is the route's lastmod in seo/routes.ts, so the date on the page and the
 * one in sitemap.xml cannot disagree: bump it there whenever the text changes.
 */
const LegalPage: React.FC<LegalPageProps> = ({ path, eyebrow, heading, intro, sections }) => {
  const updated = formatDate(routeMetaFor(path)?.lastmod)
  const otherDocs = legalRoutes().filter(route => route.path !== path)

  return (
    <div className='bg-[#FDFAF6] min-h-screen'>
      <Seo path={path} />

      <header className='bg-[#0d1f0d] text-white'>
        <div className='container mx-auto px-4 md:px-8 pt-32 pb-16 md:pt-40 md:pb-20 max-w-5xl'>
          <p className='text-[11px] font-black uppercase tracking-[0.4em] text-[#F7A300] mb-5'>
            {eyebrow}
          </p>
          <h1
            className='text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-6'
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            {heading}
          </h1>
          {updated && (
            <p className='text-sm text-white/60'>
              Last updated: <time dateTime={routeMetaFor(path)?.lastmod}>{updated}</time>
            </p>
          )}
        </div>
      </header>

      <div className='container mx-auto px-4 md:px-8 py-14 md:py-20 max-w-5xl'>
        <div className='grid lg:grid-cols-[220px_1fr] gap-10 lg:gap-14'>
          <nav aria-label='On this page' className='lg:sticky lg:top-28 self-start'>
            <p className='text-[11px] font-black uppercase tracking-widest text-gray-400 mb-4'>
              On this page
            </p>
            <ol className='space-y-2.5 text-sm'>
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className='text-gray-600 hover:text-[#207D40] transition-colors leading-snug block'
                  >
                    {i + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className='legal-prose text-[15px] leading-[1.8] text-gray-700 min-w-0'>
            <div className='text-base text-gray-800 mb-12'>{intro}</div>

            {sections.map((section, i) => (
              <section key={section.id} id={section.id} className='scroll-mt-28 mb-12'>
                <h2
                  className='text-2xl font-bold text-[#0d1f0d] mb-4'
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                >
                  {i + 1}. {section.title}
                </h2>
                {section.body}
              </section>
            ))}

            {otherDocs.length > 0 && (
              <p className='border-t border-gray-200 pt-8 text-sm text-gray-500'>
                See also:{' '}
                {otherDocs.map((route, i) => (
                  <React.Fragment key={route.path}>
                    {i > 0 && ', '}
                    <Link to={route.path}>{route.legalLabel}</Link>
                  </React.Fragment>
                ))}
                .
              </p>
            )}
          </article>
        </div>
      </div>

      <style>{`
        .legal-prose p { margin-bottom: 1rem; }
        .legal-prose h3 { font-weight: 700; color: #0d1f0d; margin: 1.5rem 0 0.5rem; }
        .legal-prose ul { list-style: disc; padding-left: 1.25rem; margin-bottom: 1rem; }
        .legal-prose li { margin-bottom: 0.4rem; }
        .legal-prose a { color: #207D40; text-decoration: underline; text-underline-offset: 2px; overflow-wrap: anywhere; }
        .legal-prose strong { color: #0d1f0d; }
      `}</style>
    </div>
  )
}

export default LegalPage
