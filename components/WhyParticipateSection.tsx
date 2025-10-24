import React from 'react';
import { RecognitionIcon, PublicationIcon, NetworkIcon, VisibilityIcon } from '../constants';

const benefits = [
  {
    icon: <RecognitionIcon />,
    title: 'Industry Recognition',
    description: 'Gain national recognition as a leader in AI innovation. Winners will be celebrated as part of the prestigious Elevate AI 100 list.',
  },
  {
    icon: <PublicationIcon />,
    title: 'Extensive Media Coverage',
    description: 'Be featured in exclusive interviews, case studies, and articles across our media partners, reaching a wide audience of industry peers and decision-makers.',
  },
  {
    icon: <NetworkIcon />,
    title: 'Peer Networking',
    description: 'Connect with an elite group of fellow AI pioneers, technology leaders, and industry experts at our exclusive awards gala and networking events.',
  },
  {
    icon: <VisibilityIcon />,
    title: 'Enhanced Brand Visibility',
    // FIX: Corrected typo in "organization's".
    description: 'Leverage the Elevate AI 100 brand to enhance your corporate reputation, attract top talent, and showcase your organization\'s commitment to innovation.',
  },
];

const WhyParticipateSection: React.FC = () => {
  return (
    <section id="benefits" className="py-20 sm:py-28 bg-white/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why <span className="gradient-text">Participate?</span></h2>
          <p className="text-lg text-gray-700">
            Being recognized as an Elevate AI 100 honoree offers more than just an award. It's an opportunity to amplify your success and connect with the best in the industry.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-md transition-transform duration-300 hover:-translate-y-2">
              <div className="flex justify-center items-center h-24 text-red-500">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mt-4 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyParticipateSection;