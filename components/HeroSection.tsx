import React from 'react';

const HeroSection: React.FC<{ onNominateClick: () => void }> = ({ onNominateClick }) => {
  return (
    <section id="home" className="relative pt-48 pb-32 text-center hero-bg">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold gradient-text mb-4">
          Elevate AI 100
        </h1>
        <p className="text-lg md:text-xl font-semibold text-gray-800 tracking-wider mb-8">
          10 Verticals | 100 Changemakers | India’s AI Digital Workplace Yearbook 2025
        </p>
        
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-4">
                Recognizing India’s Most Transformative AI Leaders and Organizations
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-10">
                Elevate AI 100 celebrates 100 visionary CIOs, CTOs, and businesses pioneering enterprise AI innovation across 10 powerful verticals. This is India’s definitive digital workplace yearbook, highlighting where AI is truly transforming work, culture, and outcomes.
            </p>
        </div>

        <button
          onClick={onNominateClick}
          className="px-8 py-4 bg-gradient-to-r from-[#FF3B5C] to-[#A95CFF] text-white font-bold rounded-full shadow-lg transform transition-transform duration-300 hover:scale-105"
        >
          Nominate Now
        </button>
      </div>
    </section>
  );
};

export default HeroSection;