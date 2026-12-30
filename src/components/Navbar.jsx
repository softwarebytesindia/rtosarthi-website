import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { IconMenu, IconClose } from './Icons'
import Logo from './Logo'
import Button from './Button'
import { cn, container, navHeight } from '../lib/styles'

/* ---------- Mega menu data (sheet ke hisaab se) ---------- */
const megaMenu = [
  {
    title: 'RTO Agent Software',
    items: [
      { label: 'RTO Management Software', to: '/rto-management-software' },
      { label: 'Best RTO Office Software', to: '/best-rto-office-software' },
      { label: 'RTO Agent CRM Software', to: '/rto-agent-crm-software' },
      { label: 'RTO Agent Lead Management Software', to: '/rto-agent-lead-management-software' },
      { label: 'PUC Agent Software', to: '/puc-agent-software' },
      { label: 'RTO Agent App', to: '/rto-agent-app' },
      { label: 'Cloud RTO Software', to: '/cloud-rto-software' },
      { label: 'RTO Offline Software', to: '/rto-offline-software' },
      { label: 'RTO Agent Software Free Download', to: '/rto-agent-software-free-download' },
    ],
  },
  {
    title: 'Vehicle Information & Reminders',
    items: [
      { label: 'Vehicle Information Software', to: '/vehicle-information-software' },
      { label: 'Vehicle Details Software', to: '/vehicle-details-software' },
      { label: 'Vehicle RC to Mobile Number Software', to: '/vehicle-rc-to-mobile-number-software' },
      { label: 'RC Download Software', to: '/rc-download-software' },
      { label: 'RC Download PDF', to: '/rc-download-pdf' },
      { label: 'RC PDF Download Portal', to: '/rc-pdf-download-portal' },
      { label: 'Driving Licence Download Software', to: '/driving-licence-download-software' },
      { label: 'RC Verification Software', to: '/rc-verification-software' },
      { label: 'E-Challan Check Software', to: '/e-challan-check-software' },
      { label: 'Driving Licence Verification Software', to: '/driving-licence-verification-software' },
      { label: 'Vehicle Document Expiry Reminder Software', to: '/vehicle-document-expiry-reminder-software' },
      { label: 'Document Expiry Reminder Software', to: '/document-expiry-reminder-software' },
      { label: 'National Permit Renewal Reminder Software', to: '/national-permit-renewal-reminder-software' },
    ],
  },
  {
    title: 'Driving School & Licence',
    items: [
      { label: 'Driving School Software', to: '/driving-school-software' },
      { label: 'Driving School Management Software', to: '/driving-school-management-software' },
      { label: 'Driving School Management System', to: '/driving-school-management-system' },
      { label: 'Driving School CRM', to: '/driving-school-crm' },
      { label: 'Best Driving School Software India', to: '/best-driving-school-software-india' },
      { label: 'Driving Licence Software', to: '/driving-licence-software' },
      { label: 'Learning Licence Software', to: '/learning-licence-software' },
      { label: 'Driving Licence Management System', to: '/driving-licence-management-system' },
    ],
  },
  {
    title: 'Vehicle API',
    items: [
      { label: 'Vehicle Information API', to: '/vehicle-information-api' },
      { label: 'Parivahan API', to: '/parivahan-api' },
      { label: 'Vehicle Details API India', to: '/vehicle-details-api' },
      { label: 'Vehicle RC Verification API', to: '/vehicle-rc-verification-api' },
      { label: 'RC PDF Download API', to: '/rc-pdf-download-api' },
      { label: 'Driving License Verification API', to: '/driving-license-verification-api-india' },
      { label: 'Vehicle RC to Mobile Number API', to: '/rc-to-mobile-number-api' },
      { label: 'Vehicle Verification API', to: '/vehicle-verification-api' },
      { label: 'Vehicle Fitness Details API', to: '/vehicle-fitness-details-api' },
      { label: 'National Permit Verification API', to: '/national-permit-verification-api' },
      { label: 'Vehicle Insurance API', to: '/vehicle-insurance-api' },
      { label: 'Car Details API', to: '/car-details-api' },
    ],
  },
]

const allMegaPaths = megaMenu.flatMap((g) => g.items.map((i) => i.to))

