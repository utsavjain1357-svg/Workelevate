import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import VerticalsSection from './components/VerticalsSection';
import WhyParticipateSection from './components/WhyParticipateSection';
import JudgingProcessSection from './components/JudgingProcessSection';
import KeyDatesSection from './components/KeyDatesSection';
import SponsorsSection from './components/SponsorsSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import NominationForm from './components/NominationForm';
import VerticalDetailPage from './components/VerticalDetailPage';
import type { Vertical } from './types';

const App: React.FC = () => {
  const [isNominationFormOpen, setIsNominationFormOpen] = useState(false);
  const [preselectedVerticalSlug, setPreselectedVerticalSlug] = useState<string | undefined>(undefined);
  const [selectedVertical, setSelectedVertical] = useState<Vertical | null>(null);

  const handleNominateClick = (verticalSlug?: string) => {
    setPreselectedVerticalSlug(verticalSlug);
    setIsNominationFormOpen(true);
  };
  
  const handleCloseForm = () => {
    setIsNominationFormOpen(false);
    setPreselectedVerticalSlug(undefined);
  };
  
  const handleVerticalSelect = (vertical: Vertical) => {
    setSelectedVertical(vertical);
    window.scrollTo(0, 0);
  };
  
  const handleBackToMain = () => setSelectedVertical(null);

  const MainPage = () => (
    <>
      <HeroSection onNominateClick={() => handleNominateClick()} />
      <AboutSection />
      <VerticalsSection onVerticalSelect={handleVerticalSelect} />
      <WhyParticipateSection />
      <JudgingProcessSection />
      <KeyDatesSection />
      <SponsorsSection />
      <FaqSection />
    </>
  );

  return (
    <div className="bg-[#EAE6FF] text-[#1a1a2e]">
      <Header onNominateClick={() => handleNominateClick()} />
      <main>
        {selectedVertical ? (
          <VerticalDetailPage 
            vertical={selectedVertical} 
            onBack={handleBackToMain} 
            onNominateClick={() => handleNominateClick(selectedVertical.slug)}
          />
        ) : (
          <MainPage />
        )}
      </main>
      <Footer />
      {isNominationFormOpen && (
        <NominationForm 
          isOpen={isNominationFormOpen} 
          onClose={handleCloseForm} 
          preselectedVertical={preselectedVerticalSlug}
        />
      )}
    </div>
  );
}

export default App;