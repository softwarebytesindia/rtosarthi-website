export const RC_PDF_DOWNLOAD_API_PATH = '/rc-pdf-download-api'

export const rcPdfDownloadApiFaqs = [
  {
    q: 'What is an RC PDF download API?',
    a: 'An RC PDF download API lets your software get the RC of a vehicle as a PDF file from its vehicle number. You send the number to the RTO Sarthi API and it replies with a download link. The link opens a smart card style RC PDF, front and back, ready to save, print or share.',
  },
  {
    q: 'How do I download an RC PDF by API?',
    a: 'Send a POST request with the vehicle number and your API key. Read download_url from the JSON reply and fetch it with a normal GET request. The reply also has a file name, so you can save the PDF as it is.',
  },
  {
    q: 'Does the API return the PDF file or a link?',
    a: 'It returns a link. The JSON reply stays small and fast, and your software can download the PDF at once or give the link to the person who needs it. Opening the link does not need the API key.',
  },
  {
    q: 'How long does the RC PDF link work?',
    a: 'For 24 hours, as many times as you like, with no extra charge. Save the PDF on your side if you need it for longer. After 24 hours, a new link is a new API call.',
  },
  {
    q: 'What details are in the RC PDF?',
    a: 'Registration number, date and validity, owner name and address, chassis and engine number, maker, model, fuel, colour, body type, seating capacity, unladen weight, cubic capacity, financier and registration authority, wherever they are available on the vehicle record.',
  },
  {
    q: 'What does the RC PDF download API cost?',
    a: 'It is prepaid: each RC PDF takes your per-PDF rate from your balance, and the rate depends on your volume. Contact RTO Sarthi for your rate. Wrong vehicle numbers and service errors are free. A vehicle that is not found is charged at most once in 48 hours.',
  },
  {
    q: 'Can I get the RC details as JSON too?',
    a: 'Yes, with our vehicle RC verification API, which returns the owner, chassis, engine, insurance and other details as JSON fields. The RC PDF download API is for when you need the document itself.',
  },
  {
    q: 'Can I download RC PDFs in bulk?',
    a: 'Yes. Your software can send vehicle numbers one after another and save each PDF, for example for a fleet or a set of loan files. Each vehicle is one API call.',
  },
  {
    q: 'Is the RC PDF an official RC?',
    a: 'No. It is a computer-generated copy of the registration details, for reference and business records. For a legally accepted digital RC, the vehicle owner should use DigiLocker or mParivahan, or carry the original RC.',
  },
  {
    q: 'Can I download an RC PDF without writing code?',
    a: 'Yes. RTO agents, dealers and insurance agents can search a vehicle number in the RTO Sarthi app and click Download RC PDF. No API is needed for that.',
  },
  {
    q: 'Is RTO Sarthi a government API?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not Vahan, Parivahan, mParivahan or DigiLocker and is not part of the Ministry of Road Transport and Highways or NIC.',
  },
]
