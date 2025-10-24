import React from 'react';
import { AiTransformationIcon } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white/50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About The <span className="gradient-text">Awards</span></h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              The Elevate AI 100 is a prestigious awards program designed to honor and celebrate the top 100 Chief Information Officers (CIOs), Chief Technology Officers (CTOs), and organizations across India who are at the forefront of leveraging Artificial Intelligence to drive meaningful business transformation.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our mission is to spotlight the visionaries and trailblazers who are not just adopting AI, but are integrating it into the very fabric of their operations to foster innovation, efficiency, and growth. This is more than an award; it's a testament to the ingenuity shaping the future of work in India.
            </p>
          </div>
          <div className="flex justify-center items-center">
            <AiTransformationIcon className="w-64 h-64 md:w-80 md:h-80 text-red-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;