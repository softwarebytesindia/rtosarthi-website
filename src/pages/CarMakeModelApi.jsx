import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconShield, IconCar, IconWallet, IconSearch, IconCode, IconMapPin, IconCheck, IconTarget } from '../components/Icons'
import { carMakeModelApiFaqs } from '../data/carMakeModelApi'
import { LOOKUP_PRICE } from '../data/vehicleInfo'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

const responseExample = `{
  "success": true,
  "message": "Vehicle details fetched successfully",
  "vehicleNumber": "MH12QW4521",
  "data": {
    "REGN_NO": "MH12QW4521",
    "MAKER_DESC": "MARUTI SUZUKI INDIA LTD",
    "MAKER_MODEL": "BALENO ZETA 1.2 AGS",
    "VEHICLE_CLASS": "MOTOR CAR (LMV)",
    "BODY_TYPE": "HATCHBACK",
    "FUEL_DESC": "PETROL",
    "NORMS_DESC": "BHARAT STAGE VI",
    "CUBIC_CAP": "1197",
    "SEAT_CAP": "5",
    "COLOR": "NEXA BLUE",
    "MANU_MONTH_YR": "02/2023",
    "REGN_DT": "21-Mar-2023"
  },
  "usage": { "limit": 3000, "used": 412, "remaining": 2588 }
}`

