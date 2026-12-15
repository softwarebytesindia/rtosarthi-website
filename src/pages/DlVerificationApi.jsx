import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconShield, IconCheck, IconWallet, IconCar, IconUsers, IconCode, IconMapPin, IconDocument } from '../components/Icons'
import { dlVerificationApiFaqs, DL_API_PRICE } from '../data/dlVerificationApi'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const requestExample = `{
  "dlNumber": "MH1220190012345",
  "dob": "15-08-1992"
}`

const responseExample = `{
  "success": true,
  "message": "Licence details fetched successfully",
  "dlNumber": "MH1220190012345",
  "data": {
    "NAME": "RAHUL DESHMUKH",
    "FATHER_NAME": "VIJAY DESHMUKH",
    "DOB": "15-08-1992",
    "STATUS": "ACTIVE",
    "ISSUE_DATE": "22-04-2019",
    "NON_TRANSPORT_VALID_FROM": "22-04-2019",
    "NON_TRANSPORT_VALID_UPTO": "14-08-2032",
    "TRANSPORT_VALID_FROM": "10-01-2023",
    "TRANSPORT_VALID_UPTO": "09-01-2028",
    "ISSUING_RTO": "PUNE RTO, MAHARASHTRA",
    "COV_DETAILS": [
      { "COV": "MCWG", "ISSUE_DATE": "22-04-2019" },
      { "COV": "LMV", "ISSUE_DATE": "22-04-2019" },
      { "COV": "LMV-TR", "ISSUE_DATE": "10-01-2023" }
    ],
    "ADDRESS": "KOTHRUD, PUNE, MAHARASHTRA 411038",
    "PHOTO": "<base64 image>"
  }
}`

const checkExample = `// Dates in the sample response are DD-MM-YYYY
const endOfDay = (date) => {
  const [day, month, year] = date.split("-");
  return new Date(year + "-" + month + "-" + day + "T23:59:59+05:30");
};

// Returns a list of problems. An empty list means all checks passed.
function checkLicence(data, { vehicleClass, transport }) {
  const problems = [];
  const validUpto = transport
    ? data.TRANSPORT_VALID_UPTO
    : data.NON_TRANSPORT_VALID_UPTO;

  if (data.STATUS !== "ACTIVE") problems.push("Licence is not active");
  if (!validUpto || endOfDay(validUpto) < new Date())
    problems.push("Validity is missing or over");
  if (!(data.COV_DETAILS || []).some((c) => c.COV === vehicleClass))
    problems.push("Vehicle class not on licence");

  return problems;
}

checkLicence(response.data, { vehicleClass: "LMV-TR", transport: true });`

