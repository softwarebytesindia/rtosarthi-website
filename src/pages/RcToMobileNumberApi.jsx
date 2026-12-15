import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconShield, IconCheck, IconWallet, IconCar, IconUsers, IconCode, IconMapPin, IconPhone } from '../components/Icons'
import { rcToMobileApiFaqs } from '../data/rcToMobileApi'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const requestExample = `{
  "vehicleNumber": "MH12QW4521"
}`

const responseExample = `{
  "success": true,
  "message": "Owner details fetched successfully",
  "vehicleNumber": "MH12QW4521",
  "data": {
    "REGN_NO": "MH12QW4521",
    "STATUS": "ACTIVE",
    "REGISTERED_AT": "PUNE RTO, MAHARASHTRA",
    "OWNER_NAME": "SURESH PATIL",
    "OWNER_SERIAL_NO": "1",
    "MOBILE_NO": "98XXXXXX45",
    "MAKER_DESC": "MARUTI SUZUKI INDIA LTD",
    "MAKER_MODEL": "SWIFT VXI",
    "VEHICLE_CLASS": "MOTOR CAR (LMV)",
    "CHASI_NO": "MA3EWDE1S00654321",
    "ENG_NO": "K12MN7654321",
    "REGN_DT": "14-Mar-2021"
  }
}`

const matchExample = `const last10 = (mobile) => String(mobile || "").replace(/\\D/g, "").slice(-10);
const clean = (name) => String(name || "").toUpperCase().replace(/[^A-Z]/g, "");

// Compare what your customer told you with the vehicle record
function matchOwner(record, customer) {
  const onRecord = last10(record.MOBILE_NO);

  return {
    name: clean(record.OWNER_NAME) === clean(customer.name) ? "MATCH" : "REVIEW",
    mobile:
      onRecord.length !== 10 ? "NOT_AVAILABLE"
      : onRecord === last10(customer.mobile) ? "MATCH"
      : "REVIEW",
  };
}

matchOwner(response.data, { name: "Suresh Patil", mobile: "+91 98XXXXXX45" });`

