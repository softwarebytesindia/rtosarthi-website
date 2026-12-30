import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconShield, IconCheck, IconWallet, IconCar, IconChart, IconCode, IconMapPin, IconDocument } from '../components/Icons'
import { rcVerificationApiFaqs } from '../data/rcVerificationApi'
import { LOOKUP_PRICE } from '../data/vehicleInfo'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const requestExample = `{
  "vehicleNumber": "MH12QW4521"
}`

const matchExample = `const clean = (text) => String(text || "").toUpperCase().replace(/[^A-Z0-9]/g, "");

// Compare the RC copy your customer submitted with the registration record
function verifyRc(result, submitted) {
  if (!result.success) return { status: "CHECK_FAILED" }; // never treat as verified

  const compare = (onRecord, onRcCopy) =>
    !clean(onRecord) || !clean(onRcCopy) ? "NOT_AVAILABLE"
    : clean(onRecord) === clean(onRcCopy) ? "MATCH"
    : "REVIEW";

  const checks = {
    owner: compare(result.data.OWNER_NAME, submitted.ownerName),
    chassis: compare(result.data.CHASI_NO, submitted.chassisNumber),
    engine: compare(result.data.ENG_NO, submitted.engineNumber),
    registration: compare(result.data.STATUS, "ACTIVE"),
  };
  const allMatch = Object.values(checks).every((c) => c === "MATCH");
  return { status: allMatch ? "VERIFIED" : "REVIEW", checks };
}`

const responseExample = `{
  "success": true,
  "message": "Vehicle details fetched successfully",
  "vehicleNumber": "MH12QW4521",
  "data": {
    "REGN_NO": "MH12QW4521",
    "STATUS": "ACTIVE",
    "REGISTERED_AT": "PUNE RTO, MAHARASHTRA",
    "OWNER_NAME": "SURESH PATIL",
    "OWNER_SERIAL_NO": "1",
    "MAKER_DESC": "MARUTI SUZUKI INDIA LTD",
    "MAKER_MODEL": "SWIFT VXI",
    "VEHICLE_CLASS": "MOTOR CAR (LMV)",
    "CHASI_NO": "MA3EWDE1S00654321",
    "ENG_NO": "K12MN7654321",
    "REGN_DT": "14-Mar-2021",
    "REGN_UPTO": "13-Mar-2036",
    "FINANCER_DETAILS": "HDFC BANK LTD",
    "INSURANCE_UPTO": "13-Mar-2027",
    "BLACKLIST_STATUS": "NA",
    "NOC_DETAILS": "NA"
  },
  "usage": { "limit": 2000, "used": 734, "remaining": 1266 }
}`

