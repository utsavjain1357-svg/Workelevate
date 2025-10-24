import React from 'react';

const steps = [
  {
    name: 'Nomination & Screening',
    description: 'All submitted nominations undergo an initial screening by our internal research team to ensure they meet the eligibility criteria and are complete.',
  },
  {
    name: 'Jury Evaluation',
    description: 'Shortlisted nominations are sent to our independent Grand Jury, composed of esteemed industry veterans, academics, and AI thought leaders.',
  },
  {
    name: 'Due Diligence',
    description: 'The jury scores are compiled. Top-scoring nominees may be contacted for further information or a brief virtual interview to verify claims and delve deeper into their projects.',
  },
  {
    name: 'Final Selection',
    description: 'The Grand Jury convenes for a final deliberation session to review the top contenders and select the final Elevate AI 100 honorees based on a comprehensive scoring framework.',
  },
];

const JudgingProcessSection: React.FC = () => {
  return (
    <section id="judging" className="py-20 sm:py-28">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Rigorous & Independent <span className="gradient-text">Judging Process</span></h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-x-8 gap-y-10">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#FF3B5C] to-[#D9304F] text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                {index + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.name}</h3>
                <p className="text-gray-700">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center p-6 bg-red-50/50 border border-red-200 rounded-lg max-w-3xl mx-auto">
          <p className="font-semibold text-gray-800">Our jury selection is based on impartiality and deep domain expertise. The judging process is confidential to ensure fairness and objectivity for all participants.</p>
        </div>
      </div>
    </section>
  );
};

export default JudgingProcessSection;