import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconSearch, IconPhone, IconWhatsApp, IconUsers, IconExcel, IconShield, IconCar, IconBell } from '../components/Icons'
import { vehicleNumberToMobileFaqs } from '../data/vehicleNumberToMobile'
import { LOOKUP_PRICE } from '../data/vehicleInfo'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

export default function VehicleNumberToMobileSoftware() {
  return (
    <ProductLanding
      hero={{
        title: 'Vehicle Number to Owner Mobile Number Software — Find Your Client by Vehicle Number',
        intro: 'RTO Sarthi links every vehicle number to its owner’s name and mobile number. Type the vehicle number and get your client’s mobile number, their other vehicles and every expiry date in seconds, then call or WhatsApp them from the same screen.',
      }}
      overview={{
        label: 'Vehicle number to mobile number',
        title: 'Stop searching registers for a client’s phone number',
        description: 'One vehicle number, one search, the right client.',
        paragraphs: [
          <>
            An RTO agent or insurance agent remembers vehicles by number, but the owner’s mobile number sits in a
            diary, an old Excel sheet or someone’s phone. When insurance is about to expire, finding who to call
            takes longer than the call.
          </>,
          <>
            {s('RTO Sarthi')} keeps the {s('vehicle number, owner name and mobile number together')}. Search the
            vehicle number and the client opens with their mobile number, all their vehicles and the{' '}
            {s('tax, fitness, permit, PUC and insurance')} dates. Call them, message them on WhatsApp, or let RTO
            Sarthi send the renewal reminder automatically.
          </>,
          <>
            To add a new vehicle quickly, search it with{' '}
            <Link to="/vehicle-details-software" className={linkClass}>vehicle details software</Link> from{' '}
            {LOOKUP_PRICE} to fill the owner, model and expiry dates, then add the client’s mobile number once. To
            manage the full client relationship, see{' '}
            <Link to="/rto-agent-crm-software" className={linkClass}>RTO agent CRM software</Link>.
          </>,
          <span className="text-sm">
            RTO Sarthi does not sell or reveal the mobile numbers of vehicle owners who are not your clients. The
            mobile number on the official registration record is personal data and is not shown. RTO Sarthi is an
            independent private software company. It is not the Vahan or Parivahan portal and is not affiliated with
            the Ministry of Road Transport and Highways or NIC.
          </span>,
        ],
      }}
      steps={{
        title: 'How vehicle number to mobile number works',
        description: 'Set it up once. Find any client by vehicle number after that.',
        items: [
          { title: 'Add or import your vehicles', description: 'Import your Excel register or add vehicles with the client’s name and mobile number.' },
          { title: 'Search the vehicle number', description: 'Type the vehicle number on PC, Android or iPhone and the client opens with their mobile number.' },
          { title: 'Call, WhatsApp or remind', description: 'Call the owner, message them on WhatsApp or let automatic reminders go before expiry.' },
        ],
      }}
      features={{
        label: 'Features',
        title: 'Every vehicle linked to the right owner and mobile number',
        description: 'Built for people who handle many vehicles for many clients.',
        items: [
          { icon: <IconSearch />, variant: 'brand', title: 'Search by vehicle number', description: 'Type a full or partial vehicle number and open the owner with their mobile number.' },
          { icon: <IconPhone />, variant: 'accent', title: 'Search by mobile or name', description: 'Search the mobile number or owner name to see every vehicle that client has with you.' },
          { icon: <IconWhatsApp />, variant: 'whatsapp', title: 'Call or WhatsApp', description: 'Reach the owner in one tap from the client screen, on phone or PC.' },
          { icon: <IconBell />, variant: 'success', title: 'Automatic reminders', description: 'WhatsApp reminders go to the saved mobile number before tax, fitness, permit, PUC or insurance expiry.' },
          { icon: <IconCar />, variant: 'brand', title: 'Fill vehicle details fast', description: `Search a new vehicle from ${LOOKUP_PRICE} to fill owner, model, chassis and expiry dates automatically.` },
          { icon: <IconExcel />, variant: 'accent', title: 'Excel import', description: 'Bring your existing register of vehicle numbers and mobile numbers in one upload.' },
          { icon: <IconUsers />, variant: 'success', title: 'Staff logins', description: 'Staff find clients by vehicle number on their own login, with limited access you control.' },
          { icon: <IconShield />, variant: 'brand', title: 'Private to your account', description: 'Your clients’ mobile numbers are never shown to other RTO Sarthi users.' },
        ],
      }}
      checklist={{
        id: 'pricing',
        label: 'What you get',
        title: 'Your vehicle and mobile number register, on every device',
        description: 'Free trial. Online with automatic backup.',
        listTitle: 'Saved with every vehicle number',
        items: [
          'Owner name', 'Owner mobile number', 'Other vehicles of the same owner', 'Maker & model',
          'Chassis & engine number', 'Tax validity', 'Fitness validity', 'Permit validity',
          'PUC validity', 'Insurance validity', 'Pending balance', 'Work & payment history',
        ],
        note: 'Mobile numbers are the ones you or your staff save or import. RTO Sarthi does not provide the mobile numbers of other vehicle owners.',
      }}
      audiences={{
        title: 'Who uses vehicle number to mobile number software?',
        description: 'Anyone who needs to reach the owner of a vehicle they handle.',
        items: [
          'RTO agents & consultants', 'Insurance agents & POSPs', 'PUC centres',
          'New & used vehicle dealers', 'Vehicle financers & loan agents', 'Fleet & transport operators',
        ],
      }}
      related={[
        { to: '/vehicle-details-software', label: 'Vehicle details software' },
        { to: '/rto-agent-crm-software', label: 'RTO agent CRM software' },
        { to: '/vehicle-document-expiry-reminder-software', label: 'Expiry reminder software' },
      ]}
      faq={{
        title: 'Vehicle number to owner mobile number — FAQ',
        description: 'How it works, privacy and setup.',
        items: vehicleNumberToMobileFaqs,
      }}
      cta={{
        title: 'Find any client by vehicle number',
        text: 'Start your free trial of RTO Sarthi, import your register and reach every vehicle owner in one search.',
      }}
    />
  )
}
