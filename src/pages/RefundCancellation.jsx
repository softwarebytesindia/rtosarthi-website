import { useEffect } from 'react'
import { container, section, glassCard, bodyMuted, cn } from '../lib/styles'

const SEO = {
  title: 'Refund & Cancellation Policy | RTO Sarthi',
  description:
    "Understand RTO Sarthi's refund, cancellation and free trial rules for subscriptions, vehicle search credits and API usage. Read More Now!",
  canonical: '/refund-cancellation-policy',
}

const LAST_UPDATED = '20 November 2026'

/*
  LINKS
  Text mein link aise likha hai: [anchor text](key). Bold: **text**
  Is page ke approved content mein koi content link nahi hai (sirf Contact section mein).
*/
const LINKS = {}

/*
  Block types:
  - { type: 'p', text }
  - { type: 'h3', text }
  - { type: 'ul', items: [] }
*/
const sections = [
  {
    id: 'overview',
    title: '1. Overview',
    blocks: [
      {
        type: 'p',
        text: 'This policy explains how cancellations and refunds work for RTO Sarthi subscriptions, vehicle search credits and API usage. It should be read with our Terms & Conditions. Because RTO Sarthi is a digital service that starts working as soon as your account is set up, refunds are limited as described below.',
      },
    ],
  },
  {
    id: 'free-trial',
    title: '2. Free trial',
    blocks: [
      {
        type: 'p',
        text: 'You can try RTO Sarthi before paying by starting a free trial or booking a demo. No payment is needed for the trial, and you can stop using it at any time without charge. If you do not subscribe when the trial ends, access may be limited and trial data may be deleted after [30] days.',
      },
    ],
  },
  {
    id: 'subscription-plans',
    title: '3. Subscription plans',
    blocks: [
      {
        type: 'ul',
        items: [
          'Subscriptions are charged in advance for the period you choose (for example monthly or yearly).',
          'Your plan renews for the same period unless you cancel before the renewal date, or unless you have chosen a one-time or fixed-term plan.',
          'If you cancel, you can keep using the Services until the end of the period you have already paid for.',
          'Cancelling stops future renewals. It does not automatically refund the current period.',
        ],
      },
    ],
  },
  {
    id: 'how-to-cancel',
    title: '4. How to cancel',
    blocks: [
      {
        type: 'p',
        text: 'To cancel, email rtosarthi@gmail.com or message us on WhatsApp at +91 62646 82508 from your registered phone number or email, with your account name and the reason if you wish to share it. We will confirm the cancellation in writing. Please cancel at least [3] days before the renewal date to avoid being charged for the next period.',
      },
    ],
  },
  {
    id: 'when-you-can-get-a-refund',
    title: '5. When you can get a refund',
    blocks: [
      { type: 'p', text: 'We will consider a refund in these cases:' },
      {
        type: 'ul',
        items: [
          '**Duplicate or wrong charge:** you were charged more than once or for an incorrect amount. We will refund the extra amount in full.',
          '**Service not delivered:** your account could not be activated, or a paid feature was not provided, and we were not able to fix it within a reasonable time after you reported it.',
          '**First-time subscription:** if you request a refund within [7] days of your first paid subscription and have not made substantial use of the Services, we may refund the subscription fee after deducting any payment gateway charges and usage already consumed.',
          '**Failed vehicle searches:** unsuccessful searches are not charged, or are credited back, as described in section 7.',
        ],
      },
    ],
  },
  {
    id: 'what-is-not-refundable',
    title: '6. What is not refundable',
    blocks: [
      {
        type: 'ul',
        items: [
          'Renewal payments after the renewal date, where you did not cancel in time',
          'Partial months or unused time in a period you have already paid for',
          'Charges for successful vehicle searches and API calls that returned a result',
          'Custom setup, data import, onboarding or training work that has been completed',
          'Accounts suspended or terminated for breaking our Terms or Acceptable Use rules',
          'Third-party costs such as WhatsApp messaging charges, SMS charges or payment gateway fees that we have already paid on your behalf',
        ],
      },
    ],
  },
  {
    id: 'vehicle-search-credits-and-api-usage',
    title: '7. Vehicle search credits and API usage',
    blocks: [
      {
        type: 'p',
        text: 'Vehicle search and API usage is charged per successful search (currently ₹1.5 per successful search, subject to change). A search that fails because of a system error or a data source outage is not charged, and if a charge was taken we will reverse it or add the amount back to your balance. A search that returns a valid response, even if some fields are blank or the vehicle is not found at the source, may be treated as successful if that is stated in your plan or the API Terms of Use.',
      },
      {
        type: 'p',
        text: 'Prepaid credits are valid for [12] months from the date of purchase. Unused credits are not refundable in cash once they have been added to your account, except where required by law or in cases covered by section 5. Please see the vehicle information API page for current rates.',
      },
    ],
  },
  {
    id: 'plan-changes',
    title: '8. Plan changes',
    blocks: [
      {
        type: 'p',
        text: 'You can upgrade your plan at any time. The extra cost will be adjusted for the remaining period where possible. Downgrades take effect from the next renewal, and no refund is given for the difference in the current period.',
      },
    ],
  },
  {
    id: 'how-to-request-a-refund',
    title: '9. How to request a refund',
    blocks: [
      {
        type: 'p',
        text: 'Send your request to rtosarthi@gmail.com with your registered name, phone number, payment date and amount, payment reference or invoice number, and the reason. We will review it and reply within [3–5] business days.',
      },
    ],
  },
  {
    id: 'refund-processing',
    title: '10. Refund processing',
    blocks: [
      {
        type: 'p',
        text: 'Approved refunds are returned to the original payment method (bank, card, UPI or wallet). They usually reach your account within [7–10] business days after approval, depending on your bank or payment provider. GST on a refunded amount will be adjusted as required by tax rules.',
      },
    ],
  },
  {
    id: 'changes-to-this-policy',
    title: '11. Changes to this policy',
    blocks: [
      {
        type: 'p',
        text: 'We may update this policy from time to time. The latest version is always on this page, and the "Last updated" date shows when it last changed. Changes do not affect payments you made before the update.',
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

export default function RefundPolicy() {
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
                Refund &amp; Cancellation Policy
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 sm:mt-15 font-display text-3xl font-extrabold text-white sm:text-4xl">Refund &amp; Cancellation Policy</h1>
          {/* <p className="mt-3 text-sm font-bold italic text-white/90">Last updated: {LAST_UPDATED}</p> */}

        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block">
              <nav
                aria-label="Refund and cancellation policy sections"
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
                      12. Contact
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
                  12. Contact
                </h2>
                <p className={cn(bodyMuted, 'mb-3')}>
                  For any billing, cancellation or refund question:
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
                  You can also use our{' '}
                  <a
                    href="/contact"
                    className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                  >
                    Contact page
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