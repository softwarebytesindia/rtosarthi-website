export const NATIONAL_PERMIT_API_PATH = '/national-permit-verification-api'

/** Starting price per permit check; keep in step with seo.js and the offer in pageHead.js */
export const NATIONAL_PERMIT_API_PRICE = '₹1'

export const nationalPermitApiFaqs = [
  {
    q: 'What is a national permit verification API?',
    a: 'A national permit verification API lets your software check the permit of a goods vehicle from its vehicle number. The RTO Sarthi national permit verification API returns the permit number, permit type, issuing RTO and state, Part A permit validity, Part B national authorisation validity and permit status as JSON, so you can confirm a truck may run across India before you load or hire it.',
  },
  {
    q: 'How do I check national permit details by vehicle number?',
    a: 'Send the vehicle number to the RTO Sarthi national permit API. The response shows whether a permit was found, the permit number and type, and the valid from and valid upto dates of Part A and Part B. Your app then shows the permit as valid, expiring soon or expired.',
  },
  {
    q: 'What is Part A and Part B of a national permit?',
    a: 'Part A is the permit issued by the home state RTO and is generally valid for five years. Part B is the national authorisation that lets the goods vehicle run in every state; its fee is paid every year, so Part B has its own validity. A truck needs both to be valid to run on national permit.',
  },
  {
    q: 'Does the API return Part A and Part B validity separately?',
    a: 'Yes. The response has separate valid from and valid upto dates for Part A (the permit) and Part B (the national authorisation), wherever they are available on the permit record. Check both: a truck with a valid Part A but an expired Part B cannot run outside its home state on national permit.',
  },
  {
    q: 'Who uses a national permit check API?',
    a: 'Transport and logistics companies, freight marketplaces and load boards that onboard trucks, fleet owners tracking renewals, vehicle finance and insurance companies, RTO agents doing permit work, and fleet management and telematics apps.',
  },
  {
    q: 'Can I get alerts before a national permit expires?',
    a: 'Yes. Store the Part A and Part B valid upto dates returned by the API and alert the owner or fleet manager a set number of days before each one. To send WhatsApp reminders without writing code, use RTO Sarthi’s national permit renewal reminder software.',
  },
  {
    q: 'Does the API cover state permits and other permit types?',
    a: 'The API returns the permit recorded against the vehicle number with its permit type, so you can see whether it is a national permit, a goods carriage state permit or another permit type, wherever these details are available on the permit record.',
  },
  {
    q: 'How do I integrate the national permit API?',
    a: 'Contact RTO Sarthi for a quote and a private API key. You get an integration guide with the API address, authentication and exact fields. Your server sends the vehicle number, reads the JSON response and saves the permit validity dates. Keep the API key on your server, never in a mobile app or web page.',
  },
  {
    q: 'Which programming languages work with the national permit API?',
    a: 'Any language that can send a web request and read JSON, such as JavaScript (Node.js), PHP, Python, Java, C# or Go. The same API works for websites, Android and iOS app backends, transport ERP and fleet software.',
  },
  {
    q: 'What should my app show when no permit is found?',
    a: 'Show “no permit found for this vehicle number” with the date and time of the check, and ask the user to confirm the number. Private vehicles do not need a permit, and a permit issued very recently can take time to appear on the record.',
  },
  {
    q: 'Can I renew a national permit or pay the Part B fee through the API?',
    a: 'No. The RTO Sarthi national permit API is for checking permit details only. Permits are renewed and the national authorisation fee is paid through the official transport department channels, or through an RTO agent.',
  },
  {
    q: 'What does the national permit verification API cost?',
    a: `The RTO Sarthi national permit verification API starts at ${NATIONAL_PERMIT_API_PRICE} per vehicle check. Your exact price depends on how many vehicles you check and how often. Contact us on call or WhatsApp with these numbers for a quote.`,
  },
  {
    q: 'Is RTO Sarthi the government national permit portal?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the Vahan, Parivahan or national permit portal and is not part of the Ministry of Road Transport and Highways, NIC or any state transport department.',
  },
]
