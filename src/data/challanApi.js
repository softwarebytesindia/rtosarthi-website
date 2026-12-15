export const CHALLAN_API_PATH = '/challan-api-india'

/** Starting price per check, used by both challan API pages; keep in step with seo.js and the offers in pageHead.js */
export const CHALLAN_API_PRICE = '₹1'

export const challanApiFaqs = [
  {
    q: 'What is a challan API?',
    a: 'A challan API lets your software check the traffic challans recorded against a vehicle. Send an Indian vehicle number to the RTO Sarthi challan API and get whether challans are pending, how many, and for each challan its number, date, fine amount, offence, place, issuing authority and payment status as JSON.',
  },
  {
    q: 'How do I check pending challans of a vehicle by number?',
    a: 'Send the vehicle number to the RTO Sarthi challan API. The response shows the count and total amount of pending challans, followed by a list of each challan. Without writing code, RTO Sarthi’s vehicle information software also shows e-challan status for any vehicle number.',
  },
  {
    q: 'Which challan details does the API return?',
    a: 'For each challan: challan number, challan date, fine amount, offence or violation, place and state, issuing authority, and status (pending, paid or disposed). The response also gives the total number and amount of pending challans, wherever these details are available on the challan record.',
  },
  {
    q: 'Does the API show paid challans as well as pending ones?',
    a: 'Yes. Paid and disposed challans are returned along with pending ones, so you can see the vehicle’s challan history and not only what is due today.',
  },
  {
    q: 'Can I pay a challan through the API?',
    a: 'No. The RTO Sarthi challan API is for checking challans only. Challans must be paid through the official e-challan payment channels or settled as directed by the court or traffic authority.',
  },
  {
    q: 'Does it cover challans from every state?',
    a: 'It covers e-challans recorded against the vehicle number from states and cities across India. A few city traffic police departments keep some challans on their own systems, and challans that exist only there may not appear in the response.',
  },
  {
    q: 'How do I integrate the challan API in my software?',
    a: 'Contact RTO Sarthi for a quote and a private API key. Your server sends the vehicle number to the API and reads the JSON response: pendingCount and pendingAmount for the summary, and the challans list for details. Keep the API key on your server, never in a mobile app or web page.',
  },
  {
    q: 'What is the difference between the challan API and the e-challan API?',
    a: 'Both return the same challan details by vehicle number. The challan API page explains checking dues before buying, financing or transferring a vehicle, and the e-challan API page explains alerts for newly issued e-challans. One enquiry covers both uses.',
  },
  {
    q: 'If no pending challan is returned, is the vehicle clear?',
    a: 'It means no pending challan was found on the available record at that time. A recent challan may not be recorded yet, and some city systems are separate. Before a high-value purchase or transfer, also confirm on the official e-challan portal.',
  },
  {
    q: 'What does the challan API cost?',
    a: `The RTO Sarthi challan API starts at ${CHALLAN_API_PRICE} per vehicle check. Your exact price depends on your monthly volume. Contact us on call or WhatsApp with your expected volume and use case for a quote.`,
  },
  {
    q: 'Who uses a challan API?',
    a: 'Used car dealers and marketplaces checking dues before purchase, fleet, cab and logistics operators tracking fines across their vehicles, vehicle loan and insurance companies, RTO agents checking challans before transfer or NOC work, and car service and mobility apps that remind users about pending challans.',
  },
  {
    q: 'Can I check challans for a whole fleet?',
    a: 'Yes. Your software can send each vehicle number in your fleet to the API on a schedule and alert you when a new challan appears, so fines are paid before they reach court.',
  },
  {
    q: 'Is RTO Sarthi a government API?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the e-challan, Vahan or Parivahan portal and is not part of the Ministry of Road Transport and Highways, NIC or any traffic police department.',
  },
]