export default function RcToMobileNumberApi() {
  return (
    <ProductLanding
      hero={{
        title: 'Vehicle RC to Mobile Number API — Owner Name & Registered Mobile Number by Vehicle Number, for Verified Businesses',
        intro: 'The RTO Sarthi vehicle RC to mobile number API returns the owner name, registered mobile number and vehicle details of an Indian vehicle number as JSON. Available only to GST-registered companies after business KYC, for lawful verification and customer contact.',
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'Vehicle owner details by API',
        title: 'Vehicle RC to mobile number API for owner verification',
        description: 'For loan, insurance, dealer and fleet businesses. Not for individuals.',
        paragraphs: [
          <>
            Lenders, insurers, dealers and fleet operators often need to confirm who owns a vehicle and reach that
            owner: before approving a loan, renewing a policy, buying a used vehicle or onboarding a driver. Asking
            the customer for a phone number they may have changed, or one that belongs to someone else, slows the
            work and opens the door to fraud.
          </>,
          <>
            The {s('RTO Sarthi RC to mobile number API')} takes a vehicle number and returns the{' '}
            {s('owner name, registered mobile number')}, registration status, RTO, maker and model, chassis and
            engine number and registration date, so your software can verify ownership and contact the right person.
            It covers vehicles from {s('every state of India')}.
          </>,
          <>
            {s('Business use only.')} The API is sold only to companies and firms with a valid GST registration,
            after business KYC and a review of how the data will be used. It is not available to individuals. Spam,
            unsolicited telemarketing, harassment and resale of the data are not allowed.
          </>,
          <>
            Need RC details without the mobile number? Use the{' '}
            <Link to="/vehicle-rc-verification-api" className={linkClass}>vehicle RC verification API</Link>. Not a
            developer? Verified businesses can search on screen with{' '}
            <Link to="/vehicle-rc-to-mobile-number-software" className={linkClass}>
              vehicle RC to mobile number software
            </Link>
            .
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the Vahan or Parivahan portal and is
            not affiliated with the Ministry of Road Transport and Highways or NIC. Use of the API is subject to our{' '}
            <Link to="/api-terms-of-use" className={linkClass}>API terms of use</Link>.
          </span>,
        ],
      }}
      steps={{
        title: 'How to get the vehicle RC to mobile number API',
        description: 'Business KYC first, then live in your software.',
        items: [
          { title: 'Complete business KYC', description: 'Share your GST certificate, company details, authorised signatory KYC and how you will use the data.' },
          { title: 'Get your API key', description: 'After verification we issue a private API key and integration guide for your business.' },
          { title: 'Send the vehicle number', description: 'Your app, CRM or loan system sends the vehicle number and receives owner details as JSON.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'RC to mobile number API: sample request and JSON response',
        description: 'OWNER_NAME and MOBILE_NO to verify and reach the owner, with STATUS, model, chassis and engine number.',
        blocks: [
          { label: 'Request', code: requestExample },
          { label: 'JSON response', code: responseExample },
          { label: 'Match the owner in JavaScript', code: matchExample },
        ],
        note: 'Sample data, shortened. Your integration guide gives the API address, authentication and exact fields. The mobile number is masked in this sample. Details are returned wherever they are available on the vehicle record.',
      }}
      tables={[
        {
          id: 'response-fields',
          label: 'API reference',
          title: 'RC to mobile number API response fields',
          description: 'The main fields and how businesses use them.',
          columns: ['Field', 'What it contains', 'How to use it'],
          rows: [
            ['OWNER_NAME', 'Registered owner', 'Match with your customer’s KYC name'],
            ['MOBILE_NO', 'Registered mobile number, where available', 'Match with the number your customer gave you'],
            ['OWNER_SERIAL_NO', 'First, second or later owner', 'Check the ownership history a seller claims'],
            ['STATUS', 'Registration status', 'Stop if the registration is not active'],
            ['REGISTERED_AT', 'Registering RTO and state', 'Check against the address and documents'],
            ['MAKER_DESC, MAKER_MODEL', 'Maker and model', 'Match with the vehicle in front of you'],
            ['CHASI_NO, ENG_NO', 'Chassis and engine number', 'Match with the RC and the physical vehicle'],
            ['REGN_DT', 'Registration date', 'Confirm the age of the vehicle'],
          ],
        },
        {
          id: 'handle-results',
          label: 'For developers',
          title: 'What to do with each owner match result',
          description: 'A mismatch is a reason to check, not proof of fraud.',
          columns: ['Result', 'Common reason', 'What to do'],
          rows: [
            ['Name and mobile match', 'Customer is likely the registered owner', 'Continue with your normal checks and OTP'],
            ['Mobile is different', 'Owner changed number and did not update the RC', 'Verify by OTP and ask for the RC and ID'],
            ['Mobile not available', 'No number on the vehicle record', 'Use the number from your customer and verify by OTP'],
            ['Name is different', 'Vehicle sold but not transferred, or a family or company vehicle', 'Ask for transfer papers or an authority letter'],
          ],
        },
        {
          id: 'api-comparison',
          label: 'Compare',
          title: 'RC to mobile number API vs RC verification API',
          description: 'Choose the one with only the data you need.',
          columns: ['Point', 'RC to mobile number API', 'RC verification API'],
          rows: [
            ['Main use', 'Match the owner and their mobile number', 'Check the vehicle and its registration'],
            ['Registered mobile number', 'Yes, where available', 'No'],
            ['Who can buy', 'GST-registered businesses, after KYC and use review', 'Businesses that need RC checks'],
            ['Price', 'Quote based on your volume', 'From ₹1.5 per verification'],
          ],
          note: 'If you do not need the mobile number, use the RC verification API. Collecting less personal data means less risk for your business.',
        },
      ]}
      features={{
        label: 'Use cases',
        title: 'Vehicle RC to mobile number API use cases',
        description: 'Lawful verification and customer contact, for registered businesses.',
        items: [
          { icon: <IconWallet />, variant: 'brand', title: 'Vehicle loans & NBFCs', description: 'Confirm the applicant is the registered owner and that the mobile number matches before you disburse.' },
          { icon: <IconShield />, variant: 'accent', title: 'Motor insurance', description: 'Verify the owner and reach them about policy issue, renewal or a claim on their vehicle.' },
          { icon: <IconCar />, variant: 'success', title: 'Used vehicle dealers', description: 'Check that the seller is the real owner before you buy or list a vehicle.' },
          { icon: <IconUsers />, variant: 'brand', title: 'Fleet & driver onboarding', description: 'Verify the owner of every vehicle attached to your fleet or aggregator platform.' },
          { icon: <IconPhone />, variant: 'accent', title: 'Ownership match', description: 'Match the owner name and mobile number with the customer’s KYC to catch fraud early.' },
          { icon: <IconCode />, variant: 'success', title: 'For app developers', description: 'Add owner details by vehicle number to your CRM, loan system or app with simple JSON.' },
          { icon: <IconMapPin />, variant: 'brand', title: 'All states of India', description: 'Two-wheelers, cars and commercial vehicles from any state or union territory.' },
          { icon: <IconCheck />, variant: 'accent', title: 'GST-verified access only', description: 'Every account passes business KYC, so the data reaches only accountable businesses.' },
        ],
      }}
      checklist={{
        id: 'details',
        label: 'Owner details',
        title: 'Vehicle owner details by vehicle number',
        description: 'Everything you need to verify and reach the owner from one vehicle number.',
        listTitle: 'Details returned',
        items: [
          'Owner name', 'Registered mobile number', 'Owner serial number', 'Registration status',
          'Registering RTO', 'Maker & model', 'Vehicle class', 'Chassis number',
          'Engine number', 'Registration date',
        ],
        note: 'Details are returned wherever they are available on the vehicle record. Available only to GST-registered businesses. Contact us for pricing based on your volume.',
      }}
      audiences={{
        title: 'Who can use the vehicle RC to mobile number API?',
        description: 'Registered businesses with a valid GST number. Not sold to individuals.',
        items: [
          'Vehicle loan & NBFC companies', 'Motor insurance companies & brokers', 'Used car dealers & marketplaces',
          'Fleet, cab & logistics operators', 'Vehicle rental & aggregator platforms', 'KYC & verification platforms',
        ],
      }}
      related={[
        { to: '/vehicle-rc-verification-api', label: 'Vehicle RC verification API' },
        { to: '/vehicle-verification-api', label: 'Vehicle verification API' },
        { to: '/driving-license-verification-api-india', label: 'Driving license verification API' },
        { to: '/vahan-api', label: 'Vahan API' },
        { to: '/vehicle-rc-to-mobile-number-software', label: 'Vehicle RC to mobile number software' },
      ]}
      faq={{
        title: 'Vehicle RC to mobile number API — FAQ',
        description: 'Who can buy it, KYC, allowed use, details and pricing.',
        items: rcToMobileApiFaqs,
      }}
      cta={{
        title: 'Get the vehicle RC to mobile number API for your business',
        text: 'Contact RTO Sarthi on call or WhatsApp with your GST details to start business KYC and get your API key.',
      }}
    />
  )
}
