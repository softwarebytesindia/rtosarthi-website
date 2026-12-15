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

export default function RcToMobileNumberApi() {
  return (
    <ProductLanding
      hero={{
        title: 'RC to Mobile Number API — Vehicle Owner Details for Verified Businesses',
        intro: 'The RTO Sarthi RC to mobile number API returns the owner name, registered mobile number and vehicle details of an Indian vehicle number as JSON. Available only to GST-registered companies after business KYC, for lawful verification and customer contact.',
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'Vehicle owner details by API',
        title: 'Reach and verify the right vehicle owner',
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
            <Link to="/vehicle-rc-verification-api" className={linkClass}>vehicle RC verification API</Link>. To find
            your own clients by vehicle number inside RTO Sarthi, see{' '}
            <Link to="/vehicle-number-to-mobile-number-software" className={linkClass}>
              vehicle number to mobile number software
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
        title: 'How to get the RC to mobile number API',
        description: 'Business KYC first, then live in your software.',
        items: [
          { title: 'Complete business KYC', description: 'Share your GST certificate, company details, authorised signatory KYC and how you will use the data.' },
          { title: 'Get your API key', description: 'After verification we issue a private API key and integration guide for your business.' },
          { title: 'Send the vehicle number', description: 'Your app, CRM or loan system sends the vehicle number and receives owner details as JSON.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'Owner details in the API response',
        description: 'OWNER_NAME and MOBILE_NO to verify and reach the owner, with STATUS, model, chassis and engine number.',
        blocks: [
          { label: 'Request', code: requestExample },
          { label: 'JSON response', code: responseExample },
        ],
        note: 'Sample data, shortened. The mobile number is masked in this sample. Details are returned wherever they are available on the vehicle record.',
      }}
      features={{
        label: 'Use cases',
        title: 'What businesses use the RC to mobile number API for',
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
        title: 'Vehicle owner details in every response',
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
        title: 'Who can use the RC to mobile number API?',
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
        { to: '/vehicle-number-to-mobile-number-software', label: 'Vehicle number to mobile number software' },
      ]}
      faq={{
        title: 'RC to mobile number API — FAQ',
        description: 'Who can buy it, KYC, allowed use, details and pricing.',
        items: rcToMobileApiFaqs,
      }}
      cta={{
        title: 'Get the RC to mobile number API for your business',
        text: 'Contact RTO Sarthi on call or WhatsApp with your GST details to start business KYC and get your API key.',
      }}
    />
  )
}
