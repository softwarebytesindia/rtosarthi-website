import { useEffect } from 'react'
import { container, section, glassCard, bodyMuted, cn } from '../lib/styles'

const SEO = {
  title: 'API Terms of Use | RTO Sarthi Vehicle APIs',
  description:
    "Rules for using RTO Sarthi's vehicle information APIs: access keys, permitted use, rate limits, per-search billing, data use and suspension. Read more!",
  canonical: '/api-terms-of-use',
}

const LAST_UPDATED = '20 November 2026'

/*
  LINKS
  Text mein link aise likha hai: [anchor text](key). Bold: **text**
  Content links: Vehicle Information API (section 1), email aur Contact page (section 12).
*/
const LINKS = {
  vehicleapi: '/vehicle-information-software',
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
    id: 'about-these-api-terms',
    title: '1. About these API Terms',
    blocks: [
      {
        type: 'p',
        text: 'These API Terms of Use ("API Terms") apply to anyone who uses RTO Sarthi\'s vehicle APIs, including the [Vehicle Information API](vehicleapi), Vahan API and related vehicle details, RC verification, PUC, fitness, road tax, insurance and HSRP endpoints (together, the "API"). They are part of, and should be read with, our Terms & Conditions and Privacy Policy. If these API Terms conflict with the general Terms on API matters, these API Terms apply.',
      },
      {
        type: 'p',
        text: 'By requesting an API key or calling the API, you agree to these API Terms on behalf of yourself or your business.',
      },
    ],
  },
  {
    id: 'access-and-api-keys',
    title: '2. Access and API keys',
    blocks: [
      {
        type: 'ul',
        items: [
          'API access is given after account approval and may require business details, a use case description and KYC information.',
          'Each API key is for your use only. Keep it secret and store it securely, and do not put it in public code, apps or websites where others can see it.',
          'You are responsible for all calls made with your key. Tell us at once if a key is lost or misused so we can replace it.',
          'We may refuse, limit or withdraw access if we are not satisfied with your identity, use case or compliance.',
        ],
      },
    ],
  },
  {
    id: 'what-the-api-provides',
    title: '3. What the API provides',
    blocks: [
      {
        type: 'p',
        text: 'The API returns vehicle information, such as RC details, registration date, owner and vehicle specifications, and the status of documents like PUC, fitness, road tax, insurance and HSRP, when you send a vehicle number or another supported identifier. Available fields and endpoints may differ by plan and may change. The data comes from government and other authorised sources and is provided as received. See our Disclaimer.',
      },
    ],
  },
  {
    id: 'permitted-use',
    title: '4. Permitted use',
    blocks: [
      {
        type: 'p',
        text: 'You may use the API only for lawful purposes that have a legitimate business need, for example:',
      },
      {
        type: 'ul',
        items: [
          'RTO agent, PUC, fleet, transport and insurance work',
          'Vehicle verification for onboarding, loans, rentals, marketplaces or logistics where you have a proper reason',
          'Showing vehicle details to the vehicle owner or an authorised person inside your own software or app',
        ],
      },
      {
        type: 'p',
        text: 'You must declare your use case accurately, and you must tell us if it changes materially.',
      },
    ],
  },
  {
    id: 'prohibited-use',
    title: '5. Prohibited use',
    blocks: [
      { type: 'p', text: 'You must not:' },
      {
        type: 'ul',
        items: [
          'Use the API or its data to stalk, harass, threaten, profile, defraud or discriminate against any person',
          'Resell, sub-license, share or publish API data in bulk, or offer it as a competing API or database, without our written permission',
          'Store or copy the data to build your own vehicle database beyond what your lawful use needs',
          'Make calls for random or sequential vehicle numbers to collect data (enumeration or scraping)',
          'Pass API access to a third party who has not agreed to these API Terms',
          'Exceed rate limits, overload our systems or try to bypass limits, authentication or security',
          'Make calls that break any law, court order, or the rules of a government data source',
          "Use the data to make a final decision about a person's rights without checking it, where an error could harm them",
        ],
      },
    ],
  },
  {
    id: 'rate-limits-and-fair-use',
    title: '6. Rate limits and fair use',
    blocks: [
      {
        type: 'p',
        text: 'We may set limits on how many requests you can make per second, minute, day or month, and may change these to protect the service. If you receive a rate-limit response, slow down and retry later. If you need higher volumes, contact us for a suitable plan.',
      },
    ],
  },
  {
    id: 'fees-and-billing',
    title: '7. Fees and billing',
    blocks: [
      {
        type: 'ul',
        items: [
          'API usage is charged per successful search at the rate in your plan or quotation. Our standard rate is shown on the vehicle information API page (currently from ₹1.5 per successful search) and may change with notice.',
          'Charges are billed from your prepaid balance or invoiced as agreed. GST and other taxes are extra unless stated.',
          'Failed calls caused by our system or a source outage are not charged. Calls that return a valid response are charged.',
          'Credits, cancellations and refunds follow our Refund & Cancellation Policy.',
        ],
      },
    ],
  },
  {
    id: 'data-protection-and-responsibility',
    title: '8. Data protection and responsibility',
    blocks: [
      {
        type: 'p',
        text: 'Vehicle data can include personal data. You are responsible for handling it lawfully under the Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000 and any other laws that apply to you. You must:',
      },
      {
        type: 'ul',
        items: [
          'Have a lawful basis, and consent where needed, for the data you request and use',
          'Keep API data secure and limit access to people who need it',
          'Delete data you no longer need and respond to requests from individuals about their data',
          'Tell us promptly of any data breach that involves API data',
        ],
      },
      {
        type: 'p',
        text: 'We may log requests, including the vehicle number searched and the key used, for billing, security and compliance.',
      },
    ],
  },
  {
    id: 'availability-and-changes',
    title: '9. Availability and changes',
    blocks: [
      {
        type: 'p',
        text: 'The API depends on third-party sources and networks, so we do not guarantee uninterrupted, error-free or real-time responses. We may update, add or remove endpoints, fields or limits, and will try to give reasonable notice of major changes. Maintenance and source outages may cause temporary downtime. Support is provided by email and phone during business hours.',
      },
    ],
  },
  {
    id: 'no-warranty-and-limited-liability',
    title: '10. No warranty and limited liability',
    blocks: [
      {
        type: 'p',
        text: 'The API and its data are provided "as is" and "as available", and may be delayed, incomplete or inaccurate. To the extent permitted by law, RTO Sarthi is not responsible for loss arising from errors or gaps in the data, outages, or your decisions based on API responses. Our liability is limited as stated in the Terms & Conditions.',
      },
    ],
  },
  {
    id: 'suspension-and-termination',
    title: '11. Suspension and termination',
    blocks: [
      {
        type: 'p',
        text: 'We may suspend or end your API access immediately, with or without notice, if we suspect misuse, a breach of these API Terms, non-payment, legal risk, or a request from a data source or authority. You can stop using the API at any time. On termination, you must stop calling the API, remove API keys from your systems and delete data you are not allowed to keep. Unused prepaid balance is handled under the Refund & Cancellation Policy.',
      },
    ],
  },
  {
    id: 'changes-governing-law-and-contact',
    title: '12. Changes, governing law and contact',
    blocks: [
      {
        type: 'p',
        text: 'We may update these API Terms from time to time, and continued use of the API means you accept the new version. These API Terms are governed by Indian law, and the courts at Raipur, Chhattisgarh have jurisdiction [confirm with your lawyer]. For API access, questions or incident reports, write to [rtosarthi@gmail.com](email) or use the [Contact page](contact).',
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

export default function ApiTermsOfUse() {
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
                API Terms of Use
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 sm:mt-15 font-display text-3xl font-extrabold text-white sm:text-4xl">API Terms of Use</h1>
          {/* <p className="mt-3 text-sm font-bold italic text-white/90">Last updated: {LAST_UPDATED}</p> */}

        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block">
              <nav
                aria-label="API terms of use sections"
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