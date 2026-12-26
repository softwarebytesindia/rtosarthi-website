import { LOOKUP_PRICE } from './vehicleInfo'

export const RC_VERIFICATION_API_PATH = '/vehicle-rc-verification-api'

export const rcVerificationApiFaqs = [
  {
    q: 'What is an RC verification API?',
    a: `An RC verification API lets your software check a vehicle's registration certificate (RC) from its vehicle number. The RTO Sarthi RC verification API returns the RC details as JSON: registration status, owner name, maker and model, chassis and engine number, registration date and validity, financer, insurance, PUC, fitness, blacklist and NOC, from ${LOOKUP_PRICE} per successful verification.`,
  },
  {
    q: 'How do I integrate the RC verification API?',
    a: 'Get a private API key from RTO Sarthi, connect it to your website, app or CRM with our integration guide, and send the vehicle number. The RC details come back in seconds, so your software can compare them with what the customer submitted.',
  },
  {
    q: 'Can I check that the RC matches the chassis and engine number?',
    a: 'Yes. The response includes the chassis and engine number on the registration record. Compare them with the customer’s RC copy or the vehicle itself and flag any mismatch.',
  },
  {
    q: 'Can I verify the owner name on an RC?',
    a: 'Yes. The owner name and owner serial number are returned wherever they are available on the vehicle record, so you can match the RC owner with the customer’s KYC.',
  },
  {
    q: 'Does the API show if a vehicle is blacklisted, financed or has an NOC?',
    a: 'Yes. Registration status, financer (hypothecation), blacklist status and NOC details are returned wherever they are available on the vehicle record.',
  },
  {
    q: 'Can the API detect a fake RC?',
    a: 'It helps you find one. The API returns the details on the registration record, and your software compares them with the RC copy. A different owner, chassis or engine number is a reason to check further. It can also be a typing mistake or an old RC copy, so review it before you reject the customer.',
  },
  {
    q: 'What do I need to send to the RC verification API?',
    a: 'Only the vehicle number, such as MH12QW4521. You do not need to upload the RC copy. Your software compares the details returned by the API with the RC your customer gave you.',
  },
  {
    q: 'Which programming languages work with the RC verification API?',
    a: 'Any language that can send a web request and read JSON, such as JavaScript (Node.js), PHP, Python, Java, C# or Go. Call the API from your server and never put the API key in a mobile app or web page.',
  },
  {
    q: 'Can I verify RCs in bulk?',
    a: 'Yes. Your software can send vehicle numbers one after another, for example to verify a fleet or a loan portfolio. Every response shows your remaining verifications.',
  },
  {
    q: 'Which vehicles can I verify?',
    a: 'Two-wheelers, cars, autos, buses, trucks, tractors and other registered vehicles from every state and union territory of India, including BH series.',
  },
  {
    q: 'What does the RC verification API cost?',
    a: `Pricing starts at ${LOOKUP_PRICE} per verification. You buy a prepaid limit, there is no monthly fee, and verifications where the vehicle is not found are not counted.`,
  },
  {
    q: 'Can I verify an RC without writing code?',
    a: `Yes. RTO agents and dealers can use the RC verification software in the RTO Sarthi app to see the same details and download the RC PDF, at ${LOOKUP_PRICE} per search.`,
  },
  {
    q: 'Is RTO Sarthi a government API?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the Vahan or Parivahan portal and is not part of the Ministry of Road Transport and Highways or NIC.',
  },
]