export default function VehicleRcVerificationApi() {
  return (
    <ProductLanding
      hero={{
        title: `Vehicle RC Verification API — Verify Owner, Chassis, Engine & RC Status by Vehicle Number, from ${LOOKUP_PRICE}`,
        intro: `The RTO Sarthi vehicle RC verification API verifies the registration certificate of any Indian vehicle number and returns owner, maker and model, chassis and engine number, registration validity, financer, insurance, blacklist and NOC as JSON in seconds, from ${LOOKUP_PRICE} per successful verification.`,
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'RC verification by API',
        title: 'What is an RC verification API?',
        description: 'It checks an RC against the registration record, automatically, inside your software.',
        paragraphs: [
          <>
            Loan companies, insurers, used car platforms and fleet operators all receive RC copies from customers.
            A photo or photocopy can be old, edited or for a different vehicle. {s('RC verification')} means
            checking the details against the registration record, not trusting the paper.
          </>,
          <>
            An {s('RC verification API')} does that from the vehicle number, with no manual search. With RTO Sarthi, your software gets
            the owner name, chassis and engine number, maker and model, registration date and validity, financer,
            blacklist and NOC status, ready to match with the customer’s documents. It works for vehicles from{' '}
            {s('every state of India')} and starts at {s(`${LOOKUP_PRICE} per successful verification`)}.
          </>,
          <>
            Not a developer? RTO agents and dealers can verify RCs in the app with{' '}
            <Link to="/rc-verification-software" className={linkClass}>RC verification software</Link>. For every
            field the API returns, see the{' '}
            <Link to="/vahan-api" className={linkClass}>Vahan API</Link> page.
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the Vahan or Parivahan portal and is
            not affiliated with the Ministry of Road Transport and Highways or NIC. Use of the API is subject to our{' '}
            <Link to="/api-terms-of-use" className={linkClass}>API terms of use</Link>.
          </span>,
        ],
      }}
      steps={{
        title: 'How to integrate the RC verification API',
        description: 'Live in your software, usually the same day.',
        items: [
          { title: 'Get an API key', description: 'Contact us and choose your verification limit. We create a private API key for your business.' },
          { title: 'Send the vehicle number', description: 'Your app, loan system or CRM sends the number from the customer’s RC.' },
          { title: 'Match the RC details', description: 'Compare owner, chassis, engine and status with the submitted RC and flag any mismatch.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'RC verification API sample request and JSON response',
        description: 'OWNER_NAME, CHASI_NO and ENG_NO to match the RC, STATUS, BLACKLIST_STATUS and NOC_DETAILS to check it.',
        blocks: [
          { label: 'Request', code: requestExample },
          { label: 'JSON response (RC fields)', code: responseExample },
          { label: 'Match the RC in JavaScript', code: matchExample },
        ],
        note: 'Sample data, shortened. Your integration guide gives the API address, authentication and exact fields. Details are returned wherever they are available on the vehicle record.',
      }}
      tables={[
        {
          id: 'response-fields',
          label: 'API reference',
          title: 'RC verification API response fields',
          description: 'What each field contains and what to check it against.',
          columns: ['Field', 'What it contains', 'How to verify it'],
          rows: [
            ['REGN_NO', 'Vehicle registration number', 'Match with the number on the RC and number plate'],
            ['STATUS', 'Registration status, such as ACTIVE', 'Send for review if it is not active'],
            ['REGISTERED_AT', 'Registering RTO and state', 'Match with the RTO printed on the RC'],
            ['OWNER_NAME', 'Registered owner', 'Match with the RC and the customer’s KYC name'],
            ['OWNER_SERIAL_NO', 'First, second or later owner', 'Check the ownership history a seller claims'],
            ['MAKER_DESC, MAKER_MODEL', 'Maker and model', 'Match with the RC and the vehicle itself'],
            ['CHASI_NO, ENG_NO', 'Chassis and engine number', 'Match with the RC and the numbers on the vehicle'],
            ['REGN_DT, REGN_UPTO', 'Registration date and validity', 'Confirm the vehicle’s age and that the registration has not expired'],
            ['FINANCER_DETAILS', 'Financer (hypothecation)', 'Check for an existing loan before you buy or lend'],
            ['INSURANCE_UPTO', 'Insurance validity', 'Check that the vehicle is insured'],
            ['BLACKLIST_STATUS, NOC_DETAILS', 'Blacklist and NOC record', 'Review the vehicle if anything is recorded'],
            ['usage', 'Limit, used and remaining verifications', 'Recharge before your limit runs out'],
          ],
        },
        {
          id: 'handle-results',
          label: 'For developers',
          title: 'What to do with each RC verification result',
          description: 'A mismatch is a reason to check, not proof of a fake RC.',
          columns: ['Result', 'Common reason', 'What to do'],
          rows: [
            ['All details match', 'The RC copy agrees with the registration record', 'Continue with your normal checks'],
            ['Owner name is different', 'Spelling or initials differ, or the vehicle was sold but not transferred', 'Compare the names by eye and ask for transfer papers'],
            ['Chassis or engine is different', 'Typing mistake, old RC copy or an edited RC', 'Check the numbers on the vehicle before you go ahead'],
            ['Financer is recorded', 'A loan is running, or it was closed but not removed from the RC', 'Ask for the loan closure letter or bank NOC'],
            ['Vehicle not found', 'Wrong vehicle number', 'Ask the user to correct it. The verification is not counted'],
            ['Check failed or timed out', 'The service is busy', 'Try again later. Never show the RC as verified'],
          ],
        },
        {
          id: 'api-comparison',
          label: 'Compare',
          title: 'RC verification API vs other vehicle APIs',
          description: 'Choose the API that fits the check you need.',
          columns: ['What you need', 'API to use'],
          rows: [
            ['Match an RC copy with the registration record', 'RC verification API (this page)'],
            ['Check insurance, PUC, fitness and tax before onboarding a vehicle', <Link to="/vehicle-verification-api" className={linkClass}>Vehicle verification API</Link>],
            ['Check only for a loan or hypothecation', <Link to="/vehicle-rc-with-financer-details-api" className={linkClass}>RC with financer details API</Link>],
            ['Find the vehicle number from a chassis number', <Link to="/chassis-number-to-vehicle-api" className={linkClass}>Chassis number to vehicle API</Link>],
            ['Verify the driver as well as the vehicle', <Link to="/driving-license-verification-api-india" className={linkClass}>Driving license verification API</Link>],
          ],
        },
      ]}
      features={{
        label: 'Use cases',
        title: 'RC verification API use cases',
        description: 'Verify vehicles from the number plate, for every kind of business.',
        items: [
          { icon: <IconWallet />, variant: 'brand', title: 'Vehicle loan & NBFC checks', description: 'Verify the RC owner, financer and hypothecation before you approve or close a vehicle loan.' },
          { icon: <IconShield />, variant: 'accent', title: 'Insurance onboarding', description: 'Confirm chassis, engine, model and owner before issuing or renewing a motor policy.' },
          { icon: <IconCar />, variant: 'success', title: 'Used car buying & selling', description: 'Check the RC, owner serial number, blacklist and NOC before you buy or list a vehicle.' },
          { icon: <IconChart />, variant: 'brand', title: 'Fleet & driver onboarding', description: 'Verify every truck, cab or bike added to your fleet or aggregator platform.' },
          { icon: <IconDocument />, variant: 'accent', title: 'Catch fake RC copies', description: 'Match the RC photo the customer uploaded against the registration record.' },
          { icon: <IconCode />, variant: 'success', title: 'For app developers', description: 'Add RC verification by vehicle number to your website, app or CRM with simple JSON.' },
          { icon: <IconMapPin />, variant: 'brand', title: 'All states of India', description: 'Two-wheelers, cars and commercial vehicles from any state or union territory, including BH series.' },
          { icon: <IconCheck />, variant: 'accent', title: `From ${LOOKUP_PRICE}, pay on success`, description: 'Prepaid limit with no monthly fee. Vehicles not found are returned to your limit.' },
        ],
      }}
      checklist={{
        id: 'pricing',
        label: 'Pricing',
        title: `RC verification API price: from ${LOOKUP_PRICE} per verification`,
        description: 'Full RC details in every successful verification.',
        price: {
          caption: 'Starting at',
          amount: LOOKUP_PRICE,
          text: 'per successful verification · no monthly fee',
        },
        listTitle: 'RC details returned',
        items: [
          'Registration status', 'Registering RTO', 'Owner name & serial number', 'Maker & model',
          'Chassis number', 'Engine number', 'Registration date & validity', 'Financer (hypothecation)',
          'Blacklist status', 'NOC details', 'Insurance & PUC validity', 'Fitness & road tax validity',
        ],
        note: 'Details are returned wherever they are available on the vehicle record.',
      }}
      audiences={{
        title: 'Who uses an RC verification API?',
        description: 'Anyone who needs to trust a vehicle’s RC.',
        items: [
          'Vehicle loan & NBFC companies', 'Motor insurance platforms & brokers', 'Used car dealers & marketplaces',
          'Fleet, cab & logistics operators', 'Vehicle rental & aggregator apps', 'KYC & verification platforms',
        ],
      }}
      related={[
        { to: '/rc-pdf-download-api', label: 'RC PDF download API' },
        { to: '/chassis-number-to-vehicle-api', label: 'Chassis number to vehicle API' },
        { to: '/rc-to-chassis-number-api', label: 'RC to chassis number API' },
        { to: '/vehicle-verification-api', label: 'Vehicle verification API' },
        { to: '/vehicle-rc-with-financer-details-api', label: 'RC with financer details API' },
        { to: '/vehicle-lookup-api', label: 'Vehicle lookup API' },
        { to: '/vahan-api', label: 'Vahan API' },
        { to: '/rc-verification-software', label: 'RC verification software' },
        { to: '/driving-license-verification-api-india', label: 'Driving license verification API' },
      ]}
      faq={{
        title: 'RC verification API — FAQ',
        description: 'RC details, matching, price and coverage.',
        items: rcVerificationApiFaqs,
      }}
      cta={{
        title: `Get your RC verification API key, from ${LOOKUP_PRICE}`,
        text: 'Contact RTO Sarthi on call or WhatsApp for your API key and verify the RC of any vehicle number in seconds.',
      }}
    />
  )
}
