import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconShield, IconCar, IconWallet, IconUsers, IconCode, IconMapPin, IconCheck, IconSearch } from '../components/Icons'
import { carOwnerDetailsApiFaqs } from '../data/carOwnerDetailsApi'
import { LOOKUP_PRICE } from '../data/vehicleInfo'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const responseExample = `{
  "success": true,
  "message": "Vehicle details fetched successfully",
  "vehicleNumber": "KA05NB3317",
  "data": {
    "REGN_NO": "KA05NB3317",
    "STATUS": "ACTIVE",
    "REGISTERED_AT": "BANGALORE (SOUTH) RTO, KARNATAKA",
    "OWNER_NAME": "ARJUN RAO",
    "F_NAME": "VENKATESH RAO",
    "OWNER_SERIAL_NO": "2",
    "PRESENT_ADDRESS": "NO 18, 4TH CROSS, JAYANAGAR, BENGALURU, KARNATAKA 560041",
    "MAKER_DESC": "HONDA CARS INDIA LTD",
    "MAKER_MODEL": "CITY 1.5 V MT",
    "VEHICLE_CLASS": "MOTOR CAR (LMV)",
    "FUEL_DESC": "PETROL",
    "CHASI_NO": "MAKGM6530LN123456",
    "ENG_NO": "L15ZF1234567",
    "REGN_DT": "08-Feb-2020",
    "FINANCER_DETAILS": "AXIS BANK LTD",
    "INSURANCE_UPTO": "07-Feb-2027"
  },
  "usage": { "limit": 3000, "used": 1260, "remaining": 1740 }
}`

