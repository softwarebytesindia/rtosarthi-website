import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconCar, IconWallet, IconShield, IconChart, IconBell, IconCode, IconMapPin, IconDocument } from '../components/Icons'
import { challanApiFaqs } from '../data/challanApi'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const requestExample = `{
  "vehicleNumber": "UP16DK5408"
}`

const responseExample = `{
  "success": true,
  "message": "Challan details fetched successfully",
  "vehicleNumber": "UP16DK5408",
  "data": {
    "pendingCount": 2,
    "pendingAmount": 3500,
    "challans": [
      {
        "challanNo": "UP24851007230915123456",
        "challanDate": "15-Sep-2026 18:42",
        "amount": 2000,
        "offence": "DRIVING WITHOUT VALID INSURANCE",
        "place": "SECTOR 18, NOIDA, UTTAR PRADESH",
        "authority": "TRAFFIC POLICE, GAUTAM BUDDH NAGAR",
        "status": "PENDING"
      },
      {
        "challanNo": "DL11223344556677889900",
        "challanDate": "02-Aug-2026 09:15",
        "amount": 1500,
        "offence": "OVER SPEEDING (LMV)",
        "place": "RING ROAD, NEW DELHI, DELHI",
        "authority": "DELHI TRAFFIC POLICE",
        "status": "PENDING"
      },
      {
        "challanNo": "UP24851007230312654321",
        "challanDate": "12-Mar-2026 11:05",
        "amount": 500,
        "offence": "NO PARKING",
        "place": "ATTA MARKET, NOIDA, UTTAR PRADESH",
        "authority": "TRAFFIC POLICE, GAUTAM BUDDH NAGAR",
        "status": "PAID"
      }
    ]
  }
}`

