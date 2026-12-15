import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconCar, IconWallet, IconShield, IconChart, IconBell, IconCode, IconMapPin, IconDocument } from '../components/Icons'
import { challanApiFaqs, CHALLAN_API_PRICE } from '../data/challanApi'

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
        title: `Challan API India — Check Pending & Paid E-Challans by Vehicle Number, from ${CHALLAN_API_PRICE}`,
        intro: `The RTO Sarthi challan API returns the pending challan count and amount of any Indian vehicle number, with each challan’s number, date, fine, offence, place, issuing authority and paid or pending status, as JSON in seconds. Pricing starts at ${CHALLAN_API_PRICE} per vehicle check.`,
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Get Pricing', href: '/contact' },
      ]}
      overview={{
        label: 'E-challan details by API',
        title: 'Challan API for India: check traffic challans by vehicle number',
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
            <Link to="/vehicle-information-software" className={linkClass}>vehicle information software</Link>, or check
            many vehicles together with{' '}
            <Link to="/e-challan-check-software" className={linkClass}>e-challan check software</Link>.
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
        title: 'How to integrate the challan API',
        description: 'Live in your software, usually the same day.',
        items: [
          { title: 'Get a quote & API key', description: 'Tell us your monthly volume and use case. We share pricing and create a private API key.' },
          { title: 'Send a vehicle number', description: 'Your app, dealer system or fleet software sends the vehicle number, one at a time or on a schedule.' },
          { title: 'Show or act on challans', description: 'Show the pending amount, list each challan, or alert your team when a new challan appears.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'Challan API sample request and JSON response',
        description: 'pendingCount and pendingAmount give the summary. Each item in challans has the number, date, amount, offence, place, authority and status.',
        blocks: [
          { label: 'Request', code: requestExample },
          { label: 'JSON response', code: responseExample },
        ],
        note: 'Sample data. Details are returned wherever they are available on the challan record. Your integration guide lists the exact fields.',
      }}
      tables={[
        {
          id: 'response-fields',
          label: 'Field guide',
          title: 'What each challan API field means',
          description: 'Use the summary for a quick decision and the challan list for the details.',
          columns: ['Field', 'What it contains', 'How to use it'],
          rows: [
            ['pendingCount', 'Number of pending challans on the vehicle', 'Show a clear or pending badge on the vehicle'],
            ['pendingAmount', 'Total pending fine in rupees', 'Deduct dues from a purchase price or plan payment'],
            ['challanNo', 'Challan number', 'Store it to spot new challans, and to find the challan on the official portal'],
            ['challanDate', 'Date and time of the challan', 'Match it with ownership dates, trips or duty records'],
            ['amount', 'Fine amount of that challan', 'Sort or group the dues'],
            ['offence', 'Traffic violation recorded', 'Separate parking fines from serious offences'],
            ['place', 'Location, city and state', 'See where the vehicle collects fines'],
            ['authority', 'Traffic police or authority that issued it', 'Know whom to contact about the challan'],
            ['status', 'Pending, paid or disposed', 'Act on pending ones and keep the rest as history'],
          ],
          note: 'Field names are from the sample response above. The integration guide you get with your API key lists the exact fields.',
        },
        {
          id: 'api-vs-manual',
          label: 'Compare',
          title: 'Challan API vs checking challans manually',
          description: 'Manual checks are fine for one car. An API makes sense when checks are part of your daily work.',
          columns: ['Point', 'Manual check on a portal', 'Challan API'],
          rows: [
            ['Best for', 'A vehicle owner checking one or two vehicles', 'Businesses checking many vehicles'],
            ['How it works', 'Someone opens the site and types each number', 'Your software sends the number automatically'],
            ['Result', 'Read on screen and copied by hand', 'JSON saved straight to your system'],
            ['New challans', 'Found only when someone checks again', 'Found by scheduled checks'],
            ['Payment', 'Available on the official portal', 'Not included: pay on official channels'],
          ],
        },
      ]}
      features={[{
        label: 'Use cases',
        title: 'Challan API use cases for Indian businesses',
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
      }, {
        id: 'choose-provider',
        label: 'Before you buy',
        title: 'How to choose a challan API provider in India',
        description: 'Ask these questions to any provider, including us.',
        items: [
          { icon: <IconMapPin />, variant: 'brand', title: 'Which challans are covered?', description: 'Some city traffic police keep challans on their own systems. Test with vehicles from the states and cities you work in.' },
          { icon: <IconDocument />, variant: 'accent', title: 'Is challan history included?', description: 'Some APIs give only unpaid challans. RTO Sarthi returns paid and disposed challans as well, where available.' },
          { icon: <IconWallet />, variant: 'success', title: 'How are you charged?', description: 'Ask about price per search, monthly minimums and searches that fail. Share your volume to get our quote.' },
          { icon: <IconCode />, variant: 'brand', title: 'Who helps with integration?', description: 'Check that you can reach a person when something breaks. RTO Sarthi supports developers on call and WhatsApp.' },
        ],
      }]}
      checklist={{
        id: 'pricing',
        label: 'Pricing & details',
        title: `Challan API price: from ${CHALLAN_API_PRICE} per vehicle check`,
        description: 'Summary of dues plus the full challan list for the vehicle.',
        price: {
          caption: 'Starts at',
          amount: CHALLAN_API_PRICE,
          text: 'per vehicle check. Your exact price depends on your monthly volume.',
        },
        listTitle: 'Challan details returned',
        items: [
          'Pending challan count', 'Total pending amount', 'Challan number', 'Challan date & time',
          'Fine amount', 'Offence / violation', 'Place & state', 'Issuing authority',
          'Status: pending, paid or disposed', 'Paid & disposed history',
        ],
        note: 'Details are returned wherever they are available on the challan record.',
      }}
      audiences={{
        title: 'Who uses a challan API in India?',
        description: 'Any business that is affected by fines on a vehicle.',
        items: [
          'Used car & bike dealers and marketplaces', 'Fleet, cab, truck & logistics operators', 'Vehicle loan & NBFC companies',
          'Motor insurance companies & brokers', 'RTO agents & vehicle service providers', 'Car, mobility & fleet app developers',
        ],
      }}
      related={[
        { to: '/e-challan-api', label: 'E-challan API' },
        { to: '/e-challan-check-software', label: 'E-challan check software' },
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
        title: `Get your challan API key for India, from ${CHALLAN_API_PRICE}`,
        text: 'Contact RTO Sarthi on call or WhatsApp with your monthly volume for pricing and an API key, and show pending and paid challans in your software.',
      }}
    />
  )
}
