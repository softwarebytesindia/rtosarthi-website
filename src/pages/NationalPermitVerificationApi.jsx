import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconBell, IconChart, IconShield, IconUsers, IconCar, IconCode, IconMapPin, IconDocument } from '../components/Icons'
import { nationalPermitApiFaqs, NATIONAL_PERMIT_API_PRICE } from '../data/nationalPermitApi'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const requestExample = `{
  "vehicleNumber": "CG04NK4417"
}`

const responseExample = `{
  "success": true,
  "message": "Permit details fetched successfully",
  "vehicleNumber": "CG04NK4417",
  "data": {
    "permitFound": true,
    "permitNo": "CG2022-NP-4417B",
    "permitType": "NATIONAL PERMIT",
    "permitCategory": "GOODS CARRIAGE",
    "issuingRto": "RAIPUR",
    "issuingState": "CHHATTISGARH",
    "partA": {
      "validFrom": "14-Mar-2022",
      "validUpto": "13-Mar-2027"
    },
    "partB": {
      "authorisationNo": "NP/CG/2026/118204",
      "validFrom": "14-Mar-2026",
      "validUpto": "13-Mar-2027"
    },
    "permitStatus": "ACTIVE",
    "vehicleClass": "GOODS CARRIER (HGV)"
  }
}`

const checkExample = `// Run on your server: never put the API key in an app or web page
const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
function parseDate(text) { // "13-Mar-2027" -> end of that day
  const [d, m, y] = text.split("-");
  return new Date(Number(y), MONTHS[m], Number(d), 23, 59, 59);
}

async function checkNationalPermit(vehicleNumber) {
  const res = await fetch(process.env.RTOSARTHI_PERMIT_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.RTOSARTHI_API_KEY,
    },
    body: JSON.stringify({ vehicleNumber }),
  });
  const result = await res.json();
  if (!result.success) return { status: "CHECK_FAILED" }; // retry later, never treat as valid
  if (!result.data.permitFound) return { status: "NO_PERMIT" };

  const today = new Date();
  const partAValid = parseDate(result.data.partA.validUpto) >= today;
  const partBValid = parseDate(result.data.partB.validUpto) >= today;
  return {
    status: partAValid && partBValid ? "VALID" : "EXPIRED",
    permitNo: result.data.permitNo,
    partAUpto: result.data.partA.validUpto,
    partBUpto: result.data.partB.validUpto,
  };
}`

