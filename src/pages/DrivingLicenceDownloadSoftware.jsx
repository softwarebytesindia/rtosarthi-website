import { Link } from 'react-router-dom'
import RelatedSolutions from '../components/RelatedSolutions'
import SectionHeading from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import FeatureIcon from '../components/FeatureIcon'
import Button from '../components/Button'
import {
  IconDocument,
  IconCheck,
  IconClock,
  IconWhatsApp,
  IconUsers,
  IconShield,
  IconMapPin,
  IconCar,
} from '../components/Icons'
import { dlDownloadFaqs } from '../data/dlDownload'
import {
  container,
  section,
  glassCard,
  sectionMuted,
  bodyMuted,
  grid3,
  ctaBand,
  cn,
} from '../lib/styles'

const steps = [
  {
    step: '01',
    title: 'Enter DL number & DOB',
    description: 'Open DL details in RTO Sarthi and type the driving licence number and the holder’s date of birth.',
  },
  {
    step: '02',
    title: 'See licence details',
    description: 'Name, status, validity, vehicle classes (COV), issuing RTO and address appear in seconds.',
  },
  {
    step: '03',
    title: 'Download the PDF',
    description: 'Download the licence details as a PDF. Print it, keep it in the client file or share it on WhatsApp.',
  },
]

const features = [
  {
    icon: <IconDocument />,
    variant: 'brand',
    title: 'Complete licence details in one PDF',
    description:
      'Holder name, date of birth, status, validity, vehicle classes, issuing RTO, address and photo on one clean page.',
  },
  {
    icon: <IconClock />,
    variant: 'accent',
    title: 'See validity at a glance',
    description:
      'Non-transport and transport validity show whether the licence is active, expired or due for renewal.',
  },
  {
    icon: <IconCar />,
    variant: 'success',
    title: 'Vehicle classes (COV)',
    description:
      'See every class on the licence, like MCWG, LMV, LMV-TR or HGMV, with its issue date, before class addition or hiring.',
  },
  {
    icon: <IconMapPin />,
    variant: 'brand',
    title: 'Any state of India',
    description:
      'Download details of driving licences issued by RTOs in any Indian state or union territory.',
  },
  {
    icon: <IconWhatsApp />,
    variant: 'whatsapp',
    title: 'Share on WhatsApp',
    description:
      'The DL details download as a normal PDF. Share it with your client on WhatsApp or email in one tap.',
  },
  {
    icon: <IconShield />,
    variant: 'accent',
    title: 'Part of your RTO software',
    description:
      'DL download sits inside RTO Sarthi, next to your client records, renewals and WhatsApp reminders.',
  },
]

const dlFields = [
  'Driving licence number',
  'Holder name',
  'Father’s / husband’s name',
  'Date of birth',
  'Licence status',
  'Date of issue',
  'Non-transport validity',
  'Transport validity',
  'Vehicle classes (COV)',
  'COV issue dates',
  'Issuing RTO',
  'Address',
  'Photo',
]

const audiences = [
  'RTO agents and consultants',
  'Driving schools',
  'Insurance agents and POSPs',
  'Fleet and transport operators',
  'Cab and vehicle rental businesses',
  'HR and driver hiring agencies',
]