export default function CarOwnerDetailsApi() {
  return (
    <ProductLanding
      hero={{
        title: `Car Owner Details API — Verify Who a Car Is Registered To, by Number, from ${LOOKUP_PRICE}`,
        intro: `The RTO Sarthi car owner details API returns the registered owner’s name, father’s name, owner serial number, address and financer of any Indian car number, with make, model, chassis and engine number, as JSON in seconds, from ${LOOKUP_PRICE} per successful search.`,
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'Car ownership verification',
        title: 'Know who really owns the car before you buy, insure or lend',
        description: 'Match the person in front of you with the name on the registration record.',
        paragraphs: [
          <>
            In used car deals, car loans and insurance claims, the costliest fraud starts with one lie:{' '}
            {s('“this car is mine.”')} A seller may not be the registered owner, a car may still have a loan
            against it, or a “single owner” car may have changed hands twice. Paper RCs and photocopies are easy to
            fake.
          </>,
          <>
            The {s('RTO Sarthi car owner details API')} checks the car number against the registration record and
            returns the {s('owner name, father’s or husband’s name, owner serial number and address')}, together
            with the {s('financer')}, make and model, chassis and engine number and registration status. Your
            software can match the seller or customer in seconds, for cars from {s('every state of India')}, from{' '}
            {s(`${LOOKUP_PRICE} per successful search`)}.
          </>,
          <>
            {s('For lawful verification only.')} Use owner details to confirm ownership before a sale, loan, policy,
            rental or service, and never for stalking, harassment, unsolicited marketing or resale. The owner’s
            mobile number is not part of this API. Verified GST-registered businesses can apply for the{' '}
            <Link to="/rc-to-mobile-number-api" className={linkClass}>RC to mobile number API</Link>.
          </>,
          <>
            Need the car’s full history, including blacklist and NOC status? See the{' '}
            <Link to="/car-information-api" className={linkClass}>car information API</Link>. For bikes, trucks
            and other vehicles, use the{' '}
            <Link to="/vehicle-rc-verification-api" className={linkClass}>vehicle RC verification API</Link>.
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the Vahan or Parivahan portal and is
            not affiliated with the Ministry of Road Transport and Highways or NIC. Use of the API is subject to our{' '}
            <Link to="/api-terms-of-use" className={linkClass}>API terms of use</Link>.
          </span>,
        ],
      }}
      steps={{
        title: 'How the car owner details API works',
        description: 'Live in your app, CRM or loan system, usually the same day.',
        items: [
          { title: 'Get an API key', description: 'Contact us, tell us how you will use owner details and choose your search limit. We create a private API key.' },
          { title: 'Send the car number', description: 'Your app or back office sends the car number of the vehicle being sold, financed, insured or rented.' },
          { title: 'Match the owner', description: 'Compare OWNER_NAME, chassis and engine number with the customer’s ID and the car, and flag any mismatch or financer.' },
        ],
      }}
      code={{
        label: 'Sample response',
        title: 'Car owner details in the API response',
        description: 'OWNER_NAME is the registered owner, F_NAME the father’s or husband’s name, OWNER_SERIAL_NO the owner count and FINANCER_DETAILS any loan on record.',
        blocks: [{ label: 'JSON response (car owner fields)', code: responseExample }],
        note: 'Sample data with fictional names, shortened. Details are returned wherever they are available on the vehicle record. The mobile number is not included.',
      }}
      features={{
        label: 'Use cases',
        title: 'What businesses do with a car owner details API',
        description: 'Verify ownership before money or a car changes hands.',
        items: [
          { icon: <IconCar />, variant: 'brand', title: 'Used car purchase checks', description: 'Confirm the seller is the registered owner and the owner count matches what was promised.' },
          { icon: <IconWallet />, variant: 'accent', title: 'Car loans & refinance', description: 'Match the applicant with the owner and see if another financer is already on the record.' },
          { icon: <IconShield />, variant: 'success', title: 'Insurance & claims', description: 'Check that the policy holder or claimant is the registered owner of the car.' },
          { icon: <IconUsers />, variant: 'brand', title: 'Car rental & subscription', description: 'Verify the owner of every car listed by hosts or partners before it goes on your platform.' },
          { icon: <IconSearch />, variant: 'accent', title: 'Dealer trade-ins', description: 'Verify ownership and financer before you accept a car in exchange, and avoid a stuck RC transfer.' },
          { icon: <IconCode />, variant: 'success', title: 'KYC & verification platforms', description: 'Add car ownership checks to your KYC, background or fraud-check product.' },
          { icon: <IconMapPin />, variant: 'brand', title: 'All states of India', description: 'Cars registered with any RTO in any state or union territory, including BH series.' },
          { icon: <IconCheck />, variant: 'accent', title: `From ${LOOKUP_PRICE}, pay on success`, description: 'Prepaid search limit with no monthly fee. Cars not found are returned to your limit.' },
        ],
      }}
      checklist={{
        id: 'pricing',
        label: 'Pricing',
        title: `Car owner details API from ${LOOKUP_PRICE} per search`,
        description: 'Owner and car details in every successful search.',
        price: {
          caption: 'Starting at',
          amount: LOOKUP_PRICE,
          text: 'per successful search · no monthly fee',
        },
        listTitle: 'Owner & car details returned',
        items: [
          'Registered owner name', 'Father’s / husband’s name', 'Owner serial number (owner count)', 'Address',
          'Financer (hypothecation)', 'Registration status', 'Registering RTO', 'Make & model',
          'Chassis number', 'Engine number', 'Registration date', 'Insurance validity',
        ],
        note: 'Details are returned wherever they are available on the vehicle record. The owner’s mobile number is not included.',
      }}
      audiences={{
        title: 'Who uses a car owner details API?',
        description: 'Businesses that must confirm car ownership.',
        items: [
          'Used car dealers & marketplaces', 'Car loan, NBFC & refinance companies', 'Motor insurance companies & brokers',
          'Car rental & subscription platforms', 'KYC & background verification companies', 'Fleet & corporate car operators',
        ],
      }}
      related={[
        { to: '/car-details-api', label: 'Car details API' },
        { to: '/car-information-api', label: 'Car information API' },
        { to: '/car-make-model-api', label: 'Car make and model API' },
        { to: '/vehicle-rc-verification-api', label: 'Vehicle RC verification API' },
        { to: '/rc-to-mobile-number-api', label: 'RC to mobile number API' },
      ]}
      faq={{
        title: 'Car owner details API — FAQ',
        description: 'Owner name, owner count, mobile number, permitted use and price.',
        items: carOwnerDetailsApiFaqs,
      }}
      cta={{
        title: `Verify any car’s owner by API from ${LOOKUP_PRICE}`,
        text: 'Contact RTO Sarthi on call or WhatsApp for your API key and check owner name, owner count and financer for any car number.',
      }}
    />
  )
}
