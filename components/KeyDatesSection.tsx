import React from 'react';

const dates = [
  {
    date: 'October 1, 2025',
    event: 'Nominations Open',
    description: 'The submission portal opens for all categories. Start preparing your entries.',
  },
  {
    date: 'November 30, 2025',
    event: 'Nominations Close',
    description: 'The final day for all nomination submissions. No late entries will be accepted.',
  },
  {
    date: 'December 20, 2025',
    event: 'Finalists Announced',
    description: 'Our Grand Jury will reveal the shortlisted finalists for each award vertical.',
  },
  {
    date: 'January 25, 2026',
    event: 'Awards Gala & Ceremony',
    description: 'The winners of the Elevate AI 100 will be announced at our exclusive gala event.',
  },
];

const KeyDatesSection: React.FC = () => {
  return (
    <section id="dates" className="py-20 sm:py-28">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Key <span className="gradient-text">Dates</span></h2>
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
            {dates.map((item, index) => (
                <div key={index} className="bg-white/50 backdrop-blur-md p-6 rounded-xl border border-white/40 shadow-lg">
                    <p className="text-red-500 font-bold text-lg">{item.date}</p>
                    <h3 className="text-xl font-bold text-gray-800 mt-2 mb-2">{item.event}</h3>
                    <p className="text-gray-700">{item.description}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default KeyDatesSection;
