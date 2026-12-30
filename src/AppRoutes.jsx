import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Features from './pages/Features'
import About from './pages/About'
import Contact from './pages/Contact'
import Sitemap from './pages/Sitemap'
import PucAgent from './pages/PucAgent'
import RtoManagementSoftware from './pages/RtoManagementSoftware'
import VehicleInformationSoftware from './pages/VehicleInformationSoftware'
import VehicleDetailsSoftware from './pages/VehicleDetailsSoftware'
import VehicleRcToMobileNumberSoftware from './pages/VehicleRcToMobileNumberSoftware'
import VehicleInformationApi from './pages/VehicleInformationApi'
import VahanApi from './pages/VahanApi'
import ParivahanApi from './pages/ParivahanApi'
import VehicleLookupApi from './pages/VehicleLookupApi'
import VehicleInsuranceApi from './pages/VehicleInsuranceApi'
import VehicleRcVerificationApi from './pages/VehicleRcVerificationApi'
import DlVerificationApi from './pages/DlVerificationApi'
import RcToMobileNumberApi from './pages/RcToMobileNumberApi'
import VehicleVerificationApi from './pages/VehicleVerificationApi'
import RcToChassisApi from './pages/RcToChassisApi'
import RcToRegistrationDateApi from './pages/RcToRegistrationDateApi'
import VehiclePucDetailsApi from './pages/VehiclePucDetailsApi'
import VehicleFitnessDetailsApi from './pages/VehicleFitnessDetailsApi'
import RcToRoadTaxDetailsApi from './pages/RcToRoadTaxDetailsApi'
import VehicleToHsrpDetailsApi from './pages/VehicleToHsrpDetailsApi'
import ChassisNumberToVehicleApi from './pages/ChassisNumberToVehicleApi'
import VehicleRegistrationDetailsApi from './pages/VehicleRegistrationDetailsApi'
import VehicleDetailsApiIndia from './pages/VehicleDetailsApiIndia'
import VehicleDataApi from './pages/VehicleDataApi'
import CarDetailsApi from './pages/CarDetailsApi'
import CarInformationApi from './pages/CarInformationApi'
import MotorcycleApi from './pages/MotorcycleApi'
import VehicleMakeModelApi from './pages/VehicleMakeModelApi'
import CarMakeModelApi from './pages/CarMakeModelApi'
import CarOwnerDetailsApi from './pages/CarOwnerDetailsApi'
import ChallanApiIndia from './pages/ChallanApiIndia'
import EChallanApi from './pages/EChallanApi'
import NationalPermitVerificationApi from './pages/NationalPermitVerificationApi'
import EChallanCheckSoftware from './pages/EChallanCheckSoftware'
import VehicleRcFinancerApi from './pages/VehicleRcFinancerApi'
import RcDownloadPdf from './pages/RcDownloadPdf'
import RcPdfDownloadApi from './pages/RcPdfDownloadApi'
import RcPdfDownloadPortal from './pages/RcPdfDownloadPortal'
import RcDownloadSoftware from './pages/RcDownloadSoftware'
import DrivingLicenceDownloadSoftware from './pages/DrivingLicenceDownloadSoftware'
import RtoAgentSoftwareFreeDownload from './pages/RtoAgentSoftwareFreeDownload'
import RtoAgentApp from './pages/RtoAgentApp'
import RtoOfflineSoftware from './pages/RtoOfflineSoftware'
import BestRtoOfficeSoftware from './pages/BestRtoOfficeSoftware'
import CloudRtoSoftware from './pages/CloudRtoSoftware'
import DrivingSchoolSoftware from './pages/DrivingSchoolSoftware'
import DocumentExpiryReminderSoftware from './pages/DocumentExpiryReminderSoftware'
import ExpiryReminderSoftware from './pages/ExpiryReminderSoftware'
import RcVerificationSoftware from './pages/RcVerificationSoftware'
import DrivingLicenceVerificationSoftware from './pages/DrivingLicenceVerificationSoftware'
import NationalPermitSoftware from './pages/NationalPermitSoftware'
import DrivingLicenceSoftware from './pages/DrivingLicenceSoftware'
import LearningLicenceSoftware from './pages/LearningLicenceSoftware'
import DrivingLicenceManagementSystem from './pages/DrivingLicenceManagementSystem'
import DrivingSchoolManagementSoftware from './pages/DrivingSchoolManagementSoftware'
import DrivingSchoolManagementSystem from './pages/DrivingSchoolManagementSystem'
import BestDrivingSchoolSoftwareIndia from './pages/BestDrivingSchoolSoftwareIndia'
import DrivingSchoolCrm from './pages/DrivingSchoolCrm'
import RtoAgentCrmSoftware from './pages/RtoAgentCrmSoftware'
import RtoAgentLeadManagementSoftware from './pages/RtoAgentLeadManagementSoftware'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import RefundPolicy from './pages/RefundCancellation'
import ApiTermsOfUse from './pages/ApiTermsOfUse'
import Disclaimer from './pages/Disclaimer'

