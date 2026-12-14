export const DL_VERIFICATION_API_PATH = '/dl-verification-api'

export const dlVerificationApiFaqs = [
  {
    q: 'What is a DL verification API?',
    a: 'A DL verification API lets your software check an Indian driving licence from its DL number and date of birth. The RTO Sarthi DL verification API returns the licence details as JSON: holder name, father’s name, date of birth, licence status, issue date, non-transport and transport validity, vehicle classes (COV), issuing RTO, address and photo.',
  },
  {
    q: 'How do I verify a driving licence in my software?',
    a: 'Get a private API key from RTO Sarthi, connect it to your website, app or CRM with our integration guide, and send the DL number with the holder’s date of birth. The licence details come back in seconds, so your software can match them with what the driver submitted.',
  },
  {
    q: 'Can I check whether a driving licence is valid or expired?',
    a: 'Yes. The response includes the licence status along with non-transport and transport validity dates, so you can see whether the DL is active, expired or due for renewal.',
  },
  {
    q: 'Can I check which vehicles the driver is allowed to drive?',
    a: 'Yes. The vehicle classes on the licence (COV) such as MCWG, LMV, LMV-TR or HGMV are returned with their issue dates, so you can confirm a driver holds the right licence for a bike, car, cab or truck.',
  },
  {
    q: 'Can I match the DL holder with the driver’s KYC?',
    a: 'Yes. The holder name, father’s name, date of birth, address and photo are returned wherever they are available on the licence record, so you can match them with the driver’s Aadhaar or other KYC.',
  },
  {
    q: 'Can I verify driving licences in bulk?',
    a: 'Yes. Your software can send DL numbers one after another, for example to verify all drivers in a fleet or on a delivery platform.',
  },
  {
    q: 'Which driving licences can I verify?',
    a: 'Driving licences issued by RTOs in every state and union territory of India, for both non-transport (private) and transport (commercial) vehicle classes.',
  },
  {
    q: 'What does the DL verification API cost?',
    a: 'Pricing depends on your monthly verification volume. Contact RTO Sarthi on call or WhatsApp and we will share a plan for your business.',
  },
  {
    q: 'Is RTO Sarthi a government API?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the Sarathi or Parivahan portal and is not part of the Ministry of Road Transport and Highways or NIC.',
  },
]