/* Header order: Home | RTO Software (mega) | Features | Blog | Contact Us */
const leftLinks = [{ to: '/', label: 'Home' }]
const rightLinks = [
  { to: '/features', label: 'Features' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
]

const navLinkClass = ({ isActive }) =>
  cn(
    'rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors lg:px-3 lg:text-sm',
    isActive
      ? 'bg-brand-50 text-brand-800'
      : 'text-slate-600 hover:bg-brand-50 hover:text-brand-800',
  )

function ChevronDown({ open }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className={cn('h-4 w-4 transition-transform', open && 'rotate-180')}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false) // desktop mega menu
  const [mobileGroup, setMobileGroup] = useState(null) // mobile accordion
  const { pathname } = useLocation()

  const megaActive = allMegaPaths.includes(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // route change par sab close
  useEffect(() => {
    setMegaOpen(false)
    setMenuOpen(false)
  }, [pathname])

  // Esc se mega menu close
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMegaOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeAll = () => {
    setMenuOpen(false)
    setMegaOpen(false)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white transition-shadow',
          navHeight,
          scrolled && 'shadow-[0_4px_20px_rgba(15,23,42,0.06)]',
        )}
      >
        <div className={cn(container, 'flex h-full items-center justify-between')}>
          <NavLink to="/" className="shrink-0" onClick={closeAll}>
            <Logo showText={false} size="nav" />
          </NavLink>

          {/* ---------- Desktop nav ---------- */}
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main navigation">
            {leftLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'} className={navLinkClass}>
                {label}
              </NavLink>
            ))}

            {/* RTO Software mega menu trigger */}
            <div
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((v) => !v)}
                className={cn(
                  'flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors lg:px-3 lg:text-sm',
                  megaActive || megaOpen
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-slate-600 hover:bg-brand-50 hover:text-brand-800',
                )}
              >
                RTO Software
                <ChevronDown open={megaOpen} />
              </button>

              {/* Mega panel: header ke neeche full width */}
              <div
                className={cn(
                  'absolute inset-x-0 top-full border-b border-slate-200 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.10)] transition-all duration-150',
                  megaOpen
                    ? 'visible translate-y-0 opacity-100'
                    : 'invisible -translate-y-1 opacity-0',
                )}
              >
                <div className={cn(container, 'grid max-h-[75vh] grid-cols-4 gap-8 overflow-y-auto py-8')}>
                  {megaMenu.map((group) => (
                    <div key={group.title}>
                      <p className="mb-3 border-b border-slate-100 pb-2 text-xs font-semibold uppercase tracking-wide text-brand-800">
                        {group.title}
                      </p>
                      <ul className="space-y-0.5">
                        {group.items.map(({ label, to }) => (
                          <li key={to}>
                            <Link
                              to={to}
                              onClick={closeAll}
                              className={cn(
                                'block rounded-md px-2 py-1.5 text-sm transition-colors',
                                pathname === to
                                  ? 'bg-brand-50 text-brand-800'
                                  : 'text-slate-600 hover:bg-brand-50 hover:text-brand-800',
                              )}
                            >
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {rightLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} className={navLinkClass}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button href="/contact" variant="secondary" size="sm">
              Book Demo
            </Button>
            <Button href="/contact" variant="primary" size="sm">
              Start Free Trial
            </Button>
          </div>

          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-800 md:hidden [&_svg]:h-4 [&_svg]:w-4"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </header>

      {/* ---------- Mobile nav ---------- */}
      <nav
        className={cn(
          'fixed inset-x-0 bottom-0 top-14 z-40 flex flex-col gap-1 overflow-y-auto border-t border-brand-100 bg-white p-4 transition-transform duration-200 sm:top-[3.75rem] lg:top-16 md:hidden',
          menuOpen ? 'translate-x-0' : 'translate-x-full',
        )}
        aria-label="Mobile navigation"
      >
        {leftLinks.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'} className={navLinkClass} onClick={closeAll}>
            {label}
          </NavLink>
        ))}

        {/* RTO Software accordion */}
        <div>
          <button
            type="button"
            aria-expanded={mobileGroup === 'root'}
            onClick={() => setMobileGroup(mobileGroup === 'root' ? null : 'root')}
            className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-800"
          >
            RTO Software
            <ChevronDown open={mobileGroup === 'root'} />
          </button>

          {mobileGroup === 'root' && (
            <div className="mt-1 space-y-1 border-l-2 border-brand-100 pl-3">
              {megaMenu.map((group) => (
                <details key={group.title} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-2 py-1.5 text-xs font-semibold text-brand-800 hover:bg-brand-50">
                    {group.title}
                    <span className="text-slate-400 transition-transform group-open:rotate-180">
                      <ChevronDown />
                    </span>
                  </summary>
                  <ul className="mt-1 space-y-0.5 pb-2 pl-2">
                    {group.items.map(({ label, to }) => (
                      <li key={to}>
                        <Link
                          to={to}
                          onClick={closeAll}
                          className="block rounded-md px-2 py-1.5 text-xs text-slate-600 hover:bg-brand-50 hover:text-brand-800"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}
        </div>

        {rightLinks.map(({ to, label }) => (
          <NavLink key={to} to={to} className={navLinkClass} onClick={closeAll}>
            {label}
          </NavLink>
        ))}

        <Button href="/contact" variant="primary" className="mt-3 w-full" onClick={closeAll}>
          Start Free Trial
        </Button>
        <Button href="/contact" variant="secondary" className="w-full" onClick={closeAll}>
          Book Demo
        </Button>
      </nav>
    </>
  )
}