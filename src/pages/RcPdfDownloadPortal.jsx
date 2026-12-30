import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconDocument, IconClock, IconCar, IconWallet, IconChart, IconCheck, IconShield, IconMapPin } from '../components/Icons'
import { rcPdfPortalFaqs } from '../data/rcPdfPortal'
import { LOOKUP_PRICE } from '../data/vehicleInfo'
import { APP_URL } from '../data/freeDownload'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

export default function RcPdfDownloadPortal() {
  return (
    <ProductLanding
      hero={{
        title: `RC PDF Download Portal — Search Vehicles & Download RC PDFs Online at ${LOOKUP_PRICE}`,
        intro: `RTO Sarthi is a private RC PDF download portal for people who work with many vehicles. Log in from any browser, search a vehicle number and download its RC PDF at ${LOOKUP_PRICE} per vehicle, with bulk search and saved history.`,
      }}
      buttons={[
        { label: 'Get Portal Access', href: '/contact' },
        { label: 'Portal Login', href: APP_URL, target: '_blank', rel: 'noopener noreferrer' },
      ]}
      overview={{
        label: 'RC PDF portal',
        title: 'What is an RC PDF download portal?',
        description: 'One login for all your RC work.',
        paragraphs: [
          <>
            Official apps are made for a vehicle owner who needs their own RC. An RTO office, insurance agency or
            dealer has a different problem: many vehicles every day, and files that must be found again later.
          </>,
          <>
            The RTO Sarthi {s('RC PDF download portal')} is made for that work. Search one vehicle or a{' '}
            {s('full Excel list')}, download the {s('RC PDF')}, and find every past vehicle in your{' '}
            {s('search history')}. It opens in the browser, so there is nothing to install.
          </>,
          <>
            Want to see what the PDF contains? Read about{' '}
            <Link to="/rc-download-pdf" className={linkClass}>RC download PDF</Link>. Building your own portal? Add RC
            PDFs to it with the <Link to="/rc-pdf-download-api" className={linkClass}>RC PDF download API</Link>.
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. This is not a government portal and is not
            affiliated with Vahan, Parivahan, mParivahan, DigiLocker or the Ministry of Road Transport and Highways.
            For the official digital RC of your own vehicle, use DigiLocker or mParivahan.
          </span>,
        ],
      }}
      steps={{
        title: 'How to use the RC PDF download portal',
        description: 'From login to PDF in three steps.',
        items: [
          { title: 'Log in to the portal', description: 'Get your account from RTO Sarthi and log in from a computer or phone.' },
          { title: 'Search the vehicle', description: 'Enter one vehicle number, or upload a list for bulk search.' },
          { title: 'Download the RC PDF', description: 'Check the details and download the PDF to print, save or share.' },
        ],
      }}
      features={{
        title: 'RC PDF download portal features',
        description: 'Made for daily office work, not a one-time search.',
        items: [
          { icon: <IconDocument />, variant: 'brand', title: 'RC PDF and Particulars PDF', description: 'A smart card style RC PDF and a full-page Vehicle Particulars PDF from the same search.' },
          { icon: <IconChart />, variant: 'accent', title: 'Bulk vehicle search', description: 'Paste numbers or upload an Excel, CSV or text file, then export the results to Excel.' },
          { icon: <IconClock />, variant: 'success', title: 'Search history', description: 'Every vehicle found is saved. Search your history and download its PDF again at no extra cost.' },
          { icon: <IconCheck />, variant: 'brand', title: 'Auto retry', description: 'If the RTO server is down, the portal keeps trying for you. Failed tries are free.' },
          { icon: <IconShield />, variant: 'accent', title: 'Expiry dates on screen', description: 'See insurance, fitness, road tax and PUC validity with the RC, where available.' },
          { icon: <IconMapPin />, variant: 'success', title: 'All states, one portal', description: 'Search vehicles registered in any state or union territory of India.' },
          { icon: <IconCar />, variant: 'brand', title: 'All vehicle types', description: 'Cars, bikes, autos, trucks, buses and tractors.' },
          { icon: <IconWallet />, variant: 'accent', title: `${LOOKUP_PRICE} per vehicle`, description: 'Pay for vehicles that are found. A vehicle not found does not use a search.' },
        ],
      }}
      tables={[
        {
          id: 'portal-comparison',
          label: 'Compare',
          title: 'Which RC download portal should you use?',
          description: 'It depends on whose RC you need, and how many.',
          columns: ['Point', 'DigiLocker / mParivahan', 'RTO Sarthi portal'],
          rows: [
            ['Run by', 'Government of India', 'Private software company'],
            ['Best for', 'Vehicle owners who need their own RC', 'Agents, dealers and fleets with many vehicles'],
            ['Type of RC', 'Official digital RC', 'Computer-generated copy for reference and records'],
            ['Show to traffic police', 'Yes', 'No, use the original or official digital RC'],
            ['Search a list from Excel', 'Not made for this', 'Yes'],
            ['Cost', 'Free for owners', `${LOOKUP_PRICE} per vehicle`],
          ],
        },
      ]}
      checklist={{
        id: 'pricing',
        label: 'Pricing',
        title: `RC PDF portal price: ${LOOKUP_PRICE} per vehicle`,
        description: 'The PDFs and vehicle details come in one search.',
        price: {
          caption: 'Per vehicle search',
          amount: LOOKUP_PRICE,
          text: 'RC PDF + Particulars PDF + details on screen',
        },
        listTitle: 'Included in the portal',
        items: [
          'RC PDF download', 'Vehicle Particulars PDF', 'Bulk search by Excel or CSV', 'Excel export of results',
          'Saved search history', 'Free re-download', 'Auto retry when the server is down', 'Use on computer and phone',
        ],
        note: 'Details are shown wherever they are available on the vehicle record.',
      }}
      audiences={{
        title: 'Who is the RC PDF download portal for?',
        description: 'Offices that need RC copies every day.',
        items: [
          'RTO agents & consultants', 'Insurance agents & POSPs', 'Used car & bike dealers',
          'Vehicle loan agents & financers', 'Transporters & fleet owners', 'PUC centres',
        ],
      }}
      related={[
        { to: '/rc-download-pdf', label: 'RC download PDF' },
        { to: '/rc-download-software', label: 'RC download software' },
        { to: '/rc-pdf-download-api', label: 'RC PDF download API' },
        { to: '/rc-verification-software', label: 'RC verification software' },
        { to: '/vehicle-details-software', label: 'Vehicle details software' },
      ]}
      faq={{
        title: 'RC PDF download portal — FAQ',
        description: 'Login, price, bulk search and validity.',
        items: rcPdfPortalFaqs,
      }}
      cta={{
        title: 'Get your RC PDF download portal login',
        text: `Contact RTO Sarthi on call or WhatsApp to open your account and download RC PDFs at ${LOOKUP_PRICE} per vehicle.`,
      }}
    />
  )
}
