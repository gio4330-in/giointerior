import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { PhilosophyAndEstimator } from './components/PhilosophyAndEstimator';
import { ProcessSection } from './components/ProcessSection';
import { BookingPrefill, ConsultationBooking } from './components/ConsultationBooking';
import { Footer } from './components/Footer';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const scrollToConsultation = () => {
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConsultWithProject = (projectTitle: string) => {
    setBookingPrefill({
      referenceProject: projectTitle,
    });
    setTimeout(scrollToConsultation, 80);
  };

  const handleApplyEstimate = (selection: {
    areaPyeong: number;
    finishTierName: string;
    budgetRange: string;
    spaceType: string;
  }) => {
    setBookingPrefill({
      areaPyeong: selection.areaPyeong,
      finishTier: selection.finishTierName,
      budgetRange: selection.budgetRange,
      spaceType: selection.spaceType,
    });
    setTimeout(scrollToConsultation, 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1D1F]">
      <Navbar onBookClick={scrollToConsultation} />
      <main className="flex-1">
        <HeroSection onBookClick={scrollToConsultation} />
        <PortfolioSection onConsultWithProject={handleConsultWithProject} />
        <PhilosophyAndEstimator onApplyEstimate={handleApplyEstimate} />
        <ProcessSection />
        <ConsultationBooking prefill={bookingPrefill} />
      </main>
      <Footer />
    </div>
  );
}
