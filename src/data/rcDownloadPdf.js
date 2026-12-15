import { LOOKUP_PRICE } from './vehicleInfo'

export const RC_DOWNLOAD_PDF_PATH = '/rc-download-pdf'

export const rcDownloadPdfFaqs = [
  {
    q: 'How can I download an RC PDF by vehicle number?',
    a: 'Log in to RTO Sarthi, open Vehicle Details (RC Lookup), enter the vehicle number, for example MH12AB1234, and click Download RC PDF. Message us on WhatsApp to get an account.',
  },
  {
    q: 'What does one RC PDF download cost?',
    a: `${LOOKUP_PRICE} per vehicle search. The RC PDF, Vehicle Particulars PDF and vehicle details on screen all come from the same search.`,
  },
  {
    q: 'What is the difference between the RC PDF and the Vehicle Particulars PDF?',
    a: 'The RC PDF looks like the front and back of the RC smart card and is easy to share or print. The Vehicle Particulars PDF is a full-page sheet in the Vahan particulars layout, useful for office files and checking details.',
  },
  {
    q: 'Is this RC PDF valid during a traffic police check?',
    a: 'Do not rely on it for that. It is a computer-generated copy for reference and records. For a legally accepted digital RC, the vehicle owner should use DigiLocker or mParivahan, or carry the original RC.',
  },
  {
    q: 'Can I download the RC of my own vehicle for free?',
    a: 'Yes. A vehicle owner can get their digital RC from the government’s DigiLocker or mParivahan app. RTO Sarthi is meant for RTO agents, dealers, insurance agents and fleets who need RC PDFs of many vehicles for their work.',
  },
  {
    q: 'Can I print the RC PDF?',
    a: 'Yes. It is a normal PDF file, so you can print it from any computer or phone, save it in the client’s folder or send it on WhatsApp or email.',
  },
  {
    q: 'I deleted the PDF. Do I have to pay again?',
    a: 'No. Open the vehicle from your search history and download the PDF again without using another lookup.',
  },
  {
    q: 'Does it work for vehicles of every state?',
    a: 'You can search vehicles registered in any Indian state or union territory. Details are shown as available on the vehicle’s registration record.',
  },
  {
    q: 'Is RTO Sarthi a government website?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not Vahan, Parivahan, mParivahan or DigiLocker and is not affiliated with any government department.',
  },
]
