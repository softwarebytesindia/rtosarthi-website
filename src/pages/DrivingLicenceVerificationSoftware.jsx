import { Link } from 'react-router-dom'
import ProductLanding from '../components/ProductLanding'
import { IconCheck, IconShield, IconDocument, IconClock, IconCar, IconMapPin, IconUsers, IconWhatsApp } from '../components/Icons'
import { dlVerificationFaqs } from '../data/dlVerification'

const s = (t) => <strong className="text-slate-700">{t}</strong>
const linkClass = 'font-semibold text-brand-800 hover:underline'

export default function DrivingLicenceVerificationSoftware() {
  return (
    <ProductLanding
      hero={{
        label: 'RTO Sarthi — Driving Licence Verification Software',
        title: 'Driving Licence Verification Software — Verify Any Driver’s License by DL Number',
        intro: 'Verify a driver’s licence in seconds with the DL number and date of birth: holder name, photo, status, validity and the vehicle classes they are allowed to drive. For RTO agents, driving schools, fleets, rentals and anyone who hires drivers.',
        tags: ['DL Number + DOB', 'Status & Validity', 'Vehicle Classes (COV)', 'All States', 'PDF Download'],
      }}
      buttons={[
        { label: 'Start Free Trial', href: '/contact' },
        { label: 'Book Demo', href: '/contact' },
      ]}
      overview={{
        label: 'Driver’s license verification',
        title: 'Check the licence, not just the card',
        description: 'Verify every driver before you hand over a vehicle.',
        paragraphs: [
          <>
            A driving licence card or photo can be expired, edited, or belong to someone else. Hiring a driver,
            renting out a car or doing DL work for a client on a fake or expired licence brings fines, rejected
            applications and insurance claims that do not pay.
          </>,
          <>
            {s('RTO Sarthi driving licence verification software')} checks the licence against the record. Enter
            the {s('DL number and date of birth')} and see the holder name, photo, licence status,{' '}
            {s('non-transport and transport validity')}, the {s('vehicle classes (COV)')} they can drive and the
            issuing RTO, then download the details as a PDF for your file.
          </>,
          <>
            It is part of RTO Sarthi, the software made for RTO agents, alongside{' '}
            <Link to="/driving-licence-software" className={linkClass}>driving licence software</Link> for DL work
            and <Link to="/rc-verification-software" className={linkClass}>RC verification</Link> for vehicles.
            Need verification inside your own app? Use the{' '}
            <Link to="/driving-license-verification-api-india" className={linkClass}>driving license verification API</Link>.
          </>,
          <span className="text-sm">
            RTO Sarthi is an independent private software company. It is not the Sarathi or Parivahan portal and is
            not affiliated with the Ministry of Road Transport and Highways or NIC.
          </span>,
        ],
      }}
      steps={{
        title: 'How to verify a driving licence',
        description: 'Verify a driver in under a minute.',
        items: [
          { title: 'Enter DL number & DOB', description: 'Open DL details in RTO Sarthi and type the licence number and the holder’s date of birth.' },
          { title: 'Match the driver', description: 'Compare the name, date of birth and photo with the driver and the card they showed you.' },
          { title: 'Check status & classes', description: 'Confirm the licence is active, valid and covers the vehicle class, then download the PDF.' },
        ],
      }}
      features={{
        title: 'Why verify driving licences with RTO Sarthi',
        description: 'Everything you need to trust a driver, from one search.',
        items: [
          { icon: <IconCheck />, variant: 'brand', title: 'Name, DOB & photo match', description: 'See the holder’s name, father’s name, date of birth and photo to match with the person in front of you.' },
          { icon: <IconClock />, variant: 'accent', title: 'Status & validity', description: 'Active or expired, with non-transport and transport validity dates, so you never accept an expired DL.' },
          { icon: <IconCar />, variant: 'success', title: 'Vehicle classes (COV)', description: 'Check the driver is licensed for the vehicle: bike, car, cab, bus or truck, with each class’s issue date.' },
          { icon: <IconShield />, variant: 'brand', title: 'Catch fake licences', description: 'A licence that is not found, or details that do not match the card, flag a fake or borrowed DL.' },
          { icon: <IconDocument />, variant: 'accent', title: 'PDF for your records', description: 'Download the verified licence details as a PDF to keep in the driver or client file.' },
          { icon: <IconWhatsApp />, variant: 'whatsapp', title: 'Share on WhatsApp', description: 'Send the PDF to your manager, client or insurer on WhatsApp or email in one tap.' },
          { icon: <IconMapPin />, variant: 'success', title: 'Any state of India', description: 'Verify driving licences issued by RTOs in every state and union territory.' },
          { icon: <IconUsers />, variant: 'brand', title: 'For your whole team', description: 'Staff verify drivers on their own login on PC, Android or iPhone.' },
        ],
      }}
      checklist={{
        id: 'details',
        label: 'What you can verify',
        title: 'Driving licence details in every verification',
        description: 'Contact us for pricing and a free trial.',
        listTitle: 'Licence details shown',
        items: [
          'Holder name', 'Father’s / husband’s name', 'Date of birth', 'Photo',
          'Licence status (active / expired)', 'Date of issue', 'Non-transport validity', 'Transport validity',
          'Vehicle classes (COV)', 'COV issue dates', 'Issuing RTO', 'Address',
        ],
        note: 'Details are shown wherever they are available on the licence record. The PDF is for reference and records and does not replace the original licence.',
      }}
      audiences={{
        title: 'Who needs driving licence verification software?',
        description: 'Anyone who must trust a driver before handing over a vehicle.',
        items: [
          'RTO agents and consultants', 'Driving schools', 'Fleet and transport operators',
          'Cab and self-drive rental businesses', 'Insurance agents and POSPs', 'Companies and agencies hiring drivers',
        ],
      }}
      related={[
        { to: '/driving-licence-download-software', label: 'Driving licence download software' },
        { to: '/driving-license-verification-api-india', label: 'Driving license verification API' },
        { to: '/driving-licence-software', label: 'Driving licence software' },
        { to: '/rc-verification-software', label: 'RC verification software' },
      ]}
      faq={{
        title: 'Driving licence verification software — FAQ',
        description: 'Verifying a driver’s license by DL number, validity, vehicle classes and pricing.',
        items: dlVerificationFaqs,
      }}
      cta={{
        title: 'Verify every driver’s licence in seconds',
        text: 'Start your free trial of RTO Sarthi and verify your first driving licence today.',
      }}
    />
  )
}
