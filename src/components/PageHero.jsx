import { Link, useLocation } from 'react-router-dom'
import { container, pageHero, h1Page, cn } from '../lib/styles'

const SITE = 'https://www.rtosarthi.com'

const glow =
  'pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_85%_at_50%_0%,rgba(147,197,253,0.32),transparent_70%),radial-gradient(ellipse_35%_60%_at_100%_100%,rgba(56,189,248,0.18),transparent_70%),radial-gradient(ellipse_35%_60%_at_0%_100%,rgba(30,64,175,0.55),transparent_70%)]'
const dots =
  'pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_90%_at_50%_50%,black,transparent)]'
const edge =
  'pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-accent-500 to-transparent'

/* ---------- Breadcrumb helpers ---------- */
const ACRONYMS = ['rto', 'puc', 'rc', 'pdf', 'api', 'crm', 'faq', 'ui', 'ai']

const slugToLabel = (slug) =>
  decodeURIComponent(slug)
    .split('-')
    .map((w) =>
      ACRONYMS.includes(w.toLowerCase())
        ? w.toUpperCase()
        : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(' ')

// Custom labels for slugs that need a different display name
const LABELS = {
  'vehicle-details-api': 'Vehicle Details API India',
  'driving-license-verification-api-india': 'Driving License Verification API India',
  'rc-to-mobile-number-api': 'Vehicle RC to Mobile Number API',
  contact: 'Contact Us',
}

function buildCrumbs(pathname, lastLabel) {
  const segments = pathname.split('/').filter(Boolean)
  const crumbs = [{ label: 'Home', to: '/' }]
  segments.forEach((seg, i) => {
    const isLast = i === segments.length - 1
    crumbs.push({
      label: isLast && lastLabel ? lastLabel : LABELS[seg] || slugToLabel(seg),
      to: '/' + segments.slice(0, i + 1).join('/'),
    })
  })
  return crumbs
}

function Breadcrumbs({ crumbs }) {
  // Not shown on the Home page
  if (crumbs.length < 2) return null

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: SITE + (c.to === '/' ? '/' : c.to),
    })),
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs text-brand-100 sm:text-sm">
        {crumbs.map((c, i) => {
          const isLast = i === crumbs.length - 1
          return (
            <li key={c.to} className="flex items-center gap-1.5">
              {i > 0 && (
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5 opacity-60" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M7.21 14.77a.75.75 0 01.02-1.06L11.17 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-white">
                  {c.label}
                </span>
              ) : (
                <Link to={c.to} className="transition-colors hover:text-white hover:underline">
                  {c.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </nav>
  )
}

export default function PageHero({ title, subtitle, children, crumb, hideBreadcrumbs = false }) {
  const { pathname } = useLocation()
  const [head, ...rest] = title.split(' — ')
  // A short tail like "— RTO Sarthi" reads fine on the title line
  const split = rest.join(' — ').length >= 20
  const main = split ? head : title
  const tail = split ? rest.join(' — ') : ''

  return (
    <section className={pageHero}>
      <div className={glow} aria-hidden />
      <div className={dots} aria-hidden />
      <div className={edge} aria-hidden />
      <div className={cn(container, 'relative z-10')}>
        {!hideBreadcrumbs && <Breadcrumbs crumbs={buildCrumbs(pathname, crumb)} />}

        <h1 className={cn(h1Page, 'drop-shadow-[0_2px_12px_rgba(8,30,80,0.35)]')}>
          {main}
          {tail && (
            <span className="mx-auto mt-3 block max-w-2xl font-sans text-base font-normal leading-7 tracking-normal text-brand-100 sm:text-lg">
              {tail}
            </span>
          )}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-brand-100 sm:text-lg">{subtitle}</p>
        )}
        {children && (
          <div className="mt-6 flex flex-wrap justify-center gap-2.5 [&>a:not(:first-child)]:bg-white/10 [&>a:not(:first-child)]:backdrop-blur-sm [&>a:not(:first-child)]:hover:bg-white/20">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}