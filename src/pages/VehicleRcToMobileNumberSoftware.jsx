import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconSearch, IconPhone, IconWhatsApp, IconUsers, IconShield, IconCar, IconBell, IconDocument } from '../components/Icons'
import { rcToMobileSoftwareFaqs } from '../data/rcToMobileSoftware'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

export default function VehicleRcToMobileNumberSoftware() {
  return (
    <ProductLanding
      hero={{
        title: 'Vehicle RC to Mobile Number Software — Owner Mobile Number with Full RC Details',
        intro: 'Type a vehicle number in RTO Sarthi and get the complete RC details with the owner’s registered mobile number on one screen. Save the vehicle as a client in one click, then call, WhatsApp or send renewal reminders. For verified RTO agents, insurance agents, dealers and financers.',
      }}
      buttons={[
        { label: 'Get Access', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'RC to mobile number',
        title: 'Full RC details and the owner’s mobile number in one search',
        description: 'No second portal, no asking the customer again.',
        paragraphs: [
          <>
            When a customer brings a vehicle for insurance, transfer, loan or renewal, you need two things: the RC
            details and a mobile number that really belongs to the owner. Usually that means one search for the RC and
            a phone call to ask for the number, which may be old or belong to someone else.
          </>,
          <>
            {s('RTO Sarthi RC to mobile number software')} does both in one search. Enter the vehicle number and see
            the {s('owner name, registered mobile number')}, address, maker and model, chassis and engine number,
            registration date, financer and the {s('insurance, fitness, tax and PUC validity')}. Vehicles from{' '}
            {s('every state of India')} are covered.
          </>,
          <>
            The search is part of the RTO Sarthi software, so the result is not a dead end. {s('Save the vehicle as a client in one click')}{' '}
            with the mobile number filled in, start the work, and let RTO Sarthi send WhatsApp reminders before each
            document expires.
          </>,
          <>
            {s('For verified businesses only.')} The mobile number search is turned on after business KYC with your
            GST or business proof, for lawful use with your own customers. Spam, telemarketing, harassment and resale
            of data are not allowed. Building your own app? Use the{' '}
            <Link to="/rc-to-mobile-number-api" className={linkClass}>RC to mobile number API</Link>. To find clients
            you have already saved, see{' '}
            <Link to="/vehicle-number-to-mobile-number-software" className={linkClass}>
              vehicle number to mobile number software
            </Link>
            .
          </>,
          <span className="text-sm">
            The mobile number is shown wherever it is available on the vehicle record. RTO Sarthi is an independent
            private software company. It is not the Vahan or Parivahan portal and is not affiliated with the Ministry
            of Road Transport and Highways or NIC.
          </span>,
        ],
      }}
      steps={{
        title: 'How RC to mobile number search works',
        description: 'Verify once. Search any vehicle after that.',
        items: [
          { title: 'Complete business KYC', description: 'Share your GST or business proof and how you will use the data. We turn on the search for your account.' },
          { title: 'Enter the vehicle number', description: 'Type the RC number on PC, Android or iPhone and get full RC details with the owner’s mobile number.' },
          { title: 'Save, call or remind', description: 'Save the vehicle as a client in one click, call or WhatsApp the owner, and get automatic expiry reminders.' },
        ],
      }}
      features={{
        label: 'Features',
        title: 'More than a mobile number',
        description: 'The RC search, the owner contact and your RTO work in one software.',
        items: [
          { icon: <IconSearch />, variant: 'brand', title: 'Search by RC number', description: 'Enter any vehicle number from any state and get the RC details in seconds.' },
          { icon: <IconPhone />, variant: 'accent', title: 'Registered mobile number', description: 'See the owner’s registered mobile number next to the owner name, wherever it is on record.' },
          { icon: <IconDocument />, variant: 'success', title: 'Complete RC details', description: 'Owner, address, model, chassis, engine, registration date, financer and every validity date.' },
          { icon: <IconUsers />, variant: 'brand', title: 'Save as client in one click', description: 'Owner, mobile, model and expiry dates fill automatically. No typing.' },
          { icon: <IconWhatsApp />, variant: 'whatsapp', title: 'Call or WhatsApp', description: 'Reach the owner in one tap from the result, on phone or PC.' },
          { icon: <IconBell />, variant: 'accent', title: 'Automatic reminders', description: 'WhatsApp reminders before insurance, tax, fitness, permit or PUC expiry.' },
          { icon: <IconCar />, variant: 'success', title: 'Ownership check', description: 'Confirm the person in front of you is the registered owner before a loan, policy or purchase.' },
          { icon: <IconShield />, variant: 'brand', title: 'Verified access only', description: 'Turned on only for KYC-verified businesses, with every search logged on your account.' },
        ],
      }}
      checklist={{
        id: 'details',
        label: 'What you get',
        title: 'Details shown for every vehicle number',
        description: 'Everything on one screen, ready to save.',
        listTitle: 'Details shown',
        items: [
          'Owner name', 'Registered mobile number', 'Father’s name', 'Address',
          'Maker & model', 'Vehicle class & fuel', 'Chassis number', 'Engine number',
          'Registration date & RTO', 'Financer', 'Insurance company & validity', 'Fitness, tax & PUC validity',
        ],
        note: 'Details are shown wherever they are available on the vehicle record. Available only to verified businesses after KYC. Contact us for pricing based on your monthly searches.',
      }}
      audiences={{
        title: 'Who uses vehicle RC to mobile number software?',
        description: 'Verified businesses that work with vehicle owners every day.',
        items: [
          'RTO agents & consultants', 'Insurance agents & POSPs', 'New & used vehicle dealers',
          'Vehicle financers & NBFC agents', 'Fleet & transport operators', 'PUC centres',
        ],
      }}
      related={[
        { to: '/rc-to-mobile-number-api', label: 'RC to mobile number API' },
        { to: '/vehicle-number-to-mobile-number-software', label: 'Vehicle number to mobile number software' },
        { to: '/vehicle-details-software', label: 'Vehicle details software' },
        { to: '/rc-verification-software', label: 'RC verification software' },
      ]}
      faq={{
        title: 'Vehicle RC to mobile number software — FAQ',
        description: 'What you get, who can use it, allowed use and pricing.',
        items: rcToMobileSoftwareFaqs,
      }}
      cta={{
        title: 'Get RC details with the owner’s mobile number',
        text: 'Contact RTO Sarthi on call or WhatsApp with your business details to complete KYC and turn on RC to mobile number search.',
      }}
    />
  )
}
