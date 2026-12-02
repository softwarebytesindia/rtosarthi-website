import { useEffect } from 'react'
import { container, section, glassCard, bodyMuted, cn } from '../lib/styles'

const SEO = {
  title: 'Privacy Policy | RTO Sarthi',
  description:
    'Read how RTO Sarthi collects, uses, stores and protects personal data, vehicle records and documents across its RTO software, apps and vehicle APIs.',
  canonical: '/privacy-policy',
}

const LAST_UPDATED = '20 November 2026'

/*
  LINKS
  Text mein link aise likha hai: [anchor text](key). Bold: **text**
  Sirf 2 content links hain (approved HTML ke hisaab se): SoftwareBytes aur RTO agents.
*/
const LINKS = {
  softwarebytes: 'https://softwarebytes.in/',
  home: '/',
}

/*
  Block types:
  - { type: 'p', text }
  - { type: 'h3', text }
  - { type: 'ul', items: [] }
*/
const sections = [
  {
    id: 'about-this-policy',
    title: '1. About this policy',
    blocks: [
      {
        type: 'p',
        text: 'RTO Sarthi ("RTO Sarthi", "we", "us", "our") is RTO agent software developed and operated by [SoftwareBytes](softwarebytes), Raipur, Chhattisgarh, India. This Privacy Policy explains what personal data we collect when you visit rtosarthi.com, use our Windows software, Android app, iPhone app or web app, or use our vehicle information services and APIs, and how we use, share, store and protect it.',
      },
      {
        type: 'p',
        text: 'By using our website or services you agree to the practices described here. If you do not agree, please do not use the services.',
      },
    ],
  },
  {
    id: 'who-controls-the-data',
    title: '2. Our role: who controls the data',
    blocks: [
      {
        type: 'p',
        text: 'RTO Sarthi is used by [RTO agents](home), PUC centres, insurance agents, driving schools and other businesses ("Customers"). Customers store information about their own clients and vehicles in the software.',
      },
      {
        type: 'ul',
        items: [
          '**For Customer account data** (your name, business details, login and billing information), RTO Sarthi decides how the data is used and acts as the data fiduciary under the Digital Personal Data Protection Act, 2023 (DPDP Act).',
          "**For client and vehicle records that a Customer enters or uploads** (vehicle owner names, phone numbers, vehicle numbers, documents, payment balances), the Customer decides why and how the data is used. RTO Sarthi processes it only on the Customer's behalf to provide the service, as a data processor.",
        ],
      },
      {
        type: 'p',
        text: 'If you are a vehicle owner or client of an RTO agent and have a question about your data, please contact that agent first. You may also write to us using the details in section 15.',
      },
    ],
  },
  {
    id: 'information-we-collect',
    title: '3. Information we collect',
    blocks: [
      { type: 'h3', text: 'Information you give us' },
      {
        type: 'ul',
        items: [
          'Name, business or firm name, email address, phone or WhatsApp number, city and state',
          'Login credentials and staff user details created by account owners',
          'Billing details such as GST number, billing address and payment records (we do not store full card or UPI credentials; payments are handled by our payment partners)',
          'Messages you send us through the contact form, email, phone or WhatsApp',
        ],
      },
      { type: 'h3', text: 'Information entered or uploaded by Customers' },
      {
        type: 'ul',
        items: [
          'Vehicle numbers, registration (RC) details, owner names, addresses and contact numbers',
          'Tax, fitness, permit, PUC, insurance and GPS expiry dates',
          'Uploaded documents such as RC copies, insurance papers and permit copies',
          'Client work records, fees, payments and pending balances',
          'Driving school student records such as admissions, fees and learner or driving licence status',
        ],
      },
      { type: 'h3', text: 'Information collected automatically' },
      {
        type: 'ul',
        items: [
          'Device and browser type, operating system, IP address, pages visited, and approximate location from IP',
          'App usage logs, error logs and login activity for security and troubleshooting',
          'Cookies and similar technologies (see section 9)',
        ],
      },
      { type: 'h3', text: 'Vehicle search and API data' },
      {
        type: 'p',
        text: 'When you search a vehicle number or call our vehicle APIs, we record the request, the vehicle number searched, the time, the account or API key used and the result status. This is used for billing, abuse prevention and support.',
      },
    ],
  },
  {
    id: 'how-we-use-information',
    title: '4. How we use information',
    blocks: [
      {
        type: 'ul',
        items: [
          'To create and manage accounts and provide the software, apps, vehicle search and APIs',
          'To send WhatsApp, SMS or email alerts that a Customer has set up, such as expiry reminders and pending balance messages',
          'To process payments, issue invoices and keep records required by law',
          'To provide support, onboarding and demos',
          'To secure the service, detect misuse and enforce our Terms & Conditions and API Terms of Use',
          'To improve features, fix errors and understand how the product is used',
          'To send service notices and, where permitted, product updates (you can opt out at any time)',
          'To comply with legal obligations',
        ],
      },
      { type: 'p', text: 'We do not sell personal data.' },
    ],
  },
  {
    id: 'legal-basis-and-consent',
    title: '5. Legal basis and consent',
    blocks: [
      {
        type: 'p',
        text: 'We process personal data with your consent, for performing our contract with you, for legitimate uses permitted by the DPDP Act and the Information Technology Act, 2000, and to meet legal obligations. Where we rely on consent, you can withdraw it at any time by contacting us; withdrawal does not affect processing done earlier.',
      },
      {
        type: 'p',
        text: 'Customers are responsible for having a valid basis and any required consent from their own clients before entering client data or sending reminders through RTO Sarthi.',
      },
    ],
  },
  {
    id: 'whatsapp-and-communications',
    title: '6. WhatsApp and other communications',
    blocks: [
      {
        type: 'p',
        text: "RTO Sarthi sends WhatsApp reminders and balance messages on behalf of Customers. Messages are sent through the WhatsApp Business platform or other messaging providers, which process the recipient's phone number and message content to deliver them. Recipients can ask the sending Customer to stop messages at any time. Customers must honour opt-out requests.",
      },
    ],
  },
  {
    id: 'who-we-share-data-with',
    title: '7. Who we share data with',
    blocks: [
      { type: 'p', text: 'We share data only as needed to run the service:' },
      {
        type: 'ul',
        items: [
          '**Service providers:** cloud hosting and storage, messaging providers (including WhatsApp/Meta), payment gateways, SMS and email providers, analytics and support tools',
          '**Data sources for vehicle search:** vehicle numbers are sent to authorised data sources to fetch RC and related details',
          '**Legal and safety:** government authorities, courts or law enforcement where we are required by law, or to protect rights, safety and the security of the service',
          '**Business transfers:** if the business is merged, acquired or sold, data may be transferred under equal privacy protection',
        ],
      },
      { type: 'p', text: 'Providers are allowed to use data only to perform services for us.' },
    ],
  },
  {
    id: 'vehicle-data-from-public-sources',
    title: '8. Vehicle data from public sources',
    blocks: [
      {
        type: 'p',
        text: 'RC and vehicle details returned by our search tools and vehicle information API are obtained from government and other authorised sources. We do not own this data and do not guarantee that it is complete, current or error-free. Please read our Disclaimer for details. Vehicle data may be used only for lawful purposes described in our API and acceptable use terms.',
      },
    ],
  },
  {
    id: 'cookies-and-tracking',
    title: '9. Cookies and tracking',
    blocks: [
      {
        type: 'p',
        text: 'We use cookies and similar technologies to keep you logged in, remember preferences, measure traffic and improve the website. These may include analytics and tag management tools. You can block or delete cookies in your browser settings, but parts of the site may not work properly.',
      },
    ],
  },
  {
    id: 'data-retention',
    title: '10. Data retention',
    blocks: [
      {
        type: 'p',
        text: 'We keep data for as long as your account is active and as needed to provide the service. After an account is closed, we delete or anonymise Customer data within [90] days, except where we must keep it longer for legal, tax, accounting, fraud-prevention or dispute purposes. Backups are removed on a rolling basis. Customers may ask for an export of their data before closing an account.',
      },
    ],
  },
  {
    id: 'security',
    title: '11. Security',
    blocks: [
      {
        type: 'p',
        text: 'We use reasonable technical and organisational safeguards such as encrypted connections (HTTPS), access controls, role-based staff logins and secure cloud hosting. Account owners can limit what each staff user can view, add, edit or delete. No online system is completely secure, so please keep your passwords confidential and tell us at once if you suspect unauthorised access.',
      },
    ],
  },
  {
    id: 'your-rights',
    title: '12. Your rights',
    blocks: [
      { type: 'p', text: 'Subject to applicable law, you may:' },
      {
        type: 'ul',
        items: [
          'Ask for access to the personal data we hold about you',
          'Ask us to correct or update inaccurate data',
          'Ask us to delete your data or close your account',
          'Withdraw consent you have given',
          'Nominate another person to exercise your rights in case of death or incapacity',
          'Make a complaint to our grievance contact, and to the Data Protection Board of India where the law provides',
        ],
      },
      {
        type: 'p',
        text: 'We will respond within a reasonable time and as required by law. We may need to verify your identity first. Requests about client data held by an RTO agent may need to be directed to that agent.',
      },
    ],
  },
  {
    id: 'children',
    title: '13. Children',
    blocks: [
      {
        type: 'p',
        text: "Our services are meant for businesses and adults. We do not knowingly collect personal data from children under 18. If you believe a child's data has been provided to us, contact us and we will delete it. Driving school Customers are responsible for lawful handling of any student data they enter.",
      },
    ],
  },
  {
    id: 'storage-and-transfers',
    title: '14. Storage and transfers',
    blocks: [
      {
        type: 'p',
        text: 'Data is stored on cloud servers [located in India / provider region to be confirmed]. If data is processed outside India by a service provider, we take steps to ensure comparable protection as required by law.',
      },
    ],
  },
  {
    id: 'changes-to-this-policy',
    title: '15. Changes to this policy',
    blocks: [
      {
        type: 'p',
        text: 'We may update this policy from time to time. The "Last updated" date shows the latest version. If a change is significant, we will give notice on the website or in the app.',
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

export default function PrivacyPolicy() {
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
      Privacy Policy
    </li>
  </ol>
</nav>
          <h1 className="mt-6 sm:mt-15 font-display text-3xl font-extrabold text-white sm:text-4xl" >Privacy Policy</h1>
          {/* <p className="mt-3 text-sm font-bold italic text-white/90">Last updated: {LAST_UPDATED}</p> */}
          


          
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block">
              <nav
                aria-label="Privacy policy sections"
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
                      16. Contact Us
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
                  16. Contact Us
                </h2>
                <p className={cn(bodyMuted, 'mb-3')}>
                  For privacy questions, data requests or complaints:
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
                  <li className={bodyMuted}>
                    <strong className="text-brand-900">Address:</strong> <a href="https://softwarebytes.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline underline-offset-2 hover:text-blue-800">
                      SoftwareBytes, </a> Raipur, {' '}
                    Chhattisgarh, India
                  </li>
                </ul>
                <p className={bodyMuted}>
                  You can also reach us through our{' '}
                  <a
                    href="/contact"
                    className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                  >
                    Contact page
                  </a>
                  . To learn what the product does with your data day to day, see{' '}
                  <a
                    href="/features"
                    className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                  >
                    RTO Sarthi features
                  </a>
                  .
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}