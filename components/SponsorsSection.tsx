import React from 'react';

const SponsorLogo: React.FC<{ index: number }> = ({ index }) => (
  <div className="flex justify-center items-center p-4 bg-white/70 rounded-lg border border-gray-300/50 transition-all duration-300 hover:scale-110 hover:border-red-500 hover:shadow-lg">
    <img src={`https://picsum.photos/seed/${index}/200/100`} alt={`Sponsor ${index}`} className="grayscale hover:grayscale-0 transition-all duration-300" />
  </div>
);

const SponsorsSection: React.FC = () => {
  return (
    <section id="sponsors" className="py-20 sm:py-28 bg-white/50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Sponsors & <span className="gradient-text">Partners</span></h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {[...Array(10)].map((_, index) => (
            <SponsorLogo key={index} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;