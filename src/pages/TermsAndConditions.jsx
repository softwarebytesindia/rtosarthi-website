import { useEffect } from 'react'
import { container, section, glassCard, bodyMuted, cn } from '../lib/styles'

const SEO = {
  title: 'Terms & Conditions | RTO Sarthi',
  description:
    'Terms for using RTO Sarthi software, apps, WhatsApp alerts and vehicle search: accounts, payments, acceptable use, liability and governing law.',
  canonical: '/terms-and-conditions',
}

const LAST_UPDATED = '20 November 2026'

/*
  LINKS
  Text mein link aise likha hai: [anchor text](key). Bold: **text**
  Content link: sirf section 8 mein RTO Sarthi (approved HTML ke hisaab se).
*/
const LINKS = {
  rtosarthi: 'https://www.rtosarthi.com/',
}

/*
  Block types:
  - { type: 'p', text }
  - { type: 'h3', text }
  - { type: 'ul', items: [] }
*/
const sections = [
  {
    id: 'acceptance-of-terms',
    title: '1. Acceptance of terms',
    blocks: [
      {
        type: 'p',
        text: 'These Terms & Conditions ("Terms") are a binding agreement between you ("Customer", "you") and RTO Sarthi, developed and operated by SoftwareBytes, Raipur, Chhattisgarh, India ("RTO Sarthi", "we", "us"). By creating an account, starting a free trial, or using our website, software, apps, vehicle search or APIs (together, the "Services"), you accept these Terms and our Privacy Policy. If you use the Services for a business, you confirm that you can bind that business.',
      },
    ],
  },
  {
    id: 'the-services',
    title: '2. The Services',
    blocks: [
      {
        type: 'p',
        text: 'RTO Sarthi provides cloud-based RTO management software for RTO agents, PUC centres, insurance agents, driving schools and similar businesses. The Services include vehicle and client records, expiry tracking, WhatsApp reminders, balance tracking, lead management, document entry, bulk Excel upload, staff logins, vehicle search and RC download, and vehicle APIs. Features may differ by plan and may change over time.',
      },
    ],
  },
  {
    id: 'eligibility-and-accounts',
    title: '3. Eligibility and accounts',
    blocks: [
      {
        type: 'ul',
        items: [
          'You must be at least 18 years old and legally able to enter a contract in India.',
          'You must give accurate information and keep it up to date.',
          'You are responsible for all activity under your account, including activity by staff users you create.',
          'Keep login details confidential and tell us immediately of any unauthorised use.',
          'One account may not be shared across unrelated businesses without our written permission.',
        ],
      },
    ],
  },
  {
    id: 'free-trial',
    title: '4. Free trial',
    blocks: [
      {
        type: 'p',
        text: 'We may offer a free trial or demo. Trial limits (duration, records or features) will be told to you when it starts. We may end or change a trial at any time. At the end of the trial, you need a paid plan to continue using the Services. Data entered during a trial may be deleted if you do not subscribe.',
      },
    ],
  },
  {
    id: 'fees-and-payment',
    title: '5. Fees and payment',
    blocks: [
      {
        type: 'ul',
        items: [
          'Subscription charges, vehicle search charges and API charges are as shown on our website, in your quotation or in your order. Vehicle search is currently charged at ₹1.5 per successful search, and prices may change with notice.',
          'All fees are in Indian Rupees and are exclusive of GST and other applicable taxes unless stated otherwise.',
          'Subscriptions are billed in advance for the chosen period. Prepaid search credits are charged as they are used.',
          'You must pay on time. We may suspend the Services if payment is overdue.',
          'Refunds and cancellations are governed by our Refund & Cancellation Policy.',
        ],
      },
    ],
  },
  {
    id: 'your-responsibilities',
    title: '6. Your responsibilities',
    blocks: [
      { type: 'p', text: 'You agree that you will:' },
      {
        type: 'ul',
        items: [
          'Use the Services only for lawful business purposes',
          'Enter accurate vehicle and client data and verify important dates and details before relying on them',
          'Obtain all consents and permissions needed from your own clients to store their data and to send them WhatsApp, SMS or email messages',
          'Respect opt-out requests from message recipients',
          'Follow WhatsApp, Meta and telecom messaging rules and laws that apply to you',
          'Remain responsible for your own dealings with vehicle owners, RTO offices and other authorities',
        ],
      },
    ],
  },
  {
    id: 'reminders-and-alerts',
    title: '7. Reminders and alerts',
    blocks: [
      {
        type: 'p',
        text: 'Expiry and balance reminders are a convenience. Delivery depends on third-party networks, phone settings, the accuracy of the data you entered and messaging provider rules. We do not guarantee that every message will be delivered or read, and you should not rely on reminders as your only way of tracking deadlines.',
      },
    ],
  },
  {
    id: 'vehicle-search-and-third-party-data',
    title: '8. Vehicle search and third-party data',
    blocks: [
      {
        type: 'p',
        text: 'Vehicle and RC information comes from government and other authorised sources and may be delayed, incomplete or inaccurate. [RTO Sarthi](rtosarthi) is not a government body and is not affiliated with any RTO, Parivahan or Vahan. See our Disclaimer. Use of vehicle search must follow section 9. API users must also follow our API Terms of Use.',
      },
    ],
  },
  {
    id: 'acceptable-use',
    title: '9. Acceptable use',
    blocks: [
      { type: 'p', text: 'You must not:' },
      {
        type: 'ul',
        items: [
          'Use vehicle data to stalk, harass, threaten, defraud or discriminate against any person',
          'Use the Services for unlawful, misleading or harmful purposes',
          'Resell, publish or share vehicle data in bulk, or build a competing database from it, without our written permission',
          'Scrape, copy or overload the Services, or bypass limits or security controls',
          'Upload malware or attempt to access accounts or systems that are not yours',
          'Reverse engineer, decompile or copy the software except as the law allows',
          'Send spam or messages without proper consent',
          'Share your account or API keys with unauthorised persons',
        ],
      },
      {
        type: 'p',
        text: 'We may investigate misuse and report it to the authorities where required.',
      },
    ],
  },
  {
    id: 'your-data',
    title: '10. Your data',
    blocks: [
      {
        type: 'p',
        text: 'You keep ownership of the data you enter or upload. You give us a limited right to host, process, display and back up that data to provide the Services. We handle personal data as described in our Privacy Policy. You may export your data on request before closing your account, and you are responsible for keeping your own copies of important records.',
      },
    ],
  },
  {
    id: 'intellectual-property',
    title: '11. Intellectual property',
    blocks: [
      {
        type: 'p',
        text: 'The RTO Sarthi name, logo, software, design, content and documentation belong to us or our licensors and are protected by law. We give you a limited, non-exclusive, non-transferable right to use the Services during your subscription for your own business. Nothing in these Terms transfers any ownership to you.',
      },
    ],
  },
  {
    id: 'availability-and-support',
    title: '12. Availability and support',
    blocks: [
      {
        type: 'p',
        text: 'We aim to keep the Services available, but we do not promise uninterrupted or error-free service. We may carry out maintenance, updates or changes, and the Services may be affected by internet, hosting, WhatsApp or government-portal issues outside our control. Support is available by phone, WhatsApp and email during business hours [add hours].',
      },
    ],
  },
  {
    id: 'disclaimer-of-warranties',
    title: '13. Disclaimer of warranties',
    blocks: [
      {
        type: 'p',
        text: 'The Services are provided "as is" and "as available". To the extent permitted by law, we do not give any warranty that the Services or any data will be accurate, complete, uninterrupted or suitable for a particular purpose.',
      },
    ],
  },
  {
    id: 'limitation-of-liability',
    title: '14. Limitation of liability',
    blocks: [
      {
        type: 'p',
        text: 'To the extent permitted by law, RTO Sarthi will not be liable for any indirect, incidental, special or consequential loss, including loss of profit, business, data or goodwill, penalties or fines for missed renewals, or loss caused by inaccurate third-party data or failed message delivery. Our total liability for any claim relating to the Services is limited to the amount you paid us for the Services in the [3] months before the event that caused the claim.',
      },
    ],
  },
  {
    id: 'indemnity',
    title: '15. Indemnity',
    blocks: [
      {
        type: 'p',
        text: 'You agree to compensate and protect RTO Sarthi against claims, losses and expenses arising from your breach of these Terms, your misuse of vehicle data, messages sent without proper consent, or your violation of any law or third-party right.',
      },
    ],
  },
  {
    id: 'suspension-and-termination',
    title: '16. Suspension and termination',
    blocks: [
      {
        type: 'p',
        text: 'You may stop using the Services or cancel your subscription at any time, subject to our Refund & Cancellation Policy. We may suspend or end your access if you breach these Terms, do not pay, misuse the Services or if we must do so by law. After termination we handle your data as described in the Privacy Policy. Terms that by their nature should continue (such as payment, liability and governing law) will continue to apply.',
      },
    ],
  },
  {
    id: 'governing-law-and-disputes',
    title: '17. Governing law and disputes',
    blocks: [
      {
        type: 'p',
        text: 'These Terms are governed by the laws of India. We encourage you to contact us first so we can try to resolve any dispute in good faith. Subject to that, the courts at Raipur, Chhattisgarh will have exclusive jurisdiction [confirm with your lawyer whether to add arbitration].',
      },
    ],
  },
  {
    id: 'changes-to-these-terms',
    title: '18. Changes to these Terms',
    blocks: [
      {
        type: 'p',
        text: 'We may update these Terms from time to time. The "Last updated" date shows the latest version. If you keep using the Services after changes take effect, you accept the updated Terms.',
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

export default function TermsAndConditions() {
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
                Terms and Conditions
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 sm:mt-15 font-display text-3xl font-extrabold text-white sm:text-4xl">Terms and Conditions</h1>
          {/* <p className="mt-3 text-sm font-bold italic text-white/90">Last updated: {LAST_UPDATED}</p> */}

        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block">
              <nav
                aria-label="Terms and conditions sections"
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
                  <li>
                    <a
                      href="#contact-us"
                      className="block text-sm leading-snug text-slate-600 hover:text-accent-600 hover:underline"
                    >
                      19. Contact
                    </a>
                  </li>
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

              <article id="contact-us" className={`${glassCard} scroll-mt-24 p-5 sm:p-6`}>
                <h2 className="font-display mb-3 text-lg font-bold text-brand-950 sm:text-xl">
                  19. Contact
                </h2>
                <p className={cn(bodyMuted, 'mb-3')}>
                  Questions about these Terms?
                </p>
                <ul className="mb-3 space-y-1.5">
                  <li className={bodyMuted}>
                    <strong className="text-brand-900">Email:</strong>{' '}
                    <a
                      href="mailto:rtosarthi@gmail.com"
                      className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                    >
                      rtosarthi@gmail.com
                    </a>
                  </li>
                  <li className={bodyMuted}>
                    <strong className="text-brand-900">Phone:</strong>{' '}
                    <a
                      href="tel:+916264682508"
                      className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                    >
                      +91 62646 82508
                    </a>{' '}
                    /{' '}
                    <a
                      href="tel:+919202469725"
                      className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                    >
                      +91 92024 69725
                    </a>
                  </li>
                </ul>
                <p className={bodyMuted}>
                  You can also visit our{' '}
                  <a
                    href="/contact"
                    className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                  >
                    Contact page
                  </a>
                  . You can explore the full{' '}
                  <a
                    href="/features"
                    className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                  >
                    RTO Sarthi feature list
                  </a>{' '}
                  before you subscribe.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}