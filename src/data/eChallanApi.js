import { CHALLAN_API_PRICE } from './challanApi'

export const E_CHALLAN_API_PATH = '/e-challan-api'

export const eChallanApiFaqs = [
  {
    q: 'What is an e-challan API?',
    a: 'An e-challan API lets your software check the electronic traffic challans recorded against a vehicle number. The RTO Sarthi e-challan API returns the pending e-challan count and amount and, for each e-challan, its number, date and time, fine, offence, place, issuing authority and status (pending, paid or disposed), as JSON.',
  },
  {
    q: 'What is an e-challan?',
    a: 'An e-challan is a traffic challan issued electronically instead of on paper, either by a traffic officer using a handheld device or automatically from a traffic camera. It is linked to the vehicle number, so the registered owner is responsible for it even if someone else was driving.',
  },
  {
    q: 'How do I check e-challan status by vehicle number?',
    a: 'Send the vehicle number to the RTO Sarthi e-challan API and read the status of each e-challan in the response: pending, paid or disposed. Without writing code, RTO Sarthi’s vehicle information software shows e-challan status for any vehicle number.',
  },
  {
    q: 'Can I get alerts when a new e-challan is issued?',
    a: 'Yes, by checking on a schedule. Your software sends your vehicle numbers to the API, for example once a day, compares the result with the last check and alerts you or the vehicle owner when a new e-challan number appears.',
  },
  {
    q: 'How do I integrate the e-challan API?',
    a: 'Contact RTO Sarthi for a quote and a private API key. You get an integration guide with the API address, authentication and exact fields. Your server sends the vehicle number, reads the JSON response and saves the e-challan numbers. Keep the API key on your server, never in a mobile app or web page.',
  },
  {
    q: 'Which programming languages work with the e-challan API?',
    a: 'Any language that can send a web request and read JSON, such as JavaScript (Node.js), PHP, Python, Java, C# or Go. The same API works for websites, Android and iOS app backends, ERP and fleet software.',
  },
  {
    q: 'What should my app show when no e-challan is found?',
    a: 'Show “no pending e-challan found” with the date and time of the check. A new e-challan can take time to appear on the record, so check again later and do not treat one result as permanent clearance.',
  },
  {
    q: 'Does the API show camera challans?',
    a: 'Yes. E-challans recorded against the vehicle number are returned whether they were issued by a traffic officer or generated from a traffic camera, wherever they are available on the e-challan record.',
  },
  {
    q: 'What does disposed e-challan status mean?',
    a: 'Disposed means the case is closed, for example after a decision by a court or the traffic authority. It is different from pending, where the fine is still due, and paid, where the payment is recorded.',
  },
  {
    q: 'Can I find out which driver got the e-challan?',
    a: 'The API returns the date, time and place of each e-challan, not the driver. Fleet and rental companies match that date and time with their own trip or duty records to find who was driving.',
  },
  {
    q: 'Can I pay an e-challan through the API?',
    a: 'No. The RTO Sarthi e-challan API is for checking e-challans only. E-challans are paid through the official e-challan payment channels or settled as directed by the court or traffic authority.',
  },
  {
    q: 'What does the e-challan API cost?',
    a: `The RTO Sarthi e-challan API starts at ${CHALLAN_API_PRICE} per vehicle check. Your exact price depends on how many vehicles you check and how often. Contact us on call or WhatsApp with these numbers for a quote.`,
  },
  {
    q: 'Does it cover e-challans from every state?',
    a: 'It covers e-challans recorded against the vehicle number from states and cities across India. A few city traffic police departments keep some challans on their own systems, and challans that exist only there may not appear in the response.',
  },
  {
    q: 'Is RTO Sarthi the government e-challan portal?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the e-challan, Vahan or Parivahan portal and is not part of the Ministry of Road Transport and Highways, NIC or any traffic police department.',
  },
]