export default function DrivingLicenceDownloadSoftware() {
  return (
    <>
      <PageHero title="Driving Licence Download Software — Download DL Details by DL Number">
        <Button href="/contact" variant="primary" size="lg">
          Start Free Trial
        </Button>
        <Button href="/contact" variant="ghost" size="lg">
          Book Demo
        </Button>
      </PageHero>

      <section className={cn(section, 'bg-white')} id="what-is-dl-download-software">
        <div className={container}>
          <SectionHeading
            label="Overview"
            title="Driving licence download software for RTO agents"
            description="Download the details of any driving licence as a PDF, inside the software you already use for RTO work."
          />
          <div className="mx-auto max-w-3xl space-y-5">
            <p className={cn(bodyMuted, 'font-medium text-slate-700')}>
              Enter a DL number and date of birth and download the licence details as a PDF in seconds: holder name,
              status, validity, vehicle classes, issuing RTO, address and photo.
            </p>
            <p className={bodyMuted}>
              DL renewal, duplicate DL, address change and class addition all start with the details of the existing
              licence. When the client has lost the card or only has a faded photo, the RTO agent loses time before
              the work can start.
            </p>
            <p className={bodyMuted}>
              <strong className="text-slate-700">RTO Sarthi driving licence download software</strong> solves this.
              Enter the DL number and date of birth and{' '}
              <strong className="text-slate-700">download the licence details as a PDF</strong>. DL download is part
              of RTO Sarthi, the software made specifically for{' '}
              <strong className="text-slate-700">RTO agents</strong>, along with{' '}
              <Link to="/driving-licence-software" className="font-semibold text-brand-800 hover:underline">
                driving licence software
              </Link>{' '}
              to manage DL work and{' '}
              <Link to="/rc-download-software" className="font-semibold text-brand-800 hover:underline">
                RC download
              </Link>{' '}
              for vehicles.
            </p>
          </div>
        </div>
      </section>

      <section className={cn(section, sectionMuted)} id="how-to-download-dl">
        <div className={container}>
          <SectionHeading
            label="How it works"
            title="How to download a driving licence by DL number"
            description="Three steps, a few seconds."
          />
          <div className={grid3}>
            {steps.map((item) => (
              <div key={item.step} className={`${glassCard} text-center`}>
                <div className="flex justify-center pt-4">
                  <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">
                    {item.step}
                  </span>
                </div>
                <div className="px-4 pb-4">
                  <h3 className="font-display mb-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className={bodyMuted}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={section} id="features">
        <div className={container}>
          <SectionHeading
            label="Features"
            title="Why RTO agents use RTO Sarthi to download DL details"
            description="Built for agents and driving schools who handle driving licence work every day."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
            {features.map((item) => (
              <div key={item.title} className={`${glassCard} flex gap-4 p-6`}>
                <FeatureIcon icon={item.icon} variant={item.variant} className="mb-0 shrink-0" />
                <div>
                  <h3 className="font-display mb-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className={bodyMuted}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={cn(section, sectionMuted)} id="dl-details">
        <div className={container}>
          <SectionHeading
            label="DL PDF"
            title="What the driving licence PDF contains"
            description="Every detail you need for DL work, from one search."
          />
          <div className="mx-auto grid max-w-4xl gap-3 md:grid-cols-[1fr_1.4fr] lg:gap-3.5">
            <div className={cn(glassCard, 'flex flex-col items-center justify-center p-6 text-center')}>
              <span className="text-sm font-semibold uppercase tracking-widest text-accent-600">Pricing</span>
              <span className="my-1 text-2xl font-bold tracking-tight text-brand-950 lg:text-3xl">
                Contact us
              </span>
              <p className={bodyMuted}>Call or WhatsApp us for DL download pricing and a free trial.</p>
              <Button href="/contact" variant="primary" className="mt-4">
                Get Started
              </Button>
            </div>
            <div className={cn(glassCard, 'p-6')}>
              <h3 className="font-display mb-3 text-lg font-semibold text-slate-900">DL details in the PDF</h3>
              <ul className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                {dlFields.map((f) => (
                  <li key={f} className="flex gap-1.5 text-sm text-slate-700 sm:text-base">
                    <span className="mt-0.5 shrink-0 text-emerald-600 [&_svg]:h-3.5 [&_svg]:w-3.5">
                      <IconCheck />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-slate-600 sm:text-sm">
                Details are shown wherever they are available on the licence record. The PDF is a
                computer-generated copy for reference and client records. It does not replace the original DL or
                the DigiLocker / mParivahan digital licence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={section} id="who-is-it-for">
        <div className={container}>
          <SectionHeading
            label="Who it is for"
            title="Who uses driving licence download software?"
            description="Made for RTO agents, and useful for anyone who checks driving licences regularly."
          />
          <div className={grid3}>
            {audiences.map((a) => (
              <div key={a} className={`${glassCard} flex items-center gap-2.5 p-4`}>
                <FeatureIcon icon={<IconUsers />} variant="brand" size="sm" className="mb-0" />
                <span className="text-sm font-medium text-slate-700 sm:text-base">{a}</span>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
            <Link to="/driving-licence-software" className={cn(glassCard, 'flex gap-4 p-6')}>
              <FeatureIcon icon={<IconDocument />} variant="accent" className="mb-0 shrink-0" />
              <div>
                <h3 className="font-display mb-2 text-lg font-semibold text-slate-900">Driving licence software</h3>
                <p className={bodyMuted}>
                  Manage learner and driving licence applications, renewals and client follow-ups.
                </p>
              </div>
            </Link>
            <Link to="/driving-license-verification-api-india" className={cn(glassCard, 'flex gap-4 p-6')}>
              <FeatureIcon icon={<IconShield />} variant="brand" className="mb-0 shrink-0" />
              <div>
                <h3 className="font-display mb-2 text-lg font-semibold text-slate-900">Driving license verification API</h3>
                <p className={bodyMuted}>
                  Verify driving licences automatically in your own app, website or onboarding system.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className={cn(section, sectionMuted)} id="faq">
        <div className={container}>
          <SectionHeading
            label="FAQ"
            title="Driving licence download software — FAQ"
            description="Answers about downloading DL details by DL number, validity and usage."
          />
          <div className="mx-auto max-w-3xl space-y-5">
            {dlDownloadFaqs.map((f) => (
              <details key={f.q} className={`${glassCard} group p-5`}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-base font-semibold text-slate-900">
                  <h3 className="font-display text-lg font-semibold">{f.q}</h3>
                  <span className="text-brand-700 transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className={cn(bodyMuted, 'mt-2')}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedSolutions className="bg-white" />

      <section className={section}>
        <div className={container}>
          <div className={ctaBand}>
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(250,86,8,0.2),transparent_45%)]"
              aria-hidden
            />
            <div className="relative z-10">
              <div className="mb-2 flex justify-center text-white/90 [&_svg]:h-6 [&_svg]:w-6">
                <IconDocument />
              </div>
              <h2 className="mb-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Download driving licence details in seconds
              </h2>
              <p className="mx-auto mb-6 max-w-xl text-base text-white/90 sm:text-lg">
                Start your free trial of RTO Sarthi, the driving licence download software for RTO agents, and
                download your first DL today.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Button href="/contact" variant="secondary" size="lg">
                  Start Free Trial
                </Button>
                <Button href="/contact" variant="ghost" size="lg">
                  Book Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
