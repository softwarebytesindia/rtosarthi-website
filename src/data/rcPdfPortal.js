import { LOOKUP_PRICE } from './vehicleInfo'

export const RC_PDF_PORTAL_PATH = '/rc-pdf-download-portal'

export const rcPdfPortalFaqs = [
  {
    q: 'What is an RC PDF download portal?',
    a: 'An RC PDF download portal is a website where you log in, enter a vehicle number and download the RC as a PDF. The RTO Sarthi portal is made for RTO agents, insurance agents, dealers and fleets who need the RC of many vehicles. It also keeps every vehicle you search and can check a full list at once.',
  },
  {
    q: 'Is this the government RC download portal?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not Vahan, Parivahan, mParivahan or DigiLocker and is not affiliated with any government department. For the official digital RC of your own vehicle, use DigiLocker or mParivahan.',
  },
  {
    q: 'How do I log in to the RC PDF download portal?',
    a: 'Contact RTO Sarthi to get your account. Then open app.rtosarthi.com in any browser and log in with the details we give you. If you already use RTO Sarthi software, the same login works.',
  },
  {
    q: 'How much does the RC PDF download portal cost?',
    a: `RC search is ${LOOKUP_PRICE} per vehicle. The RC PDF and the Vehicle Particulars PDF come from the same search. A vehicle that is not found does not use a search.`,
  },
  {
    q: 'Can I search many vehicles at once?',
    a: 'Yes. Paste the vehicle numbers or upload an Excel, CSV or text file. The portal searches them one after another and you can export the results to Excel. The RC PDF of each vehicle can then be downloaded from your history.',
  },
  {
    q: 'Can I download an old RC PDF again?',
    a: 'Yes. Open the vehicle in your search history and download the PDF again. It does not use another search.',
  },
  {
    q: 'What happens if the RTO server is down?',
    a: 'Switch on auto retry. The portal keeps trying the vehicle for you, even after you close the page, and shows the result when it comes. Failed tries are free. If all tries are used, you can start it again.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. The portal opens in the browser on a computer or phone. If you prefer an app, RTO Sarthi also has an Android app, an iPhone app and Windows software on the same account.',
  },
  {
    q: 'Can I use the downloaded RC PDF as an original RC?',
    a: 'No. It is a computer-generated copy for reference and client records. It does not replace the original RC or the digital RC in DigiLocker or mParivahan.',
  },
  {
    q: 'Can I add RC PDF download to my own portal or website?',
    a: 'Yes, with the RC PDF download API. Your software sends the vehicle number and gets a link to the RC PDF.',
  },
]
