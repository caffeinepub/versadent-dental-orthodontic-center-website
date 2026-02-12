import { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ServicesSection from './components/sections/ServicesSection';
import WhyChooseUsSection from './components/sections/WhyChooseUsSection';
import AppointmentBookingSection from './components/sections/AppointmentBookingSection';
import MapSection from './components/sections/MapSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import ContactSection from './components/sections/ContactSection';
import FloatingWhatsAppButton from './components/conversion/FloatingWhatsAppButton';
import ExitIntentPopup from './components/conversion/ExitIntentPopup';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>('');

  const scrollToBooking = (treatment?: string) => {
    if (treatment) {
      setSelectedTreatment(treatment);
    }
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      const headerOffset = 80;
      const elementPosition = bookingSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onBookAppointment={() => scrollToBooking()} />
      
      <main>
        <HeroSection onBookAppointment={() => scrollToBooking()} />
        <AboutSection />
        <ServicesSection onBookService={scrollToBooking} />
        <WhyChooseUsSection />
        <AppointmentBookingSection selectedTreatment={selectedTreatment} />
        <MapSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsAppButton />
      <ExitIntentPopup onBookAppointment={() => scrollToBooking()} />
    </div>
  );
}
