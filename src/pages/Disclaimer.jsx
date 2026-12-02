import { useEffect } from 'react'
import { container, section, glassCard, bodyMuted, cn } from '../lib/styles'

const SEO = {
  title: 'Disclaimer | RTO Sarthi',
  description:
    'RTO Sarthi is a private software product, not a government service. Read our disclaimer on vehicle data accuracy, sources, and liability. Read More!',
  canonical: '/disclaimer',
}

const LAST_UPDATED = '20 November 2026'

/*
  LINKS
  Text mein link aise likha hai: [anchor text](key). Bold: **text**
  Content links: RTO Sarthi (section 2 aur 4), RTO management software (section 2),
  Terms & Conditions aur API Terms of Use (section 8), email aur Contact page (section 10).
*/
const LINKS = {
  home: 'https://www.rtosarthi.com/',
  homealt: 'https://rtosarthi.com/',
  rtosoftware: '/rto-management-software',
  terms: '/terms-and-conditions',
  apiterms: '/api-terms-of-use',
  contact: '/contact',
  email: 'mailto:rtosarthi@gmail.com',
}

/*
  Block types:
  - { type: 'p', text }
  - { type: 'h3', text }
  - { type: 'ul', items: [] }
*/
const sections = [
  {
    id: 'not-a-government-website-or-service',
    title: '1. Not a government website or service',
    blocks: [
      {
        type: 'p',
        text: 'RTO Sarthi is a private software product developed and operated by SoftwareBytes, Raipur, Chhattisgarh. We are not a government body and are not affiliated with, endorsed by or authorised by any Regional Transport Office (RTO), the Ministry of Road Transport and Highways, Parivahan, Vahan or any other government department. References to RTO, Vahan or Parivahan on this website describe the type of data or process our software works with and are used only for identification.',
      },
    ],
  },
  {
    id: 'software-for-rto-agents-and-businesses',
    title: '2. Software for RTO agents and businesses',
    blocks: [
      {
        type: 'p',
        text: '[RTO Sarthi](home) helps RTO agents, PUC centres, insurance agents, driving schools and similar businesses manage their own records, reminders and client work. We do not issue, renew, approve or process any government document, licence, permit, registration, tax payment or certificate. Any such work is done by you or the relevant authority. See what our [RTO management software](rtosoftware) does.',
      },
    ],
  },
  {
    id: 'vehicle-data-accuracy',
    title: '3. Vehicle data accuracy',
    blocks: [
      {
        type: 'p',
        text: 'Vehicle and RC details shown by our vehicle information software and APIs come from government and other authorised sources and are shown as received. Such data may be delayed, incomplete, outdated or wrong, and fields such as owner name, insurance, PUC, fitness or tax status may differ from the official record. Please verify important details with the official source or the concerned RTO before relying on them for legal, financial or business decisions.',
      },
    ],
  },
  {
    id: 'reminders-and-alerts',
    title: '4. Reminders and alerts',
    blocks: [
      {
        type: 'p',
        text: 'Expiry and balance reminders depend on the dates and phone numbers entered in the software and on third-party messaging services. We do not guarantee that a reminder will be sent, delivered or read on time. Users should keep their own checks for important deadlines. [RTO Sarthi](homealt) is not responsible for fines, penalties, lapsed documents or lost business arising from a missed or incorrect reminder.',
      },
    ],
  },
  {
    id: 'no-legal-tax-insurance-or-professional-advice',
    title: '5. No legal, tax, insurance or professional advice',
    blocks: [
      {
        type: 'p',
        text: 'Content on this website, including blog posts and feature descriptions, is general information only. It is not legal, tax, insurance, financial or professional advice. Rules, fees and processes change by state and over time, so please check with the relevant authority or a qualified professional.',
      },
    ],
  },
  {
    id: 'third-party-services-and-links',
    title: '6. Third-party services and links',
    blocks: [
      {
        type: 'p',
        text: 'Our services depend on third parties such as hosting, WhatsApp/Meta, payment and data providers. This website may link to other sites. We do not control these third parties and are not responsible for their availability, content, policies or actions.',
      },
    ],
  },
  {
    id: 'results-and-testimonials',
    title: '7. Results and testimonials',
    blocks: [
      {
        type: 'p',
        text: 'Testimonials and feature descriptions reflect the experience of individual users. Results such as time saved or fewer missed renewals can vary by user, setup and data quality, and are not guaranteed.',
      },
    ],
  },
  {
    id: 'limitation-of-liability',
    title: '8. Limitation of liability',
    blocks: [
      {
        type: 'p',
        text: 'To the fullest extent permitted by law, RTO Sarthi and SoftwareBytes are not liable for any direct, indirect, incidental or consequential loss arising from use of, or inability to use, this website, the software, apps, vehicle search or APIs, or from reliance on information or data they provide. Use of the Services is also subject to our [Terms & Conditions](terms) and [API Terms of Use](apiterms).',
      },
    ],
  },
  {
    id: 'changes-to-this-disclaimer',
    title: '9. Changes to this disclaimer',
    blocks: [
      {
        type: 'p',
        text: 'We may update this disclaimer at any time. The "Last updated" date shows the latest version.',
      },
    ],
  },
  {
    id: 'contact',
    title: '10. Contact',
    blocks: [
      {
        type: 'p',
        text: 'If you have a question or believe any information on this website is wrong, write to [rtosarthi@gmail.com](email), call +91 62646 82508, or use the [Contact page](contact).',
      },
    ],
  },
]

