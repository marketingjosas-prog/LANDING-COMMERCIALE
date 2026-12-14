import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ValuePropBar } from './components/ValuePropBar';
import { LogoMarquee } from './components/LogoMarquee';
import { ProcessSection } from './components/ProcessSection';
import { VisibilityBanner } from './components/VisibilityBanner';
import { StorySection } from './components/StorySection';
import { ClaimsSection } from './components/ClaimsSection';
import { MarketDataTableSection } from './components/MarketDataTableSection';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { ConsultantsSection } from './components/ConsultantsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { PrivacyModal } from './components/PrivacyModal';

export default function App() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  const scrollToForm = () => {
    const formEl = document.getElementById('valutazione-form');
    if (!formEl) return;
    const headerOffset = 88;
    const top = formEl.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f9f9f9] text-[#1a1c1c] overflow-x-hidden max-w-full">
      <div className="relative w-full max-w-full min-w-0 overflow-x-hidden">
        <Header onCtaClick={scrollToForm} />
        <Hero onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)} />
      </div>

      <main className="flex-1 w-full min-w-0 max-w-full overflow-x-hidden">
        <ValuePropBar />
        <LogoMarquee />
        <ProcessSection onCtaClick={scrollToForm} />
        <VisibilityBanner />
        <StorySection />
        <ClaimsSection />
        <MarketDataTableSection onCtaClick={scrollToForm} />
        <GoogleReviewsSection />
        <ConsultantsSection />
        <FaqSection />
      </main>

      <Footer />

      <PrivacyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} />
    </div>
  );
}