export default function CarMakeModelApi() {
  return (
    <ProductLanding
      hero={{
        title: `Car Make and Model API — Find Any Car’s Make, Model & Variant from Its Number at ${LOOKUP_PRICE}`,
        intro: `The RTO Sarthi car make and model API turns an Indian car number into the maker, model and variant, fuel, body type, engine CC, seating, colour and manufacturing year as JSON in seconds, from ${LOOKUP_PRICE} per successful search.`,
      }}
      buttons={[
        { label: 'Get API Key', href: '/contact' },
        { label: 'Talk to Us', href: '/contact' },
      ]}
      overview={{
        label: 'Car make & model lookup',
        title: 'Replace the make–model–variant dropdown with one car number',
        description: 'The customer types their number. Your software knows the car.',
        paragraphs: [
          <>
            India has hundreds of car models and thousands of variants. A customer asked to choose{' '}
            {s('make, then model, then variant, then fuel')} often gives up halfway or picks the wrong one: a Nexon
            XZ instead of XZ Plus, petrol instead of CNG. The wrong variant means a wrong insurance premium, a seat
            cover that doesn’t fit or a used car price that is off.
          </>,
          <>
            The {s('RTO Sarthi car make and model API')} takes the car’s registration number and returns the maker
            and model exactly as registered, usually with the variant, plus {s('fuel, body type, engine CC, emission norms, seating, colour and manufacturing month and year')}. It covers cars of every maker from{' '}
            {s('all states of India')}, including BH series, from {s(`${LOOKUP_PRICE} per successful search`)}.
          </>,
          <>
            Need owner count, insurance and PUC too? See the{' '}
            <Link to="/car-details-api" className={linkClass}>car details API</Link>. For bikes, trucks and every
            other vehicle type, see the{' '}
            <Link to="/vehicle-make-and-model-api" className={linkClass}>vehicle make and model API</Link>. Not a
            developer? Look up any car in{' '}
            <Link to="/vehicle-information-software" className={linkClass}>vehicle information software</Link>.
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the Vahan or Parivahan portal and is
            not affiliated with the Ministry of Road Transport and Highways or NIC.
          </span>,
        ],
      }}
      steps={{
        title: 'How the car make and model API works',
        description: 'Live in your website or app, usually the same day.',
        items: [
          { title: 'Get an API key', description: 'Contact us and choose your search limit. We create a private API key for your business.' },
          { title: 'Ask for the car number', description: 'Show one input box for the car number instead of four dropdowns for make, model, variant and fuel.' },
          { title: 'Fill make, model & variant', description: 'Read MAKER_DESC and MAKER_MODEL from the JSON and fill the rest of your form, quote or catalogue automatically.' },
        ],
      }}
      code={{
        label: 'Sample response',
        title: 'Car make and model in the API response',
        description: 'MAKER_DESC is the make, MAKER_MODEL the model and variant, BODY_TYPE the body style and FUEL_DESC the fuel.',
        blocks: [{ label: 'JSON response (car make & model fields)', code: responseExample }],
        note: 'Sample data, shortened to the make and model fields. Chassis and engine number, owner, insurance, PUC, fitness and tax details are also returned wherever available.',
      }}
      features={{
        label: 'Use cases',
        title: 'What car businesses do with a make and model API',
        description: 'Every car business needs the right model and variant first.',
        items: [
          { icon: <IconShield />, variant: 'brand', title: 'Car insurance quotes', description: 'Price the policy on the correct make, model, variant, fuel and CC instead of the customer’s guess.' },
          { icon: <IconCar />, variant: 'accent', title: 'Used car valuation', description: 'Value a car on its real model, variant, fuel and manufacturing year, not a best guess.' },
          { icon: <IconSearch />, variant: 'success', title: 'Accessories & parts fitment', description: 'Show seat covers, mats, tyres, batteries and spare parts that fit the exact car model.' },
          { icon: <IconTarget />, variant: 'brand', title: 'Car wash & detailing', description: 'Price by body type, hatchback, sedan or SUV, as soon as the customer enters the car number.' },
          { icon: <IconWallet />, variant: 'accent', title: 'Car loans', description: 'Match the make, model and year on the loan application to the registered car before approval.' },
          { icon: <IconCode />, variant: 'success', title: 'EV, service & car apps', description: 'Spot electric and CNG cars, book the right service and build car profiles from one number.' },
          { icon: <IconMapPin />, variant: 'brand', title: 'Every maker, every state', description: 'Maruti Suzuki to Mercedes-Benz, registered in any state or union territory, including BH series.' },
          { icon: <IconCheck />, variant: 'accent', title: `From ${LOOKUP_PRICE}, pay on success`, description: 'Prepaid search limit with no monthly fee. Cars not found are returned to your limit.' },
        ],
      }}
      checklist={{
        id: 'pricing',
        label: 'Pricing',
        title: `Car make and model API from ${LOOKUP_PRICE} per search`,
        description: 'Make, model, variant and specifications in every successful search.',
        price: {
          caption: 'Starting at',
          amount: LOOKUP_PRICE,
          text: 'per successful search · no monthly fee',
        },
        listTitle: 'Car make & model details returned',
        items: [
          'Make / manufacturer', 'Model & variant (as registered)', 'Body type', 'Vehicle class',
          'Fuel type (petrol, diesel, CNG, EV)', 'Emission norms (BS IV / BS VI)', 'Engine CC', 'Seating capacity',
          'Colour', 'Manufacturing month & year', 'Registration date', 'Chassis & engine number',
        ],
        note: 'Details are returned exactly as on the car’s registration record, wherever available.',
      }}
      audiences={{
        title: 'Who needs a car make and model API?',
        description: 'Any business that has to know the exact car.',
        items: [
          'Car insurance platforms & brokers', 'Used car dealers & valuation tools', 'Car accessories, tyre & parts sellers',
          'Car wash, detailing & service centres', 'Car loan & NBFC companies', 'EV, mobility & car app developers',
        ],
      }}
      related={[
        { to: '/car-details-api', label: 'Car details API' },
        { to: '/car-information-api', label: 'Car information API' },
        { to: '/vehicle-make-and-model-api', label: 'Vehicle make and model API' },
        { to: '/motorcycle-api-india', label: 'Motorcycle API India' },
        { to: '/vehicle-details-api', label: 'Vehicle details API India' },
      ]}
      faq={{
        title: 'Car make and model API — FAQ',
        description: 'Make, model, variant, fuel, coverage and price.',
        items: carMakeModelApiFaqs,
      }}
      cta={{
        title: `Get any car’s make and model from its number at ${LOOKUP_PRICE}`,
        text: 'Contact RTO Sarthi on call or WhatsApp for your API key and fill make, model, variant and fuel automatically in your software.',
      }}
    />
  )
}
