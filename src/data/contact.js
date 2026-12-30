/** Shared contact details for RTO Sarthi */
export const WHATSAPP_NUMBER = '916264682508'
export const PHONE_PRIMARY = '6264682508'
export const PHONE_SECONDARY = '9202469725'
export const EMAIL = 'rtosarthi@gmail.com'

const DEFAULT_WHATSAPP_MESSAGE = 'Hello RTO Sarthi, I would like to know more about your software.'

export function getWhatsappUrl(message = DEFAULT_WHATSAPP_MESSAGE, number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

/** Pages whose WhatsApp leads go to a different number than WHATSAPP_NUMBER, keyed by route path. */
export const WHATSAPP_PAGE_NUMBERS = {
  '/rc-download-pdf': '917747052331',
  '/chassis-number-to-vehicle-api': '917747052331',
}

export const whatsappUrl = getWhatsappUrl()

/**
 * Page-specific WhatsApp messages, keyed by route path.
 * Lets us tell from the first message which product/API a lead is interested in.
 */
const apiMsg = (name) => `Hello RTO Sarthi, I want to know about ${name}.`

export const WHATSAPP_PAGE_MESSAGES = {
  // APIs
  '/vehicle-information-api': apiMsg('Vehicle Information API'),
  '/vahan-api': apiMsg('Vahan API'),
  '/parivahan-api': apiMsg('Parivahan API'),
  '/vehicle-lookup-api': apiMsg('Vehicle Lookup API'),
  '/vehicle-insurance-api': apiMsg('Vehicle Insurance API'),
  '/vehicle-rc-verification-api': apiMsg('RC Verification API'),
  '/rc-pdf-download-api': apiMsg('RC PDF Download API'),
  '/vehicle-rc-with-financer-details-api': apiMsg('Vehicle RC with Financer Details API'),
  '/vehicle-verification-api': apiMsg('Vehicle Verification API'),
  '/driving-license-verification-api-india': apiMsg('Driving License Verification API'),
  '/rc-to-mobile-number-api': apiMsg('Vehicle RC to Mobile Number API'),
  '/rc-to-chassis-number-api': apiMsg('RC to Chassis Number API'),
  '/rc-to-registration-date-api': apiMsg('RC to Registration Date API'),
  '/vehicle-puc-details-api': apiMsg('Vehicle PUC Details API'),
  '/vehicle-fitness-details-api': apiMsg('Vehicle Fitness Details API'),
  '/rc-to-road-tax-details-api': apiMsg('RC to Road Tax Details API'),
  '/vehicle-to-hsrp-details-api': apiMsg('Vehicle to HSRP Details API'),
  '/chassis-number-to-vehicle-api': apiMsg('Chassis Number to Vehicle API'),
  '/vehicle-registration-details-api': apiMsg('Vehicle Registration Details API'),
  '/vehicle-details-api': apiMsg('Vehicle Details API'),
  '/vehicle-data-api': apiMsg('Vehicle Data API'),
  '/car-details-api': apiMsg('Car Details API'),
  '/car-information-api': apiMsg('Car Information API'),
  '/motorcycle-api-india': apiMsg('Motorcycle API'),
  '/vehicle-make-and-model-api': apiMsg('Vehicle Make and Model API'),
  '/car-make-model-api': apiMsg('Car Make and Model API'),
  '/car-owner-details-api': apiMsg('Car Owner Details API'),
  '/challan-api-india': apiMsg('Challan API'),
  '/e-challan-api': apiMsg('E-Challan API'),
  '/national-permit-verification-api': apiMsg('National Permit Verification API'),
  '/api-terms-of-use': apiMsg('your Vehicle APIs'),

  // Software
  '/vehicle-rc-to-mobile-number-software': apiMsg('Vehicle RC to Mobile Number Software'),
  '/vehicle-information-software': apiMsg('Vehicle Information Software'),
  '/vehicle-details-software': apiMsg('Vehicle Details Software'),
  '/rc-verification-software': apiMsg('RC Verification Software'),
  '/e-challan-check-software': apiMsg('E-Challan Check Software'),
  '/driving-licence-verification-software': apiMsg('Driving Licence Verification Software'),
  '/rc-download-pdf': apiMsg('RC Download PDF'),
  '/rc-pdf-download-portal': apiMsg('RC PDF Download Portal'),
  '/rc-download-software': apiMsg('RC Download Software'),
  '/driving-licence-download-software': apiMsg('Driving Licence Download Software'),
  '/puc-agent-software': apiMsg('PUC Agent Software'),
  '/rto-management-software': apiMsg('RTO Management Software'),
  '/rto-agent-software-free-download': apiMsg('RTO Agent Software (Free Download)'),
  '/rto-agent-app': apiMsg('RTO Agent App'),
  '/rto-offline-software': apiMsg('RTO Offline Software'),
  '/best-rto-office-software': apiMsg('RTO Office Software'),
  '/cloud-rto-software': apiMsg('Cloud RTO Software'),
  '/rto-agent-crm-software': apiMsg('RTO Agent CRM Software'),
  '/rto-agent-lead-management-software': apiMsg('RTO Agent Lead Management Software'),
  '/document-expiry-reminder-software': apiMsg('Document Expiry Reminder Software'),
  '/vehicle-document-expiry-reminder-software': apiMsg('Vehicle Document Expiry Reminder Software'),
  '/national-permit-renewal-reminder-software': apiMsg('National Permit Renewal Reminder Software'),
  '/driving-licence-software': apiMsg('Driving Licence Software'),
  '/learning-licence-software': apiMsg('Learning Licence Software'),
  '/driving-licence-management-system': apiMsg('Driving Licence Management System'),
  '/driving-school-software': apiMsg('Driving School Software'),
  '/driving-school-management-software': apiMsg('Driving School Management Software'),
  '/driving-school-management-system': apiMsg('Driving School Management System'),
  '/best-driving-school-software-india': apiMsg('Driving School Software'),
  '/driving-school-crm': apiMsg('Driving School CRM'),
}

/** WhatsApp link with a message matching the page the visitor is on (falls back to the generic message). */
export function getWhatsappUrlForPath(pathname = '/') {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return getWhatsappUrl(
    WHATSAPP_PAGE_MESSAGES[path] || DEFAULT_WHATSAPP_MESSAGE,
    WHATSAPP_PAGE_NUMBERS[path] || WHATSAPP_NUMBER,
  )
}

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/company/rto-sarthi/',
  x: 'https://x.com/rtosarthi',
  instagram: 'https://www.instagram.com/rtosarthi/',
  facebook: 'https://www.facebook.com/rtosarthi',
}

export function formatPhone(digits) {
  const n = digits.replace(/\D/g, '')
  if (n.length === 10) {
    return `+91 ${n.slice(0, 5)} ${n.slice(5)}`
  }
  return `+91 ${n}`
}

export const phonePrimaryDisplay = formatPhone(PHONE_PRIMARY)
export const phoneSecondaryDisplay = formatPhone(PHONE_SECONDARY)
