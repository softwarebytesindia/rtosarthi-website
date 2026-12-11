import { LOOKUP_PRICE } from './vehicleInfo'

export const VEHICLE_NUMBER_TO_MOBILE_PATH = '/vehicle-number-to-mobile-number-software'

export const vehicleNumberToMobileFaqs = [
  {
    q: 'What is vehicle number to owner mobile number software?',
    a: 'It is software where you type a vehicle number and get the owner’s mobile number to call or WhatsApp them. In RTO Sarthi, every vehicle you save is linked to your client’s name and mobile number, so searching the vehicle number opens the client, their mobile number and the full vehicle history in seconds.',
  },
  {
    q: 'Can I get the mobile number of any vehicle owner in India?',
    a: 'No. The mobile number on the official registration record is personal data. It is not public, and RTO Sarthi does not sell or show the mobile numbers of strangers’ vehicles. RTO Sarthi links vehicle numbers to the mobile numbers of your own clients, which you or your staff save once.',
  },
  {
    q: 'How does the mobile number get linked to the vehicle number?',
    a: `Save the client’s mobile number once when you add the vehicle, import it from your existing Excel register, or search the vehicle number (from ${LOOKUP_PRICE}) to fill the owner, model and expiry dates automatically and add the mobile number yourself. After that, the vehicle number always opens the right client.`,
  },
  {
    q: 'Can I search by mobile number or owner name as well?',
    a: 'Yes. Search by vehicle number, owner name or mobile number. One client can have many vehicles, so searching their mobile number shows every vehicle they own with you.',
  },
  {
    q: 'Can I call or WhatsApp the owner directly from the software?',
    a: 'Yes. Once the client is open you can call them or message them on WhatsApp. RTO Sarthi can also send automatic WhatsApp reminders to that mobile number before tax, fitness, permit, PUC or insurance expires.',
  },
  {
    q: 'I already have thousands of vehicles and mobile numbers in Excel. Do I type them again?',
    a: 'No. Import your existing Excel register into RTO Sarthi. Every vehicle number is linked to its owner name and mobile number, and expiry reminders start from the dates in your sheet.',
  },
  {
    q: 'Is my client data safe?',
    a: 'Your client records are stored online with automatic backup and are visible only to your account and the staff you give access to. RTO Sarthi does not share your clients’ mobile numbers with other users.',
  },
  {
    q: 'Who uses this software?',
    a: 'RTO agents, insurance agents and POSPs, PUC centres, vehicle dealers, financers and fleet operators: anyone who needs to reach the owner of a vehicle they handle, quickly and from one place.',
  },
  {
    q: 'Is RTO Sarthi a government website?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the Vahan or Parivahan portal and is not part of the Ministry of Road Transport and Highways or NIC.',
  },
]