export default function NationalPermitVerificationApi() {
  return (
    <ProductLanding
      hero={{
        title: `National Permit Verification API — Check Truck Permit, Part A & Part B Validity by Vehicle Number, from ${NATIONAL_PERMIT_API_PRICE}`,
        intro: `The RTO Sarthi national permit verification API fast-checks the permit of any goods vehicle from its vehicle number and returns the permit number, permit type, issuing RTO and state, Part A permit validity, Part B national authorisation validity and permit status as JSON, so your software can confirm a truck may run across India before you load, hire or finance it. Pricing starts at ${NATIONAL_PERMIT_API_PRICE} per vehicle check.`,
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Get Pricing', href: '/contact' },
      ]}
      overview={{
        label: 'National permit check by API',
        title: 'National permit API to verify a truck before it carries your load',
        description: 'For transporters, freight platforms, fleets, lenders and insurers.',
        paragraphs: [
          <>
            A goods vehicle needs a {s('national permit')} to carry goods outside its home state. It has two parts:{' '}
            {s('Part A')}, the permit issued by the home state RTO and generally valid for five years, and{' '}
            {s('Part B')}, the national authorisation whose fee is paid every year. If either part has expired, the
            truck can be stopped and fined at a check post, the load is delayed and an insurance claim can be disputed.
          </>,
          <>
            The {s('RTO Sarthi national permit verification API')} lets your software check any vehicle number in one
            request and get the {s('permit number, permit type, issuing RTO and state, Part A and Part B valid from and valid upto dates and permit status')}.
            Check trucks when you onboard them, before every trip, or on a schedule, and{' '}
            {s('alert the owner or fleet manager')} before Part A or Part B expires.
          </>,
          <>
            The API is for checking permit details only. Permits are renewed through the official transport department
            channels. Want WhatsApp reminders without writing code? Use{' '}
            <Link to="/national-permit-renewal-reminder-software" className={linkClass}>national permit renewal reminder software</Link>.
            Need fitness, insurance and tax validity too? See the{' '}
            <Link to="/vehicle-fitness-details-api" className={linkClass}>vehicle fitness details API</Link>.
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the Vahan, Parivahan or national permit
            portal and is not affiliated with the Ministry of Road Transport and Highways, NIC or any state transport
            department. Use of the API is subject to our{' '}
            <Link to="/api-terms-of-use" className={linkClass}>API terms of use</Link>.
          </span>,
        ],
      }}
      steps={{
        title: 'How to integrate the national permit verification API',
        description: 'From API key to your first permit check, usually the same day.',
        items: [
          { title: 'Get a quote & API key', description: 'Tell us how many vehicles you will check and how often. We share pricing and create a private API key.' },
          { title: 'Hit the permit check API', description: 'Your server sends the vehicle number and gets the permit number, type, issuing RTO and Part A and Part B validity as JSON.' },
          { title: 'Show status & send alerts', description: 'Mark the truck as valid, expiring soon or expired, and remind the owner before Part A or Part B runs out.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'National permit API sample request, JSON response and check code',
        description: 'partA is the home state permit and partB is the national authorisation. Both must be valid for the truck to run across India.',
        blocks: [
          { label: 'Request', code: requestExample },
          { label: 'JSON response', code: responseExample },
          { label: 'Check national permit in JavaScript (Node.js)', code: checkExample },
        ],
        note: 'Sample data. Details are returned wherever they are available on the permit record. Your integration guide gives the API address, authentication and exact fields.',
      }}
      tables={[
        {
          id: 'response-fields',
          label: 'API reference',
          title: 'National permit API request and response fields',
          description: 'Field names and types used in the sample above.',
          columns: ['Field', 'Type', 'Description'],
          rows: [
            ['vehicleNumber', 'string', 'Request: the vehicle registration number to check, such as CG04NK4417'],
            ['success', 'boolean', 'Whether the check was completed'],
            ['message', 'string', 'Readable result of the check'],
            ['data.permitFound', 'boolean', 'Whether a permit is recorded against the vehicle number'],
            ['data.permitNo', 'string', 'Permit number'],
            ['data.permitType', 'string', 'Type of permit, such as NATIONAL PERMIT'],
            ['data.permitCategory', 'string', 'Permit category, such as GOODS CARRIAGE'],
            ['data.issuingRto', 'string', 'RTO that issued the permit'],
            ['data.issuingState', 'string', 'Home state of the permit'],
            ['data.partA.validFrom / validUpto', 'string', 'Part A (home state permit) validity dates, such as 13-Mar-2027'],
            ['data.partB.authorisationNo', 'string', 'Part B national authorisation number'],
            ['data.partB.validFrom / validUpto', 'string', 'Part B (national authorisation) validity dates'],
            ['data.permitStatus', 'string', 'Permit status on the record, such as ACTIVE'],
            ['data.vehicleClass', 'string', 'Vehicle class, such as GOODS CARRIER (HGV)'],
          ],
        },
        {
          id: 'permit-status',
          label: 'Status guide',
          title: 'Reading Part A and Part B validity',
          description: 'What to show your user for each result.',
          columns: ['Result', 'Meaning', 'What your software should do'],
          rows: [
            ['Part A and Part B valid', 'The truck may run across India on national permit', 'Show valid with both expiry dates and allow the trip or onboarding'],
            ['Part B expiring soon', 'The yearly national authorisation fee is due shortly', 'Remind the owner, for example 30, 15 and 7 days before'],
            ['Part B expired, Part A valid', 'The home state permit is valid but not the national authorisation', 'Block interstate trips until Part B is renewed'],
            ['Part A expired', 'The permit itself has expired', 'Mark the permit as expired and block the vehicle until it is renewed'],
            ['No permit found', 'No permit is recorded against this vehicle number', 'Ask the user to confirm the number; do not treat as valid'],
          ],
          note: 'A permit renewed recently can take time to show on the record. Keep the renewal receipt until the new dates appear.',
        },
        {
          id: 'handle-results',
          label: 'For developers',
          title: 'Permit check results your app should handle',
          description: 'Plan for these cases before you go live, so users never see a wrong “valid”.',
          columns: ['Situation', 'What to do'],
          rows: [
            ['Permit found', 'Show the permit number, type, issuing state and both validity dates'],
            ['Wrong vehicle number', 'Check the format in your form and ask the user to correct it'],
            ['Check failed or timed out', 'Try again later and keep the last result. Never show it as valid'],
            ['Dates changed since last check', 'Update the saved dates and reset reminders for the new expiry'],
          ],
        },
        {
          id: 'check-frequency',
          label: 'Plan your usage',
          title: 'When should you check national permits?',
          description: 'Check often enough to act in time, without paying for checks you do not need.',
          columns: ['Business', 'Suggested check'],
          rows: [
            ['Freight marketplaces & load boards', 'When a truck is onboarded, and before assigning an interstate load'],
            ['Transporters & fleet owners', 'Once a month for every truck, plus before long trips'],
            ['Vehicle finance & insurance', 'At loan or policy issue, and at renewal'],
            ['RTO agents', 'Before starting permit renewal or transfer work'],
          ],
          note: 'To estimate your volume, multiply vehicles by checks per month. For example, 200 trucks checked monthly is 200 checks a month. Share this number with us for a quote.',
        },
      ]}
      features={{
        label: 'Use cases',
        title: 'National permit verification API use cases',
        description: 'Know a truck’s permit is valid before it is on the highway.',
        items: [
          { icon: <IconShield />, variant: 'brand', title: 'Truck onboarding', description: 'Verify the national permit before a truck joins your platform or fleet, together with RC, fitness and insurance.' },
          { icon: <IconMapPin />, variant: 'accent', title: 'Interstate trip check', description: 'Confirm Part B is valid before assigning a load that crosses state borders.' },
          { icon: <IconBell />, variant: 'success', title: 'Permit renewal alerts', description: 'Save Part A and Part B expiry dates and remind owners before they lapse.' },
          { icon: <IconChart />, variant: 'brand', title: 'Fleet permit dashboard', description: 'See valid, expiring and expired permits across every truck in one place.' },
          { icon: <IconDocument />, variant: 'accent', title: 'RTO agents', description: 'Check permit details before renewal work and tell the transporter what is due.' },
          { icon: <IconUsers />, variant: 'success', title: 'Finance & insurance', description: 'Confirm a commercial vehicle has a valid permit at loan or policy issue.' },
          { icon: <IconCode />, variant: 'brand', title: 'Simple JSON for developers', description: 'One request per vehicle number with Part A and Part B in separate objects, plus help on WhatsApp.' },
          { icon: <IconCar />, variant: 'accent', title: 'Goods vehicles across India', description: 'Trucks, trailers and goods carriers registered in states across India.' },
        ],
      }}
      checklist={{
        id: 'pricing',
        label: 'Pricing & details',
        title: `National permit API price: from ${NATIONAL_PERMIT_API_PRICE} per vehicle check`,
        description: 'Permit details with Part A and Part B validity for any vehicle number.',
        price: {
          caption: 'Starts at',
          amount: NATIONAL_PERMIT_API_PRICE,
          text: 'per vehicle check. Your exact price depends on your monthly volume.',
        },
        listTitle: 'Permit details returned',
        items: [
          'Permit number', 'Permit type & category', 'Issuing RTO & state', 'Part A valid from & upto',
          'Part B authorisation number', 'Part B valid from & upto', 'Permit status', 'Vehicle class',
        ],
        note: 'Details are returned wherever they are available on the permit record.',
      }}
      audiences={{
        title: 'Who uses a national permit verification API?',
        description: 'Businesses that move goods across states or depend on trucks that do.',
        items: [
          'Transport & logistics companies', 'Freight marketplaces & load boards', 'Truck fleet owners',
          'Commercial vehicle finance & NBFCs', 'Motor insurance companies & agents', 'RTO agents & fleet software developers',
        ],
      }}
      related={[
        { to: '/national-permit-renewal-reminder-software', label: 'National permit renewal reminder software' },
        { to: '/vehicle-fitness-details-api', label: 'Vehicle fitness details API' },
        { to: '/vehicle-verification-api', label: 'Vehicle verification API' },
        { to: '/vehicle-insurance-api', label: 'Vehicle insurance API' },
        { to: '/rc-to-road-tax-details-api', label: 'RC to road tax details API' },
        { to: '/e-challan-api', label: 'E-challan API' },
        { to: '/vehicle-document-expiry-reminder-software', label: 'Vehicle document expiry reminder software' },
      ]}
      faq={{
        title: 'National permit verification API — FAQ',
        description: 'Part A and Part B, permit checks, alerts, integration and pricing.',
        items: nationalPermitApiFaqs,
      }}
      cta={{
        title: `Get your national permit API key, from ${NATIONAL_PERMIT_API_PRICE}`,
        text: 'Contact RTO Sarthi on call or WhatsApp with your number of vehicles for pricing and an API key, and check every truck’s permit in seconds.',
      }}
    />
  )
}
