import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconShield, IconCheck, IconWallet, IconCar, IconClock, IconCode, IconMapPin, IconDocument } from '../components/Icons'
import { rcPdfDownloadApiFaqs } from '../data/rcPdfDownloadApi'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const requestExample = `{
  "rc_number": "CG04AB1234"
}`

const responseExample = `{
  "success": true,
  "status_code": 200,
  "message_code": "success",
  "message": "RC PDF created successfully",
  "transaction_id": "TXN20261211143005123K7M4A7K3M",
  "data": {
    "rc_number": "CG04AB1234",
    "file_name": "RC-CG04AB1234.pdf",
    "download_url": "https://api.rtosarthi.com/v1/rc-pdf/download/...",
    "expires_at": "2026-12-12T09:00:05.000Z"
  }
}`

const nodeExample = `import { writeFile } from "node:fs/promises";

// Run this on your server, so your API key stays private
async function downloadRcPdf(vehicleNumber) {
  const res = await fetch(process.env.RC_PDF_API_URL, {
    method: "POST",
    headers: {
      "x-api-key": process.env.RTO_SARTHI_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ rc_number: vehicleNumber }),
  });
  const reply = await res.json();
  if (!reply.success) throw new Error(reply.message);

  // The link needs no API key and works for 24 hours
  const pdf = await fetch(reply.data.download_url);
  if (!pdf.ok) throw new Error("Could not download the RC PDF");
  await writeFile(reply.data.file_name, Buffer.from(await pdf.arrayBuffer()));
  return reply.data.file_name;
}`

