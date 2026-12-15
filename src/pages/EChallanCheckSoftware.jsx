import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconSearch, IconWallet, IconDocument, IconClock, IconCar, IconMapPin, IconUsers, IconCode } from '../components/Icons'
import { eChallanSoftwareFaqs } from '../data/eChallanSoftware'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

export default function EChallanCheckSoftware() {
  return (
    <ProductLanding
      hero={{
        label: 'RTO Sarthi — E-Challan Check Software',
        title: 'E-Challan Check Software for Transporters — Bulk Check Challan Status of All Your Vehicles',
        intro: 'Search multiple vehicle numbers together and see which trucks, buses and cabs have pending challans, how much is due, and the date, offence and place of each one. Use it as ready software, or connect the e-challan API to your own system.',
        tags: ['Bulk Vehicle Search', 'Pending & Paid Challans', 'Fine Amount', 'For Transporters', 'API Available'],
      }}
      buttons={[
        { label: 'Book Demo', href: '/contact' },
        { label: 'Get API Access', href: '/contact' },
      ]}
      overview={{
        label: 'Bulk challan check',
        title: 'Check your whole fleet’s challans in one search',
        description: 'No more searching every truck number one by one.',
        paragraphs: [
          <>
            A transporter’s vehicles cross many cities and states, and any of them can collect a challan on the way.
            Drivers do not always report it, and checking 50 or 100 vehicles one at a time takes hours. So challans
            stay hidden until {s('a vehicle is stopped, a court notice arrives or RTO work gets stuck')}.
          </>,
          <>
            With {s('RTO Sarthi e-challan check software')} you add your list of vehicle numbers and{' '}
            {s('check the challan status of all of them together')}. See which vehicles are clear and which have dues,
            then open any vehicle for the challan number, date, fine amount, offence, place and status.
          </>,
          <>
            Already running a transport management system or ERP? Our{' '}
            <Link to="/e-challan-api" className={linkClass}>e-challan API</Link> brings the same challan details into
            your own software. To keep fitness, permit, insurance, PUC and tax on time as well, see{' '}
            <Link to="/vehicle-document-expiry-reminder-software" className={linkClass}>
              vehicle document expiry reminder software
            </Link>
            .
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the e-challan, Vahan or Parivahan portal
            and is not affiliated with the Ministry of Road Transport and Highways, NIC or any traffic police
            department.
          </span>,
        ],
      }}
      steps={{
        title: 'How to check challans of multiple vehicles',
        description: 'From vehicle list to pending dues in three steps.',
        items: [
          { title: 'Add your vehicle numbers', description: 'Enter one vehicle number, or a list of your trucks, buses and cabs for bulk search.' },
          { title: 'Run the challan check', description: 'RTO Sarthi checks the challan status of every vehicle in your list.' },
          { title: 'See dues and act', description: 'Find vehicles with pending challans, open the details and clear them through the official channels.' },
        ],
      }}
      features={{
        title: 'Why transporters check challans with RTO Sarthi',
        description: 'Know every fine on your fleet, and act before it grows.',
        items: [
          { icon: <IconSearch />, variant: 'brand', title: 'Bulk vehicle search', description: 'Check challan status for multiple vehicle numbers together instead of one by one.' },
          { icon: <IconWallet />, variant: 'accent', title: 'Pending amount', description: 'See how many challans are pending on each vehicle and the total amount due.' },
          { icon: <IconDocument />, variant: 'success', title: 'Full challan details', description: 'Challan number, date, fine, offence, place and issuing authority for every challan.' },
          { icon: <IconClock />, variant: 'brand', title: 'Pending, paid & disposed', description: 'Check that a paid challan is really closed, and see the vehicle’s past challans.' },
          { icon: <IconUsers />, variant: 'accent', title: 'Find the driver responsible', description: 'Match the challan’s date, time and place with your trip register to see who was driving.' },
          { icon: <IconMapPin />, variant: 'success', title: 'Challans across India', description: 'See e-challans issued to your vehicles in other states and cities, not only your home state.' },
          { icon: <IconCar />, variant: 'brand', title: 'Every vehicle type', description: 'Trucks, trailers, buses, cabs, pickups, cars and two-wheelers.' },
          { icon: <IconCode />, variant: 'accent', title: 'API for your own system', description: 'Connect challan status to your TMS, ERP or fleet app with the RTO Sarthi e-challan API.' },
        ],
      }}
      checklist={{
        id: 'details',
        label: 'What you can check',
        title: 'Challan details for every vehicle',
        description: 'Contact us with your fleet size for pricing and a demo.',
        listTitle: 'Challan details shown',
        items: [
          'Pending challan count', 'Total pending amount', 'Challan number', 'Challan date & time',
          'Fine amount', 'Offence / violation', 'Place & state', 'Issuing authority',
          'Pending, paid or disposed status', 'Past challan history',
        ],
        note: 'Details are shown wherever they are available on the challan record. The software checks challan status only; challans are paid through official channels.',
      }}
      audiences={{
        title: 'Who needs e-challan check software?',
        description: 'Anyone responsible for more than a few vehicles.',
        items: [
          'Transporters & truck fleet owners', 'Logistics & delivery companies', 'Bus & school transport operators',
          'Cab & vehicle rental businesses', 'RTO agents handling transporter clients', 'Used commercial vehicle dealers',
        ],
      }}
      related={[
        { to: '/e-challan-api', label: 'E-challan API' },
        { to: '/challan-api-india', label: 'Challan API India' },
        { to: '/vehicle-document-expiry-reminder-software', label: 'Vehicle document expiry reminder software' },
        { to: '/national-permit-renewal-reminder-software', label: 'National permit renewal reminder software' },
        { to: '/vehicle-information-software', label: 'Vehicle information software' },
      ]}
      faq={{
        title: 'E-challan check software — FAQ',
        description: 'Bulk challan check, details shown, API and pricing.',
        items: eChallanSoftwareFaqs,
      }}
      cta={{
        title: 'Check challans on all your vehicles together',
        text: 'Contact RTO Sarthi on call or WhatsApp with your fleet size for a demo of bulk challan check, or ask for e-challan API access.',
      }}
    />
  )
}
