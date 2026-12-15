export const DL_VERIFICATION_API_PATH = '/driving-license-verification-api-india'

/** Starting price per verification; keep in step with the titles in seo.js and the offer in pageHead.js */
export const DL_API_PRICE = '₹1'

export const dlVerificationApiFaqs = [
  {
    q: 'What is a driving license verification API?',
    a: 'A driving license verification API lets your software check a driving licence automatically. Send the DL number and date of birth to the RTO Sarthi API and it returns the licence details as JSON: holder name, father’s name, licence status, issue date, non-transport and transport validity, vehicle classes (COV), issuing RTO, address and photo.',
  },
  {
    q: 'Is a driving licence verification API the same as a DL verification API?',
    a: 'Yes. Driving license verification API, driving licence verification API, drivers license verification API and DL verification API are different names for the same service. “Driving licence” is the usual Indian spelling and DL is the short form.',
  },
  {
    q: 'What details do I need to verify a driving licence?',
    a: 'Two things: the driving licence number and the holder’s date of birth. You do not need to upload a photo or scan of the licence for the API check.',
  },
  {
    q: 'How do I add driving license verification to my software?',
    a: 'Get a private API key from RTO Sarthi and connect it to your website, app, HR system or CRM with our integration guide. Your server sends the DL number and date of birth, and reads the JSON response. Keep the API key on your server, never inside a mobile app or web page.',
  },
  {
    q: 'Can I check whether a driving licence is valid or expired?',
    a: 'Yes. The response includes the licence status along with separate non-transport and transport validity dates, so you can see whether the licence is active, expired or due for renewal.',
  },
  {
    q: 'Can I check which vehicles the driver is allowed to drive?',
    a: 'Yes. The vehicle classes on the licence (COV) such as MCWG, LMV, LMV-TR or HGMV are returned with their issue dates, so you can compare them with the bike, car, cab or truck the driver will use.',
  },
  {
    q: 'Can the API detect a fake driving licence?',
    a: 'It helps you catch one. If the number has no record, or the name, photo, validity or vehicle classes do not match the copy you were given, the licence needs a manual review. A mismatch can also be a typing mistake or an old record, so check with the driver before rejecting them.',
  },
  {
    q: 'Can I match the licence holder with the driver’s KYC?',
    a: 'Yes. The holder name, father’s name, date of birth, address and photo are returned wherever they are available on the licence record, so you can match them with the driver’s other KYC documents.',
  },
  {
    q: 'Can I verify driving licences in bulk?',
    a: 'Yes. Your software can send DL numbers one after another, for example to verify all drivers in a fleet or on a delivery platform, and check them again before their validity ends.',
  },
  {
    q: 'Which driving licences can I verify?',
    a: 'Driving licences issued by RTOs in every state and union territory of India, for both non-transport (private) and transport (commercial) vehicle classes, wherever the licence record is available online. The API does not verify licences issued by other countries.',
  },
  {
    q: 'Do I need the driver’s consent?',
    a: 'Take it. A driving licence contains personal data, so tell the driver why you are checking it, get their consent, and store only what you need. You are responsible for following the data protection rules that apply to your business.',
  },
  {
    q: 'What is the price of the driving license verification API in India?',
    a: `The RTO Sarthi driving license verification API starts at ${DL_API_PRICE} per verification. Your exact price depends on your monthly volume. Share your expected number of verifications on call or WhatsApp and we will send a quote.`,
  },
  {
    q: 'Can I verify a driving licence without an API?',
    a: 'Yes. If you do not have a developer, use RTO Sarthi driving licence verification software: enter the DL number and date of birth and see the same details on screen.',
  },
  {
    q: 'Is RTO Sarthi a government API?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the Sarathi or Parivahan portal and is not part of the Ministry of Road Transport and Highways or NIC.',
  },
]