export default function ChallanApiIndia() {
  return (
    <ProductLanding
      hero={{
        title: 'Challan API India — Check Pending & Paid E-Challans of Any Vehicle Number',
        intro: 'The RTO Sarthi challan API returns the pending challan count and amount of any Indian vehicle number, with each challan’s number, date, fine, offence, place, issuing authority and paid or pending status, as JSON in seconds.',
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Get Pricing', href: '/contact' },
      ]}
      overview={{
        label: 'E-challan details by API',
        title: 'Know every challan on a vehicle before it becomes your problem',
        description: 'For used vehicle dealers, fleets, lenders, insurers and mobility apps.',
        paragraphs: [
          <>
            Pending challans follow the vehicle, not the driver. A dealer who buys a car with ₹10,000 of unpaid
            fines, a fleet owner whose driver collected challans in three states, or an RTO agent whose transfer is
            held up by an old challan all find out {s('too late')}, after the money has changed hands or the work
            has stopped.
          </>,
          <>
            The {s('RTO Sarthi challan API')} takes a vehicle number and returns{' '}
            {s('how many challans are pending and how much is due')}, followed by every challan with its{' '}
            {s('number, date, fine amount, offence, place, issuing authority and status')}, including paid and
            disposed ones. Your software can show the dues, block a deal or alert a fleet manager automatically, for
            cars, bikes and commercial vehicles across India.
          </>,
          <>
            The challan API is for checking challans only. Challans are paid through the official e-challan channels.
            Want alerts when a new challan is issued? See the{' '}
            <Link to="/e-challan-api" className={linkClass}>e-challan API</Link>.
            Need RC, insurance, PUC and fitness for the same vehicle? See the{' '}
            <Link to="/vehicle-information-api" className={linkClass}>vehicle information API</Link>. Not a
            developer? Check challan status in{' '}
            <Link to="/vehicle-information-software" className={linkClass}>vehicle information software</Link>.
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the e-challan, Vahan or Parivahan portal
            and is not affiliated with the Ministry of Road Transport and Highways, NIC or any traffic police
            department. Use of the API is subject to our{' '}
            <Link to="/api-terms-of-use" className={linkClass}>API terms of use</Link>.
          </span>,
        ],
      }}
      steps={{
        title: 'How the challan API works',
        description: 'Live in your software, usually the same day.',
        items: [
          { title: 'Get a quote & API key', description: 'Tell us your monthly volume and use case. We share pricing and create a private API key.' },
          { title: 'Send a vehicle number', description: 'Your app, dealer system or fleet software sends the vehicle number, one at a time or on a schedule.' },
          { title: 'Show or act on challans', description: 'Show the pending amount, list each challan, or alert your team when a new challan appears.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'Challan details in the API response',
        description: 'pendingCount and pendingAmount give the summary. Each item in challans has the number, date, amount, offence, place, authority and status.',
        blocks: [
          { label: 'Request', code: requestExample },
          { label: 'JSON response', code: responseExample },
        ],
        note: 'Sample data. Details are returned wherever they are available on the challan record. Your integration guide lists the exact fields.',
      }}
      features={{
        label: 'Use cases',
        title: 'What businesses do with a challan API',
        description: 'Find fines early, before they cost you a deal, a transfer or a court date.',
        items: [
          { icon: <IconCar />, variant: 'brand', title: 'Used vehicle purchase', description: 'See pending challans before you buy, and deduct the dues from the price or ask the seller to clear them.' },
          { icon: <IconChart />, variant: 'accent', title: 'Fleet fine tracking', description: 'Check every truck, cab or bus daily and catch new challans before they pile up or reach court.' },
          { icon: <IconBell />, variant: 'success', title: 'Challan alerts in your app', description: 'Notify car and bike owners in your app the moment a new challan is recorded on their vehicle.' },
          { icon: <IconDocument />, variant: 'brand', title: 'RTO transfer & NOC work', description: 'Check challans before ownership transfer, NOC or renewal, where pending challans must be cleared first.' },
          { icon: <IconWallet />, variant: 'accent', title: 'Vehicle loans & repossession', description: 'Know the dues on a vehicle before you finance it or before you resell a repossessed one.' },
          { icon: <IconShield />, variant: 'success', title: 'Insurance & risk scoring', description: 'Use offence history such as over-speeding or drunk driving as an input to motor risk scoring.' },
          { icon: <IconCode />, variant: 'brand', title: 'Simple JSON for developers', description: 'One request per vehicle number with a clear summary and challan list, plus help on WhatsApp.' },
          { icon: <IconMapPin />, variant: 'accent', title: 'All vehicle types, across India', description: 'Cars, two-wheelers, trucks, buses and autos, with challans from states and cities across India.' },
        ],
      }}
      checklist={{
        id: 'details',
        label: 'Challan details',
        title: 'Challan details in every response',
        description: 'Summary of dues plus the full challan list for the vehicle.',
        listTitle: 'Details returned',
        items: [
          'Pending challan count', 'Total pending amount', 'Challan number', 'Challan date & time',
          'Fine amount', 'Offence / violation', 'Place & state', 'Issuing authority',
          'Status: pending, paid or disposed', 'Paid & disposed history',
        ],
        note: 'Details are returned wherever they are available on the challan record. Pricing depends on your search volume: contact us for a quote.',
      }}
      audiences={{
        title: 'Who uses the challan API?',
        description: 'Any business that is affected by fines on a vehicle.',
        items: [
          'Used car & bike dealers and marketplaces', 'Fleet, cab, truck & logistics operators', 'Vehicle loan & NBFC companies',
          'Motor insurance companies & brokers', 'RTO agents & vehicle service providers', 'Car, mobility & fleet app developers',
        ],
      }}
      related={[
        { to: '/e-challan-api', label: 'E-challan API' },
        { to: '/vehicle-information-api', label: 'Vehicle information API' },
        { to: '/vehicle-verification-api', label: 'Vehicle verification API' },
        { to: '/vehicle-insurance-api', label: 'Vehicle insurance API' },
        { to: '/vehicle-puc-details-api', label: 'Vehicle PUC details API' },
        { to: '/vehicle-information-software', label: 'Vehicle information software' },
      ]}
      faq={{
        title: 'Challan API India — FAQ',
        description: 'Challan details, coverage, payment and pricing.',
        items: challanApiFaqs,
      }}
      cta={{
        title: 'Check challans of any vehicle number by API',
        text: 'Contact RTO Sarthi on call or WhatsApp with your monthly volume for pricing and an API key, and show pending and paid challans in your software.',
      }}
    />
  )
}
