import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconWallet, IconCar, IconShield, IconSearch, IconDocument, IconCode, IconMapPin, IconCheck } from '../components/Icons'
import { rcFinancerApiFaqs } from '../data/rcFinancerApi'
import { LOOKUP_PRICE } from '../data/vehicleInfo'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const responseExample = `{
  "success": true,
  "message": "Vehicle details fetched successfully",
  "vehicleNumber": "RJ14CW6624",
  "data": {
    "REGN_NO": "RJ14CW6624",
    "STATUS": "ACTIVE",
    "REGISTERED_AT": "JAIPUR (FIRST) RTO, RAJASTHAN",
    "OWNER_NAME": "DEEPAK SHARMA",
    "OWNER_SERIAL_NO": "1",
    "MAKER_DESC": "MAHINDRA & MAHINDRA LTD",
    "MAKER_MODEL": "XUV700 AX5 DIESEL MT",
    "VEHICLE_CLASS": "MOTOR CAR (LMV)",
    "FUEL_DESC": "DIESEL",
    "CHASI_NO": "MA1NE2ZDXN6123456",
    "ENG_NO": "ZDN4K12345",
    "REGN_DT": "14-Nov-2022",
    "REGN_UPTO": "13-Nov-2037",
    "FINANCER_DETAILS": "MAHINDRA AND MAHINDRA FINANCIAL SERVICES LTD",
    "INSURANCE_UPTO": "13-Nov-2026",
    "BLACKLIST_STATUS": "NA",
    "NOC_DETAILS": "NA"
  },
  "usage": { "limit": 5000, "used": 2210, "remaining": 2790 }
}`

