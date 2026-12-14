import { LOOKUP_PRICE } from './vehicleInfo'

export const RC_FINANCER_API_PATH = '/vehicle-rc-with-financer-details-api'

export const rcFinancerApiFaqs = [
  {
    q: 'What is a vehicle RC with financer details API?',
    a: `It is an API that returns a vehicle’s registration certificate (RC) details together with the financer, the bank or NBFC whose loan (hypothecation) is recorded against the vehicle. Send an Indian vehicle number to the RTO Sarthi API and get the owner, model, chassis and engine number, registration and validity dates and FINANCER_DETAILS as JSON, from ${LOOKUP_PRICE} per successful search.`,
  },
  {
    q: 'What is hypothecation on an RC?',
    a: 'When a vehicle is bought on a loan, the lender’s name is recorded on the RC as the financer. This is called hypothecation. While it is recorded, the vehicle is security for the loan, and selling or transferring it needs the lender’s NOC and the hypothecation to be removed at the RTO.',
  },
  {
    q: 'How do I check if a vehicle has a loan on it?',
    a: 'Send the vehicle number to the API and read FINANCER_DETAILS. If it shows a bank or NBFC name, a hypothecation is recorded against the vehicle. If it shows NA or is empty, no financer is recorded on the RC.',
  },
  {
    q: 'Does the API show the loan amount or EMIs due?',
    a: 'No. The API shows which financer is recorded on the RC, not the loan amount, outstanding balance or EMI status. Only the lender can confirm whether the loan is closed, so ask for the lender’s NOC or loan closure letter before buying or refinancing.',
  },
  {
    q: 'The loan is closed but the financer still shows. Why?',
    a: 'Closing a loan does not remove the hypothecation automatically. The owner must submit the lender’s NOC and Form 35 to the RTO to have it removed. Until that is done, the financer stays on the RC and in the API response.',
  },
  {
    q: 'Which other RC details come with the financer?',
    a: 'Registration status, registering RTO, owner name and owner count, maker and model, vehicle class, fuel, chassis and engine number, registration date and validity, insurance, PUC, fitness and tax validity, and blacklist and NOC status, wherever available on the vehicle record.',
  },
  {
    q: 'Who uses an RC financer details API?',
    a: 'Banks and NBFCs checking for an existing loan before lending against a vehicle or refinancing it, used car and bike dealers before buying, recovery and repossession teams confirming the financer, insurers and KYC platforms, and RTO agents before transfer work.',
  },
  {
    q: 'What does the API cost?',
    a: `Pricing starts at ${LOOKUP_PRICE} per search. You buy a prepaid search limit with no monthly or setup fee, and searches where the vehicle is not found are not counted.`,
  },
  {
    q: 'Does it work for all vehicle types and states?',
    a: 'Yes. Cars, two-wheelers, autos, trucks, buses and tractors registered in any state or union territory of India, including BH series.',
  },
  {
    q: 'Is RTO Sarthi a government API?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the Vahan or Parivahan portal and is not part of the Ministry of Road Transport and Highways or NIC.',
  },
]