// Shared by the browser (App.jsx, BrowserRouter) and the build-time prerender (prerender.jsx, StaticRouter)
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="features" element={<Features />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="puc-agent-software" element={<PucAgent />} />
        <Route path="rto-management-software" element={<RtoManagementSoftware />} />
        <Route path="vehicle-information-software" element={<VehicleInformationSoftware />} />
        <Route path="vehicle-details-software" element={<VehicleDetailsSoftware />} />
        <Route path="vehicle-number-to-mobile-number-software" element={<Navigate to="/vehicle-rc-to-mobile-number-software" replace />} />
        <Route path="vehicle-rc-to-mobile-number-software" element={<VehicleRcToMobileNumberSoftware />} />
        <Route path="vehicle-information-api" element={<VehicleInformationApi />} />
        <Route path="vahan-api" element={<VahanApi />} />
        <Route path="parivahan-api" element={<ParivahanApi />} />
        <Route path="vehicle-lookup-api" element={<VehicleLookupApi />} />
        <Route path="vehicle-insurance-api" element={<VehicleInsuranceApi />} />
        <Route path="vehicle-rc-verification-api" element={<VehicleRcVerificationApi />} />
        <Route path="vehicle-rc-with-financer-details-api" element={<VehicleRcFinancerApi />} />
        <Route path="driving-license-verification-api-india" element={<DlVerificationApi />} />
        <Route path="rc-to-mobile-number-api" element={<RcToMobileNumberApi />} />
        <Route path="vehicle-verification-api" element={<VehicleVerificationApi />} />
        <Route path="rc-to-chassis-number-api" element={<RcToChassisApi />} />
        <Route path="rc-to-registration-date-api" element={<RcToRegistrationDateApi />} />
        <Route path="vehicle-puc-details-api" element={<VehiclePucDetailsApi />} />
        <Route path="vehicle-fitness-details-api" element={<VehicleFitnessDetailsApi />} />
        <Route path="rc-to-road-tax-details-api" element={<RcToRoadTaxDetailsApi />} />
        <Route path="vehicle-to-hsrp-details-api" element={<VehicleToHsrpDetailsApi />} />
        <Route path="chassis-number-to-vehicle-api" element={<ChassisNumberToVehicleApi />} />
        <Route path="vehicle-registration-details-api" element={<VehicleRegistrationDetailsApi />} />
        <Route path="dl-verification-api" element={<Navigate to="/driving-license-verification-api-india" replace />} />
        <Route path="drivers-license-verification-api" element={<Navigate to="/driving-license-verification-api-india" replace />} />
        <Route path="api-for-vehicle-details" element={<Navigate to="/vehicle-details-api" replace />} />
        <Route path="vehicle-details-api" element={<VehicleDetailsApiIndia />} />
        <Route path="vehicle-data-api" element={<VehicleDataApi />} />
        <Route path="car-details-api" element={<CarDetailsApi />} />
        <Route path="car-information-api" element={<CarInformationApi />} />
        <Route path="motorcycle-api-india" element={<MotorcycleApi />} />
        <Route path="vehicle-make-and-model-api" element={<VehicleMakeModelApi />} />
        <Route path="car-make-model-api" element={<CarMakeModelApi />} />
        <Route path="car-owner-details-api" element={<CarOwnerDetailsApi />} />
        <Route path="challan-api-india" element={<ChallanApiIndia />} />
        <Route path="e-challan-api" element={<EChallanApi />} />
        <Route path="national-permit-verification-api" element={<NationalPermitVerificationApi />} />
        <Route path="e-challan-check-software" element={<EChallanCheckSoftware />} />
        <Route path="rc-download-pdf" element={<RcDownloadPdf />} />
        <Route path="rc-pdf-download-api" element={<RcPdfDownloadApi />} />
        <Route path="rc-pdf-download-portal" element={<RcPdfDownloadPortal />} />
        <Route path="rc-download-software" element={<RcDownloadSoftware />} />
        <Route path="driving-licence-download-software" element={<DrivingLicenceDownloadSoftware />} />
        <Route path="rto-agent-software-free-download" element={<RtoAgentSoftwareFreeDownload />} />
        <Route path="rto-agent-app" element={<RtoAgentApp />} />
        <Route path="rto-offline-software" element={<RtoOfflineSoftware />} />
        <Route path="best-rto-office-software" element={<BestRtoOfficeSoftware />} />
        <Route path="cloud-rto-software" element={<CloudRtoSoftware />} />
        <Route path="driving-school-software" element={<DrivingSchoolSoftware />} />
        <Route path="document-expiry-reminder-software" element={<DocumentExpiryReminderSoftware />} />
        <Route path="vehicle-document-expiry-reminder-software" element={<ExpiryReminderSoftware />} />
        <Route path="rc-verification-software" element={<RcVerificationSoftware />} />
        <Route path="driving-licence-verification-software" element={<DrivingLicenceVerificationSoftware />} />
        <Route path="national-permit-renewal-reminder-software" element={<NationalPermitSoftware />} />
        <Route path="driving-licence-software" element={<DrivingLicenceSoftware />} />
        <Route path="learning-licence-software" element={<LearningLicenceSoftware />} />
        <Route path="driving-licence-management-system" element={<DrivingLicenceManagementSystem />} />
        <Route path="driving-school-management-software" element={<DrivingSchoolManagementSoftware />} />
        <Route path="driving-school-management-system" element={<DrivingSchoolManagementSystem />} />
        <Route path="best-driving-school-software-india" element={<BestDrivingSchoolSoftwareIndia />} />
        <Route path="driving-school-crm" element={<DrivingSchoolCrm />} />
        <Route path="rto-agent-crm-software" element={<RtoAgentCrmSoftware />} />
        <Route path="rto-agent-lead-management-software" element={<RtoAgentLeadManagementSoftware />} />
        <Route path="sitemap" element={<Sitemap />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="refund-cancellation-policy" element={<RefundPolicy />} />
        <Route path="api-terms-of-use" element={<ApiTermsOfUse />} />
        <Route path="disclaimer" element={<Disclaimer />} />
      </Route>
    </Routes>
  )
}
