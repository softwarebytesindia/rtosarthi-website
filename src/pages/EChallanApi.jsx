import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconBell, IconChart, IconClock, IconUsers, IconCar, IconCode, IconMapPin, IconDocument } from '../components/Icons'
import { eChallanApiFaqs } from '../data/eChallanApi'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const requestExample = `{
  "vehicleNumber": "GJ01XT7731"
}`

const responseExample = `{
  "success": true,
  "message": "Challan details fetched successfully",
  "vehicleNumber": "GJ01XT7731",
  "data": {
    "pendingCount": 1,
    "pendingAmount": 1000,
    "challans": [
      {
        "challanNo": "GJ20501260112081234567",
        "challanDate": "08-Dec-2026 07:54",
        "amount": 1000,
        "offence": "RED LIGHT JUMPING",
        "place": "PALDI CHAR RASTA, AHMEDABAD, GUJARAT",
        "authority": "AHMEDABAD CITY TRAFFIC POLICE",
        "status": "PENDING"
      },
      {
        "challanNo": "GJ20501260611179876543",
        "challanDate": "17-Jun-2026 22:10",
        "amount": 500,
        "offence": "DRIVING WITHOUT SEAT BELT",
        "place": "SG HIGHWAY, AHMEDABAD, GUJARAT",
        "authority": "AHMEDABAD CITY TRAFFIC POLICE",
        "status": "PAID"
      }
    ]
  }
}`

export default function EChallanApi() {
  return (
    <ProductLanding
      hero={{
        title: 'E-Challan API — Check E-Challan Status & Get New Challan Alerts by Vehicle Number',
        intro: 'The RTO Sarthi e-challan API checks the electronic traffic challans on any Indian vehicle number and returns each e-challan’s number, date and time, fine, offence, place, issuing authority and pending, paid or disposed status as JSON, so your app can show dues and alert owners about new challans.',
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Get Pricing', href: '/contact' },
      ]}
      overview={{
        label: 'E-challan status by API',
        title: 'Camera challans arrive silently. Your software can catch them.',
        description: 'For fleet, rental, mobility and vehicle owner apps.',
        paragraphs: [
          <>
            An {s('e-challan')} is a traffic challan issued electronically, by a traffic officer’s handheld device or
            automatically from a traffic camera. It is linked to the {s('vehicle number')}, not the driver, so the
            registered owner is answerable even when someone else was driving. Many owners only find out when a fine
            has grown, a court notice arrives or an RTO transfer is blocked.
          </>,
          <>
            The {s('RTO Sarthi e-challan API')} lets your software check any vehicle number and get every e-challan
            with its {s('number, date and time, fine, offence, place, issuing authority and status')}. Check your
            vehicles on a schedule and you can {s('alert the owner, driver or fleet manager')} as soon as a new
            e-challan number appears, and use the date, time and place to match it with your own trip records.
          </>,
          <>
            The API is for checking e-challans only. E-challans are paid through the official e-challan channels.
            Checking dues before buying or financing a vehicle? See the{' '}
            <Link to="/challan-api-india" className={linkClass}>challan API India</Link> page. Not a developer? Check
            e-challan status in{' '}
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
        title: 'How to build e-challan alerts with the API',
        description: 'From API key to your first alert, usually the same day.',
        items: [
          { title: 'Get a quote & API key', description: 'Tell us how many vehicles you will check and how often. We share pricing and create a private API key.' },
          { title: 'Check vehicles on a schedule', description: 'Send each vehicle number to the API, for example once a day, and store the e-challan numbers returned.' },
          { title: 'Alert on new e-challans', description: 'When a new e-challan number appears, notify the owner, driver or fleet manager with the fine, offence, place and time.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'E-challan status in the API response',
        description: 'status shows whether each e-challan is pending, paid or disposed. challanDate includes the time, to match with trip or duty records.',
        blocks: [
          { label: 'Request', code: requestExample },
          { label: 'JSON response', code: responseExample },
        ],
        note: 'Sample data. Details are returned wherever they are available on the e-challan record. Your integration guide lists the exact fields.',
      }}
      features={{
        label: 'Use cases',
        title: 'What you can build with an e-challan API',
        description: 'Turn e-challans from a surprise into a notification.',
        items: [
          { icon: <IconBell />, variant: 'brand', title: 'New e-challan alerts', description: 'Notify vehicle owners in your app, by SMS or WhatsApp, as soon as a new e-challan shows up on their vehicle.' },
          { icon: <IconChart />, variant: 'accent', title: 'Fleet challan dashboard', description: 'See pending e-challans and amounts across every truck, cab and bus in one place, and clear them on time.' },
          { icon: <IconClock />, variant: 'success', title: 'Driver accountability', description: 'Match each e-challan’s date, time and place with trip and duty records to find the driver responsible.' },
          { icon: <IconUsers />, variant: 'brand', title: 'Car rental & self-drive', description: 'Check e-challans after every booking and recover fines from the customer who had the car.' },
          { icon: <IconCar />, variant: 'accent', title: 'Car & bike owner apps', description: 'Add an e-challan status screen to your vehicle, insurance, FASTag or service app.' },
          { icon: <IconDocument />, variant: 'success', title: 'RTO agents', description: 'Check e-challan status before transfer, NOC or renewal work and tell the client what to clear first.' },
          { icon: <IconCode />, variant: 'brand', title: 'Simple JSON for developers', description: 'One request per vehicle number with a summary and a list of e-challans, plus help on WhatsApp.' },
          { icon: <IconMapPin />, variant: 'accent', title: 'Officer & camera e-challans', description: 'E-challans from handheld devices and traffic cameras, from states and cities across India.' },
        ],
      }}
      checklist={{
        id: 'details',
        label: 'E-challan details',
        title: 'E-challan details in every response',
        description: 'Summary of dues plus every e-challan on the vehicle.',
        listTitle: 'Details returned',
        items: [
          'Pending e-challan count', 'Total pending amount', 'E-challan number', 'Date & time of offence',
          'Fine amount', 'Offence / violation', 'Place & state', 'Issuing authority',
          'Status: pending, paid or disposed', 'Paid & disposed history',
        ],
        note: 'Details are returned wherever they are available on the e-challan record. Pricing depends on your number of vehicles and check frequency: contact us for a quote.',
      }}
      audiences={{
        title: 'Who uses an e-challan API?',
        description: 'Businesses that need to know about e-challans as soon as they are issued.',
        items: [
          'Fleet, cab, truck & logistics operators', 'Car rental & self-drive companies', 'Vehicle owner, FASTag & insurance apps',
          'Corporate & school transport operators', 'RTO agents & vehicle service providers', 'Mobility & telematics developers',
        ],
      }}
      related={[
        { to: '/e-challan-check-software', label: 'E-challan check software' },
        { to: '/challan-api-india', label: 'Challan API India' },
        { to: '/vehicle-information-api', label: 'Vehicle information API' },
        { to: '/vehicle-document-expiry-reminder-software', label: 'Vehicle document expiry reminder software' },
        { to: '/vehicle-insurance-api', label: 'Vehicle insurance API' },
        { to: '/vehicle-information-software', label: 'Vehicle information software' },
      ]}
      faq={{
        title: 'E-challan API — FAQ',
        description: 'E-challan status, alerts, camera challans, payment and pricing.',
        items: eChallanApiFaqs,
      }}
      cta={{
        title: 'Check e-challan status and alert owners by API',
        text: 'Contact RTO Sarthi on call or WhatsApp with your number of vehicles for pricing and an API key, and catch every new e-challan early.',
      }}
    />
  )
}
