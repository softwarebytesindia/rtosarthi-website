import { LOOKUP_PRICE } from './vehicleInfo'

export const CAR_OWNER_DETAILS_API_PATH = '/car-owner-details-api'

export const carOwnerDetailsApiFaqs = [
  {
    q: 'What is a car owner details API?',
    a: `A car owner details API lets your software see who a car is registered to. Send an Indian car number to the RTO Sarthi API and get the registered owner’s name, father’s or husband’s name, owner serial number, address and financer, with the car’s make, model, chassis and engine number, as JSON, from ${LOOKUP_PRICE} per successful search.`,
  },
  {
    q: 'How do I find the owner of a car from its number?',
    a: 'Send the car number to the RTO Sarthi API and read OWNER_NAME in the response. OWNER_SERIAL_NO shows whether this is the first, second or a later owner. Without writing code, search the number in the RTO Sarthi app.',
  },
  {
    q: 'Does the API return the car owner’s mobile number?',
    a: 'No. The car owner details API does not include the mobile number. The registered mobile number is available only through the separate RC to mobile number API, which is sold only to GST-registered businesses after KYC.',
  },
  {
    q: 'What does the owner serial number mean?',
    a: 'It is the count of owners on the registration record. 1 means the car is still with its first owner, 2 means it has been transferred once, and so on. Used car buyers, dealers and lenders use it to check the ownership history the seller claims.',
  },
  {
    q: 'Can I check if the person selling a car is its real owner?',
    a: 'Yes. Match the seller’s name and ID with OWNER_NAME, and the chassis and engine number on the car with CHASI_NO and ENG_NO. The response also shows the financer, so you can see whether a loan is still recorded against the car.',
  },
  {
    q: 'What can I use car owner details for?',
    a: 'Lawful verification only: confirming ownership before you buy, insure, finance, rent or service a car, onboarding cars into a fleet, and fraud checks. Stalking, harassment, unsolicited marketing and reselling owner data are not allowed and lead to the API key being closed. See our API terms of use.',
  },
  {
    q: 'Is the owner shown after a car is sold?',
    a: 'The API shows the owner currently on the registration record. If the car has been sold but the ownership transfer is not yet complete at the RTO, the previous owner may still appear.',
  },
  {
    q: 'What does the car owner details API cost?',
    a: `Pricing starts at ${LOOKUP_PRICE} per search. You buy a prepaid search limit with no monthly or setup fee, and searches where the car is not found are not counted.`,
  },
  {
    q: 'Is RTO Sarthi a government API?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the Vahan or Parivahan portal and is not part of the Ministry of Road Transport and Highways or NIC.',
  },
  {
    q: 'How do I get an API key?',
    a: 'Contact RTO Sarthi on call or WhatsApp and tell us how you will use owner details. We create your private API key with the search limit you need and help your developer test it, usually the same day.',
  },
]
