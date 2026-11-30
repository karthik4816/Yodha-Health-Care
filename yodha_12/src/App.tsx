import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/Toast';
import { EmergencyModal } from './components/common/EmergencyModal';

// Home sections
import { HeroSection } from './components/home/HeroSection';
import { StatsCounter } from './components/home/StatsCounter';
import { SpecialitiesSection } from './components/home/SpecialitiesSection';
import { FeaturedDoctors } from './components/home/FeaturedDoctors';
import { HowItWorks } from './components/home/HowItWorks';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { FacilitiesSection } from './components/home/FacilitiesSection';
import { TestimonialsSection } from './components/home/TestimonialsSection';
import { FaqSection } from './components/home/FaqSection';

// Booking & Modals
import { AppointmentBookingModal } from './components/booking/AppointmentBookingModal';
import { AppointmentReceiptModal } from './components/receipt/AppointmentReceiptModal';
import { PatientAuthModal } from './components/auth/PatientAuthModal';
import { AdminLoginModal } from './components/auth/AdminLoginModal';
import { DoctorProfileModal } from './components/doctor/DoctorProfileModal';

// Pages
import { DoctorDirectory } from './components/doctor/DoctorDirectory';
import { SpecialitiesPage } from './components/pages/SpecialitiesPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { PatientDashboard } from './components/patient/PatientDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { TermsPrivacyModal } from './components/pages/TermsPrivacyModal';
import { NotFoundPage } from './components/pages/NotFoundPage';

const MainAppContent: React.FC = () => {
  const { activeView } = useApp();

  const renderCurrentView = () => {
    switch (activeView) {
      case 'home':
        return (
          <>
            <HeroSection />
            <StatsCounter />
            <SpecialitiesSection />
            <FeaturedDoctors />
            <HowItWorks />
            <WhyChooseUs />
            <FacilitiesSection />
            <TestimonialsSection />
            <FaqSection />
          </>
        );
      case 'doctors':
        return <DoctorDirectory />;
      case 'specialities':
        return <SpecialitiesPage />;
      case 'services':
        return <ServicesPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'patient-dashboard':
        return <PatientDashboard />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'privacy':
        return <TermsPrivacyModal type="privacy" />;
      case 'terms':
        return <TermsPrivacyModal type="terms" />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-midnight-950 text-ice selection:bg-royal-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Dynamic Content View */}
      <div className="flex-1">
        {renderCurrentView()}
      </div>

      {/* Footer */}
      <Footer />

      {/* Global Modals & Notifications */}
      <AppointmentBookingModal />
      <AppointmentReceiptModal />
      <PatientAuthModal />
      <AdminLoginModal />
      <EmergencyModal />
      <DoctorProfileModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