export default function VehicleRcFinancerApi() {
  return (
    <ProductLanding
      hero={{
        title: `Vehicle RC with Financer Details API — Check Hypothecation & Loan on Any Vehicle Number from ${LOOKUP_PRICE}`,
        intro: `The RTO Sarthi RC with financer details API returns a vehicle’s full RC details along with the bank or NBFC recorded as financer (hypothecation) on the RC, plus blacklist and NOC status, as JSON in seconds, from ${LOOKUP_PRICE} per successful search.`,
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'RC financer check',
        title: 'Find out if a vehicle is still on loan before you buy or lend',
        description: 'The financer name on the RC, checked in one request.',
        paragraphs: [
          <>
            A vehicle bought on a loan carries the lender’s name on its RC until the hypothecation is removed at
            the RTO. Buy that vehicle, or lend against it again, without checking and you may find{' '}
            {s('another bank already has a claim on it')}, the RC transfer is stuck without the lender’s NOC, or
            the vehicle is repossessed later.
          </>,
          <>
            The {s('RTO Sarthi RC with financer details API')} takes a vehicle number and returns the{' '}
            {s('financer recorded on the RC')} in FINANCER_DETAILS, along with registration status, owner and owner
            count, maker and model, chassis and engine number, registration and validity dates, and{' '}
            {s('blacklist and NOC status')}. It covers every vehicle type from {s('every state of India')}, from{' '}
            {s(`${LOOKUP_PRICE} per successful search`)}.
          </>,
          <>
            The API shows which financer is recorded, not the loan balance or EMIs due. A financer can also stay on
            the RC after the loan is closed, until the owner gets it removed with the lender’s NOC and Form 35. For a
            full pre-purchase check, see the{' '}
            <Link to="/vehicle-verification-api" className={linkClass}>vehicle verification API</Link>; for RC
            details alone, the{' '}
            <Link to="/vehicle-rc-verification-api" className={linkClass}>vehicle RC verification API</Link>.
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the Vahan or Parivahan portal and is
            not affiliated with the Ministry of Road Transport and Highways or NIC.
          </span>,
        ],
      }}
      steps={{
        title: 'How the RC financer details API works',
        description: 'Live in your loan system, dealer app or CRM, usually the same day.',
        items: [
          { title: 'Get an API key', description: 'Contact us and choose your search limit. We create a private API key for your business.' },
          { title: 'Send the vehicle number', description: 'Your software sends the number of the vehicle being bought, financed, refinanced or transferred.' },
          { title: 'Read FINANCER_DETAILS', description: 'A bank or NBFC name means a hypothecation is recorded. NA means none. Ask for the lender’s NOC when one is shown.' },
        ],
      }}
      code={{
        label: 'Sample response',
        title: 'RC details with financer in the API response',
        description: 'FINANCER_DETAILS is the financer recorded on the RC. BLACKLIST_STATUS and NOC_DETAILS show other blocks on the vehicle.',
        blocks: [{ label: 'JSON response (RC with financer)', code: responseExample }],
        note: 'Sample data with fictional names, shortened. When no financer is recorded, FINANCER_DETAILS is NA or empty. Details are returned wherever they are available on the vehicle record.',
      }}
      features={{
        label: 'Use cases',
        title: 'What businesses do with RC financer details',
        description: 'Check the financer before money or a vehicle changes hands.',
        items: [
          { icon: <IconWallet />, variant: 'brand', title: 'Vehicle loans & refinance', description: 'See if another bank or NBFC is already recorded on the RC before you lend against the vehicle.' },
          { icon: <IconCar />, variant: 'accent', title: 'Used vehicle purchase', description: 'Dealers check for a recorded loan before buying, and ask for the lender’s NOC when one is shown.' },
          { icon: <IconDocument />, variant: 'success', title: 'RC transfer & HP removal', description: 'RTO agents check the financer before ownership transfer and track whether hypothecation has been removed.' },
          { icon: <IconSearch />, variant: 'brand', title: 'Recovery & repossession', description: 'Confirm the financer on record before recovery, and check resale vehicles for other lenders.' },
          { icon: <IconShield />, variant: 'accent', title: 'Insurance & claims', description: 'Name the right financer on the policy and on claim settlements for hypothecated vehicles.' },
          { icon: <IconCode />, variant: 'success', title: 'Loan & dealer software', description: 'Add an automatic financer check to your loan origination system or dealer app with simple JSON.' },
          { icon: <IconMapPin />, variant: 'brand', title: 'All vehicles & states', description: 'Cars, bikes, trucks, buses and tractors from any state or union territory, including BH series.' },
          { icon: <IconCheck />, variant: 'accent', title: `From ${LOOKUP_PRICE}, pay on success`, description: 'Prepaid search limit with no monthly fee. Vehicles not found are returned to your limit.' },
        ],
      }}
      checklist={{
        id: 'pricing',
        label: 'Pricing',
        title: `RC with financer details API from ${LOOKUP_PRICE} per search`,
        description: 'Financer plus full RC details in every successful search.',
        price: {
          caption: 'Starting at',
          amount: LOOKUP_PRICE,
          text: 'per successful search · no monthly fee',
        },
        listTitle: 'RC & financer details returned',
        items: [
          'Financer (hypothecation)', 'Blacklist status', 'NOC details', 'Registration status',
          'Owner name & owner count', 'Registering RTO', 'Maker & model', 'Chassis & engine number',
          'Registration date & validity', 'Insurance validity', 'PUC & fitness validity', 'Road tax validity',
        ],
        note: 'Details are returned wherever they are available on the vehicle record. Loan amount, balance and EMI status are not included.',
      }}
      audiences={{
        title: 'Who uses an RC financer details API?',
        description: 'Any business that must know about a loan on a vehicle.',
        items: [
          'Banks, NBFCs & vehicle loan companies', 'Used car & bike dealers and marketplaces', 'Recovery & repossession agencies',
          'Motor insurance companies & brokers', 'RTO agents handling transfers', 'Loan origination & KYC platforms',
        ],
      }}
      related={[
        { to: '/vehicle-rc-verification-api', label: 'Vehicle RC verification API' },
        { to: '/vehicle-verification-api', label: 'Vehicle verification API' },
        { to: '/car-information-api', label: 'Car information API' },
        { to: '/car-owner-details-api', label: 'Car owner details API' },
        { to: '/vahan-api', label: 'Vahan API' },
      ]}
      faq={{
        title: 'Vehicle RC with financer details API — FAQ',
        description: 'Hypothecation, loan checks, HP removal and price.',
        items: rcFinancerApiFaqs,
      }}
      cta={{
        title: `Check the financer on any vehicle RC from ${LOOKUP_PRICE}`,
        text: 'Contact RTO Sarthi on call or WhatsApp for your API key and see the financer, blacklist and NOC status of any vehicle number before you buy or lend.',
      }}
    />
  )
}
