import { LOOKUP_PRICE } from './vehicleInfo'

export const CAR_MAKE_MODEL_API_PATH = '/car-make-model-api'

export const carMakeModelApiFaqs = [
  {
    q: 'What is a car make and model API?',
    a: `A car make and model API tells your software which car a registration number belongs to. Send any Indian car number to the RTO Sarthi API and get the maker (for example Maruti Suzuki or Tata), the model and variant as registered (for example BALENO ZETA or NEXON XZ PLUS), fuel, body type, engine CC, seating, colour and manufacturing year as JSON, from ${LOOKUP_PRICE} per successful search.`,
  },
  {
    q: 'How do I find a car’s make and model from its number plate?',
    a: 'Send the car number to the RTO Sarthi API. MAKER_DESC in the response is the make (manufacturer) and MAKER_MODEL is the model, usually with the variant. Without writing code, enter the number in the vehicle search of the RTO Sarthi app.',
  },
  {
    q: 'What is the difference between make, model and variant?',
    a: 'The make is the company that built the car, such as Hyundai. The model is the car’s name, such as Creta. The variant is the trim or version of that model, such as SX 1.5 Diesel. The API returns the model exactly as it was registered, which for most cars includes the variant.',
  },
  {
    q: 'Does the API tell me if the car is petrol, diesel, CNG or electric?',
    a: 'Yes. The fuel type is returned with the make and model, for example PETROL, DIESEL, CNG, PETROL/CNG, PETROL/HYBRID or ELECTRIC(BOV), along with the emission norms such as BS IV or BS VI, wherever it is available on the vehicle record.',
  },
  {
    q: 'Can I get a list of all car makes and models in India?',
    a: 'No. This API looks up one registered car by its number and returns that car’s make and model. It is not a catalogue of every make, model and variant on sale, and it does not return ex-showroom prices.',
  },
  {
    q: 'Which car makers are covered?',
    a: 'Every car registered with an RTO in India, whatever the maker: Maruti Suzuki, Hyundai, Tata, Mahindra, Kia, Toyota, Honda, MG, Skoda, Volkswagen, Renault, Nissan, BYD, Mercedes-Benz, BMW, Audi and others, from all states and union territories including BH series.',
  },
  {
    q: 'What does the car make and model API cost?',
    a: `Pricing starts at ${LOOKUP_PRICE} per search. You buy a prepaid search limit with no monthly or setup fee, and searches where the car is not found are not counted.`,
  },
  {
    q: 'Can I use the same API for bikes and commercial vehicles?',
    a: 'Yes. The same API key works for two-wheelers, autos, trucks, buses and tractors too. See the vehicle make and model API page for all vehicle types.',
  },
  {
    q: 'Is RTO Sarthi a government API?',
    a: 'No. RTO Sarthi is an independent private software company from Raipur. It is not the Vahan or Parivahan portal and is not part of the Ministry of Road Transport and Highways or NIC.',
  },
  {
    q: 'How do I get an API key?',
    a: 'Contact RTO Sarthi on call or WhatsApp. We create your private API key with the search limit you need and help your developer test it with real car numbers, usually the same day.',
  },
]