function setMeta(name, content, attr = 'name') {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const linkClass = 'text-blue-600 underline underline-offset-2 hover:text-blue-800'

/* [anchor text](key or url) -> link, **text** -> bold */
function RichText({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) {
      return (
        <strong key={i} className="font-bold text-brand-900">
          {bold[1]}
        </strong>
      )
    }
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!m) return part
    const href = LINKS[m[2]] || m[2]
    const external = href.startsWith('http')
    return (
      <a
        key={i}
        href={href}
        className={linkClass}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {m[1]}
      </a>
    )
  })
}

function Block({ block }) {
  if (block.type === 'h3') {
    return <h3 className="font-display mt-5 mb-2 text-base font-bold text-brand-950 sm:text-lg">{block.text}</h3>
  }
  if (block.type === 'ul') {
    return (
      <ul className="mb-3 list-disc space-y-1.5 pl-5 marker:text-brand-700">
        {block.items.map((item) => (
          <li key={item} className={bodyMuted}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    )
  }
  return (
    <p className={cn(bodyMuted, 'mb-3')}>
      <RichText text={block.text} />
    </p>
  )
}

export default function Disclaimer() {
  useEffect(() => {
    document.title = SEO.title
    setMeta('description', SEO.description)
    setMeta('og:title', SEO.title, 'property')
    setMeta('og:description', SEO.description, 'property')
    setCanonical(`${window.location.origin}${SEO.canonical}`)
  }, [])

  return (
    <>
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950 py-10 text-white sm:py-14">
        <div className={cn(container, 'text-center')}>

          <nav className="mb-4 text-sm text-white">
            <ol className="flex items-center gap-2 mt-6">
              <li>
                <a href="/" className="text-white hover:underline">
                  Home
                </a>
              </li>
              <li>/</li>
              <li className="font-semibold text-white">
                Disclaimer
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 sm:mt-15 font-display text-3xl font-extrabold text-white sm:text-4xl">Disclaimer</h1>
          {/* <p className="mt-3 text-sm font-bold italic text-white/90">Last updated: {LAST_UPDATED}</p> */}

        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block">
              <nav
                aria-label="Disclaimer sections"
                className={`${glassCard} sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto p-4`}
              >
                <p className="mb-2 text-sm font-bold text-brand-950">On this page</p>
                <ul className="space-y-1.5">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block text-sm leading-snug text-slate-600 hover:text-accent-600 hover:underline"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="space-y-5">
              {sections.map((s) => (
                <article key={s.id} id={s.id} className={`${glassCard} scroll-mt-24 p-5 sm:p-6`}>
                  <h2 className="font-display mb-3 text-lg font-bold text-brand-950 sm:text-xl">{s.title}</h2>
                  {s.blocks.map((b, i) => (
                    <Block key={i} block={b} />
                  ))}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}