export default function DlVerificationApi() {
  return (
    <ProductLanding
      hero={{
        title: `Driving License Verification API India — Verify Driving Licence by DL Number & Date of Birth, from ${DL_API_PRICE}`,
        intro: `The RTO Sarthi driving license verification API checks an Indian driving licence from its DL number and date of birth, and returns holder name, father’s name, licence status, validity, vehicle classes (COV), issuing RTO, address and photo as JSON in seconds. Pricing starts at ${DL_API_PRICE} per verification. It is also called a DL verification API or driving licence verification API.`,
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'Driving licence verification API',
        title: 'Driving license verification API for driver onboarding and KYC',
        description: 'Name, status, validity and vehicle classes checked automatically in your software.',
        paragraphs: [
          <>
            Cab aggregators, delivery apps, logistics companies, vehicle rental businesses and insurers all collect
            driving licence copies. A photo of a DL can be old, expired, edited or belong to someone else.{' '}
            {s('Driving licence verification')} means checking the details against the licence record, not trusting the card.
          </>,
          <>
            The {s('RTO Sarthi driving license verification API')} does that from the DL number and date of birth. Your software
            gets the holder’s name, father’s name, licence status, non-transport and transport validity, the{' '}
            {s('vehicle classes the driver is allowed to drive')}, issuing RTO, address and photo, ready to match with
            the driver’s KYC. It works for licences from {s('every state of India')} and
            starts at {s(`${DL_API_PRICE} per verification`)}.
          </>,
          <>
            Need to verify the vehicle as well? Use the{' '}
            <Link to="/vehicle-rc-verification-api" className={linkClass}>vehicle RC verification API</Link> or the{' '}
            <Link to="/vehicle-verification-api" className={linkClass}>vehicle verification API</Link> to onboard the
            driver and the vehicle together. Not a developer? Check licences on screen with{' '}
            <Link to="/driving-licence-verification-software" className={linkClass}>
              driving licence verification software
            </Link>
            .
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the Sarathi or Parivahan portal and is
            not affiliated with the Ministry of Road Transport and Highways or NIC. Use of the API is subject to our{' '}
            <Link to="/api-terms-of-use" className={linkClass}>API terms of use</Link>.
          </span>,
        ],
      }}
      steps={{
        title: 'How the driving license verification API works',
        description: 'Live in your software, usually the same day.',
        items: [
          { title: 'Get an API key', description: 'Contact us and tell us your monthly verification volume. We create a private API key for your business.' },
          { title: 'Send the DL number', description: 'Your app, onboarding system or CRM sends the DL number and the holder’s date of birth.' },
          { title: 'Match the licence details', description: 'Compare name, photo, status, validity and vehicle classes with the driver’s documents and flag any mismatch.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'Driving licence verification API: sample request and JSON response',
        description: 'NAME, DOB and PHOTO to match the driver, STATUS and validity dates to check the licence, COV_DETAILS to check what they can drive.',
        blocks: [
          { label: 'Request', code: requestExample },
          { label: 'JSON response', code: responseExample },
          { label: 'Example check in JavaScript', code: checkExample },
        ],
        note: 'Sample data, shortened. Your integration guide lists the exact fields and values. Details are returned wherever they are available on the licence record.',
      }}
      tables={[
        {
          id: 'what-to-check',
          label: 'Checklist',
          title: 'What to check before you approve a driver',
          description: 'A licence that exists is not always the right licence. Check these five things.',
          columns: ['Check', 'Compare in the response', 'If it does not match'],
          rows: [
            ['Right person', 'NAME, DOB and PHOTO with the driver’s KYC and selfie', 'Ask for another ID and review manually'],
            ['Licence status', 'STATUS is active', 'Hold the driver until the licence is in order'],
            ['Validity', 'Transport or non-transport validity, based on the job', 'Ask the driver to renew, then verify again'],
            ['Vehicle class', 'COV_DETAILS includes the class for your vehicle', 'Do not assign that vehicle'],
            ['Expiry ahead', 'Save the validity end date', 'Set a reminder and verify again before it ends'],
          ],
          note: 'The API gives you the details. The decision to approve or reject a driver stays with your team.',
        },
        {
          id: 'vehicle-classes',
          label: 'COV codes',
          title: 'Vehicle classes on an Indian driving licence',
          description: 'Common class of vehicle (COV) codes you will see in the API response.',
          columns: ['COV code', 'Full form', 'Typical vehicles'],
          rows: [
            ['MCWOG', 'Motorcycle without gear', 'Scooters and mopeds'],
            ['MCWG', 'Motorcycle with gear', 'Motorcycles, and scooters'],
            ['LMV', 'Light motor vehicle', 'Cars, jeeps and small vans'],
            ['LMV-TR', 'Light motor vehicle, transport', 'Taxis and light goods vehicles'],
            ['HGMV', 'Heavy goods motor vehicle', 'Trucks and trailers'],
            ['HPMV', 'Heavy passenger motor vehicle', 'Buses'],
            ['TRANS', 'Transport vehicle', 'Commercial goods and passenger vehicles'],
          ],
          note: 'Codes can differ by state and by the age of the licence, and rules on which class covers a commercial vehicle can change. Confirm the current rule for your type of vehicle.',
        },
        {
          id: 'dl-number-format',
          label: 'DL number',
          title: 'Driving licence number format in India',
          description: 'Check the format in your form first, so typing mistakes do not become failed searches. Example: MH1220190012345.',
          columns: ['Part', 'Example', 'Meaning'],
          rows: [
            ['First 2 letters', 'MH', 'State or union territory code'],
            ['Next 2 digits', '12', 'RTO code'],
            ['Next 4 digits', '2019', 'Year of issue'],
            ['Last 7 digits', '0012345', 'Licence serial number'],
          ],
          note: 'This is the common 15-character format. Some older licences are printed in a different format, so let users submit those for review instead of blocking them.',
        },
      ]}
      features={{
        label: 'Use cases',
        title: 'Driving license verification API use cases',
        description: 'Verify drivers from their licence number, for every kind of business.',
        items: [
          { icon: <IconUsers />, variant: 'brand', title: 'Driver onboarding', description: 'Verify every cab, auto, bike-taxi or delivery driver before they join your platform.' },
          { icon: <IconCar />, variant: 'accent', title: 'Fleet & logistics', description: 'Confirm truck and bus drivers hold a valid transport licence for the right vehicle class.' },
          { icon: <IconWallet />, variant: 'success', title: 'Self-drive & vehicle rental', description: 'Check the renter’s licence is genuine and valid before you hand over the keys.' },
          { icon: <IconShield />, variant: 'brand', title: 'Motor insurance & claims', description: 'Verify the driver’s licence status and classes when issuing a policy or settling a claim.' },
          { icon: <IconDocument />, variant: 'accent', title: 'Catch fake DL copies', description: 'Match the licence photo the driver uploaded against the licence record and photo.' },
          { icon: <IconCheck />, variant: 'success', title: 'KYC & background checks', description: 'Use the DL as an identity document with name, date of birth, address and photo.' },
          { icon: <IconCode />, variant: 'brand', title: 'For app developers', description: 'Add driving licence verification to your website, app or HR system with simple JSON.' },
          { icon: <IconMapPin />, variant: 'accent', title: 'All states of India', description: 'Licences issued by RTOs in every state and union territory, transport and non-transport.' },
        ],
      }}
      checklist={{
        id: 'pricing',
        label: 'Pricing & details',
        title: `Driving license verification API price: from ${DL_API_PRICE} per verification`,
        description: 'Every verification returns the full set of licence details below.',
        price: {
          caption: 'Starts at',
          amount: DL_API_PRICE,
          text: 'per verification. Your exact price depends on your monthly volume.',
        },
        listTitle: 'DL details returned',
        items: [
          'Holder name', 'Father’s / husband’s name', 'Date of birth', 'Licence status (active / expired)',
          'Date of issue', 'Non-transport validity', 'Transport validity', 'Vehicle classes (COV) with issue dates',
          'Issuing RTO', 'Address', 'Photo',
        ],
        note: 'Details are returned wherever they are available on the licence record.',
      }}
      audiences={{
        title: 'Who uses a driving licence verification API?',
        description: 'Anyone who needs to trust a driver’s licence.',
        items: [
          'Cab & bike-taxi aggregators', 'Delivery & logistics companies', 'Self-drive car & bike rentals',
          'Fleet & transport operators', 'Motor insurance platforms', 'KYC, HR & background verification platforms',
        ],
      }}
      related={[
        { to: '/vehicle-rc-verification-api', label: 'Vehicle RC verification API' },
        { to: '/vehicle-verification-api', label: 'Vehicle verification API' },
        { to: '/vehicle-insurance-api', label: 'Vehicle insurance API' },
        { to: '/vahan-api', label: 'Vahan API' },
        { to: '/driving-licence-verification-software', label: 'Driving licence verification software' },
        { to: '/driving-licence-software', label: 'Driving licence software' },
      ]}
      faq={{
        title: 'Driving license verification API — FAQ',
        description: 'Licence details, validity, vehicle classes and pricing.',
        items: dlVerificationApiFaqs,
      }}
      cta={{
        title: `Get your driving license verification API key, from ${DL_API_PRICE}`,
        text: 'Contact RTO Sarthi on call or WhatsApp with your monthly volume for an API key and a quote.',
      }}
    />
  )
}