export default function RcPdfDownloadApi() {
  return (
    <ProductLanding
      hero={{
        title: 'RC PDF Download API — Get Vehicle RC PDF by Vehicle Number',
        intro:
          'The RTO Sarthi RC PDF download API turns a vehicle number into a ready RC PDF. Send the number from your website, app or CRM and get a link to a smart card style RC, front and back, to save, print or share.',
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'RC PDF by API',
        title: 'What is an RC PDF download API?',
        description: 'It adds RC PDF download to your own software.',
        paragraphs: [
          <>
            Insurance, loan and vehicle dealing work all need an RC copy in the file. Asking the customer for a clear
            photo takes time, and downloading RCs one by one does not work when you handle many vehicles.
          </>,
          <>
            With an {s('RC PDF download API')}, your software sends the {s('vehicle number')} and gets back a{' '}
            {s('download link for the RC PDF')}. You do not have to design the RC, fill in the details or run a PDF
            tool on your server. It works for vehicles registered in any state of India.
          </>,
          <>
            Need the details as data, not a document? Use the{' '}
            <Link to="/vehicle-rc-verification-api" className={linkClass}>vehicle RC verification API</Link>. Not a
            developer? Get the same kind of PDF in our app with{' '}
            <Link to="/rc-download-pdf" className={linkClass}>RC download PDF</Link>.
          </>,
          <span className="text-sm">
            The RC PDF is a computer-generated copy for reference and records. It does not replace the original RC or
            the DigiLocker / mParivahan digital RC. RTO Sarthi is an independent private software company, not
            affiliated with the Ministry of Road Transport and Highways or NIC. Use of the API is subject to our{' '}
            <Link to="/api-terms-of-use" className={linkClass}>API terms of use</Link>.
          </span>,
        ],
      }}
      steps={{
        title: 'How to download an RC PDF by API',
        description: 'One request for the link, one to get the file.',
        items: [
          { title: 'Get an API key', description: 'Contact us, tell us your use and volume, and get a private API key for your business.' },
          { title: 'Send the vehicle number', description: 'Your software sends a POST request with the vehicle number and your key.' },
          { title: 'Download the RC PDF', description: 'Open download_url from the reply to save, print or share the PDF.' },
        ],
      }}
      code={{
        label: 'Sample request & response',
        title: 'RC PDF download API sample request and response',
        description: 'Send rc_number, then read download_url and file_name from the reply.',
        blocks: [
          { label: 'Request body (POST)', code: requestExample },
          { label: 'JSON response', code: responseExample },
          { label: 'Download and save the RC PDF in Node.js', code: nodeExample },
        ],
        note: 'Sample data; the link is shortened. You get the API address and full documentation with your account.',
      }}
      tables={[
        {
          id: 'response-fields',
          label: 'API reference',
          title: 'RC PDF API response fields',
          description: 'Everything you need to save the file.',
          columns: ['Field', 'What it contains', 'How to use it'],
          rows: [
            ['success', 'true when the RC PDF is ready', 'Check it before you read data'],
            ['message_code', 'Result code, such as success or no_record_found', 'Use it in your code to decide what to do next'],
            ['transaction_id', 'Unique id of this API call', 'Save it, and quote it if you need support'],
            ['rc_number', 'Vehicle number of the RC', 'Match it with the number you sent'],
            ['file_name', 'Name for the PDF, such as RC-CG04AB1234.pdf', 'Save the file with this name'],
            ['download_url', 'Link to the RC PDF', 'Open it with GET. No API key needed'],
            ['expires_at', 'Time the link stops working (UTC)', 'Save the PDF before this time'],
          ],
        },
        {
          id: 'errors',
          label: 'For developers',
          title: 'RC PDF API errors and what to do',
          description: 'Every error has a clear code and message.',
          columns: ['Status', 'What it means', 'What to do'],
          rows: [
            ['401', 'API key is missing or wrong', 'Check the x-api-key header'],
            ['402', 'Balance is lower than your rate', 'Add balance and send the request again'],
            ['404', 'No record found for this vehicle number', 'Ask the user to check the number'],
            ['410', 'The download link is older than 24 hours', 'Request the RC PDF again for a new link'],
            ['422', 'The vehicle number is not valid', 'Show the message to the user. Not charged'],
            ['502', 'The service is busy', 'Wait a little and retry once. Not charged'],
          ],
        },
        {
          id: 'api-comparison',
          label: 'Compare',
          title: 'RC PDF download API vs other ways to get an RC',
          description: 'Choose the one that fits your work.',
          columns: ['What you need', 'What to use'],
          rows: [
            ['RC PDF inside your own website, app or CRM', 'RC PDF download API (this page)'],
            ['RC details as JSON, to check or save in a database', <Link to="/vehicle-rc-verification-api" className={linkClass}>Vehicle RC verification API</Link>],
            ['RC PDF for a few vehicles, without coding', <Link to="/rc-download-pdf" className={linkClass}>RC download PDF</Link>],
            ['RC download with client records for an RTO office', <Link to="/rc-download-software" className={linkClass}>RC download software</Link>],
          ],
        },
      ]}
      features={{
        title: 'RC PDF download API features',
        description: 'Simple to connect and easy to use.',
        items: [
          { icon: <IconDocument />, variant: 'brand', title: 'Smart card style RC PDF', description: 'Front and back of the RC in one clean PDF, ready to print or attach to a file.' },
          { icon: <IconCode />, variant: 'accent', title: 'No PDF work for you', description: 'We make the PDF. Your software only sends a number and opens a link.' },
          { icon: <IconClock />, variant: 'success', title: 'Link works for 24 hours', description: 'Download the same RC PDF as many times as you like in that time, at no extra charge.' },
          { icon: <IconShield />, variant: 'brand', title: 'Signed download links', description: 'Each link is signed and expires by itself. Anyone with the link can open it, so share it with care.' },
          { icon: <IconMapPin />, variant: 'accent', title: 'All states of India', description: 'Cars, bikes, trucks, buses and tractors from any state or union territory.' },
          { icon: <IconCheck />, variant: 'success', title: 'Wrong numbers are free', description: 'An invalid vehicle number is stopped before the search, with a message saying what is wrong.' },
          { icon: <IconCar />, variant: 'brand', title: 'One vehicle or thousands', description: 'Get an RC PDF for one customer, or for a full fleet one after another.' },
          { icon: <IconWallet />, variant: 'accent', title: 'Prepaid balance', description: 'Add balance and pay per RC PDF, at a rate based on your volume.' },
        ],
      }}
      checklist={{
        id: 'rc-pdf-details',
        label: 'Inside the PDF',
        title: 'Details in the RC PDF',
        description: 'The same details you look for on an RC card.',
        listTitle: 'RC PDF contains',
        items: [
          'Registration number', 'Registration date & validity', 'Owner name & serial', 'Son / daughter / wife of',
          'Owner address', 'Chassis number', 'Engine / motor number', 'Maker & model', 'Fuel & emission norms',
          'Colour & body type', 'Seating capacity', 'Unladen weight', 'Cubic capacity', 'Month & year of manufacture',
          'Financier (HP)', 'Registration authority',
        ],
        note: 'Details are shown wherever they are available on the vehicle record.',
      }}
      audiences={{
        title: 'Who uses an RC PDF download API?',
        description: 'Businesses that need an RC copy in every file.',
        items: [
          'Insurance platforms & brokers', 'Vehicle loan & NBFC companies', 'Used car & bike marketplaces',
          'Fleet & logistics software', 'RTO service portals', 'CRM & app developers',
        ],
      }}
      related={[
        { to: '/vehicle-rc-verification-api', label: 'Vehicle RC verification API' },
        { to: '/vehicle-information-api', label: 'Vehicle information API' },
        { to: '/rc-to-mobile-number-api', label: 'RC to mobile number API' },
        { to: '/chassis-number-to-vehicle-api', label: 'Chassis number to vehicle API' },
        { to: '/rc-download-pdf', label: 'RC download PDF' },
        { to: '/rc-pdf-download-portal', label: 'RC PDF download portal' },
        { to: '/rc-download-software', label: 'RC download software' },
      ]}
      faq={{
        title: 'RC PDF download API — FAQ',
        description: 'Download links, details, price and validity.',
        items: rcPdfDownloadApiFaqs,
      }}
      cta={{
        title: 'Get your RC PDF download API key',
        text: 'Contact RTO Sarthi on call or WhatsApp for your API key and rate, and add RC PDF download to your software.',
      }}
    />
  )
}
