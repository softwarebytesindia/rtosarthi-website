import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconDocument, IconClock, IconCar, IconWallet, IconWhatsApp, IconChart } from '../components/Icons'
import { rcDownloadPdfFaqs, RC_DOWNLOAD_PDF_PATH } from '../data/rcDownloadPdf'
import { LOOKUP_PRICE } from '../data/vehicleInfo'
import { getWhatsappUrlForPath } from '../data/contact'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'
const whatsapp = { href: getWhatsappUrlForPath(RC_DOWNLOAD_PDF_PATH), target: '_blank', rel: 'noopener noreferrer' }

export default function RcDownloadPdf() {
  return (
    <ProductLanding
      hero={{
        title: `RC Download PDF — Get Vehicle RC PDF by Vehicle Number at ${LOOKUP_PRICE}`,
        intro: `Enter a vehicle number and download its RC as a PDF in seconds, ready to print, save or send on WhatsApp. ${LOOKUP_PRICE} per vehicle, for cars, bikes, trucks and buses from any state.`,
      }}
      buttons={[
        { label: 'Get RC PDF on WhatsApp', ...whatsapp },
        { label: 'Book Demo', ...whatsapp },
      ]}
      overview={{
        label: 'RC PDF download',
        title: 'Download vehicle RC in PDF format',
        description: 'A clean, readable RC copy from just the vehicle number.',
        paragraphs: [
          <>
            Clients often send a blurred photo of their RC, or only the vehicle number. Copying a chassis number from
            a faded card leads to mistakes in insurance, transfer and loan papers. A {s('clear RC PDF')} gives you
            typed details you can read, print and file.
          </>,
          <>
            With RTO Sarthi, one search gives you two files: the {s('RC PDF in smart card style')}, front and back,
            and the {s('Vehicle Particulars PDF')} as a full-page sheet. Both are normal PDF files that open on any
            phone or computer.
          </>,
          <>
            Need more than the PDF? See our{' '}
            <Link to="/rc-download-software" className={linkClass}>RC download software for RTO agents</Link>, or{' '}
            <Link to="/rc-verification-software" className={linkClass}>RC verification software</Link> to check many
            vehicles in bulk.
          </>,
          <span className="text-sm">
            Only need the RC of your own vehicle? You can get the official digital RC in the government’s DigiLocker
            or mParivahan app. RTO Sarthi is an independent private software company, not a government portal.
          </span>,
        ],
      }}
      steps={{
        title: 'How to download RC PDF by vehicle number',
        description: 'Three steps on your phone or computer.',
        items: [
          { title: 'Enter vehicle number', description: 'Open RC Lookup in RTO Sarthi and type the number, like MH12AB1234.' },
          { title: 'Check the details', description: 'Match the owner, model, chassis and engine number on screen.' },
          { title: 'Download RC PDF', description: 'Click Download RC PDF, then print it, save it or share it on WhatsApp.' },
        ],
      }}
      features={{
        title: 'What you get with every RC PDF',
        description: 'One search, everything you need for the file.',
        items: [
          { icon: <IconDocument />, variant: 'brand', title: 'Smart card style RC', description: 'Front and back of the RC with state header, registration details and QR code.' },
          { icon: <IconChart />, variant: 'accent', title: 'Vehicle Particulars PDF', description: 'A full-page particulars sheet from the same search, at no extra cost.' },
          { icon: <IconWallet />, variant: 'success', title: `${LOOKUP_PRICE} per vehicle`, description: 'Pay only for the vehicles you search.' },
          { icon: <IconClock />, variant: 'brand', title: 'Download again free', description: 'Past searches stay in your history, so a lost PDF costs nothing to download again.' },
          { icon: <IconCar />, variant: 'accent', title: 'All vehicles, all states', description: 'Cars, bikes, trucks, buses and tractors registered anywhere in India.' },
          { icon: <IconWhatsApp />, variant: 'whatsapp', title: 'Easy to share', description: 'Send the PDF to your client on WhatsApp or email, or print it at your office.' },
        ],
      }}
      checklist={{
        id: 'rc-pdf-details',
        label: 'Inside the PDF',
        title: 'Details shown in the RC PDF',
        description: 'The same details you look for on an RC card.',
        listTitle: 'RC PDF contains',
        items: [
          'Registration number', 'Registration date & validity', 'Owner name & serial', 'Son / daughter / wife of',
          'Owner address', 'Chassis number', 'Engine / motor number', 'Maker & model', 'Vehicle class',
          'Fuel & emission norms', 'Colour & body type', 'Seating capacity', 'Unladen weight', 'Cubic capacity',
          'Financier (HP)', 'Registration authority',
        ],
        note: 'The RC PDF is a computer-generated copy for reference and client records. It does not replace the original RC or the DigiLocker / mParivahan digital RC.',
      }}
      audiences={{
        title: 'Who downloads RC PDFs with RTO Sarthi?',
        description: 'For businesses that need RC copies regularly.',
        items: [
          'RTO agents & consultants', 'Insurance agents & POSPs', 'Used car & bike dealers',
          'Vehicle loan agents & financers', 'Transporters & fleet owners', 'PUC centres',
        ],
      }}
      related={[
        { to: '/rc-download-software', label: 'RC download software' },
        { to: '/rc-pdf-download-api', label: 'RC PDF download API' },
        { to: '/rc-pdf-download-portal', label: 'RC PDF download portal' },
        { to: '/rc-verification-software', label: 'RC verification software' },
        { to: '/vehicle-details-software', label: 'Vehicle details software' },
        { to: '/driving-licence-download-software', label: 'Driving licence download software' },
      ]}
      faq={{
        title: 'RC download PDF — FAQ',
        description: 'Cost, validity, printing and sharing of the RC PDF.',
        items: rcDownloadPdfFaqs,
      }}
      cta={{
        title: 'Get your first RC PDF today',
        text: `Message us on WhatsApp to open your RTO Sarthi account and download RC PDFs at ${LOOKUP_PRICE} per vehicle.`,
      }}
    />
  )
}
