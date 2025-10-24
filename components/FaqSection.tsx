import React, { useState } from 'react';
import type { FaqItem } from '../types';

const faqData: FaqItem[] = [
  {
    question: "Who is eligible to be nominated for the Elevate AI 100 awards?",
    answer: "Nominations are open to CIOs, CTOs, and organizations based in India that have demonstrated significant innovation and impact by implementing AI solutions in their workplace. Both self-nominations and third-party nominations are accepted."
  },
  {
    question: "What is the process for nomination?",
    answer: "To nominate, please fill out the official nomination form on our website. You will be required to provide details about the nominee, the specific AI project or initiative, and its impact on the organization."
  },
  {
    question: "Is there a fee for nomination?",
    answer: "No, there is no fee to submit a nomination for the Elevate AI 100 awards. Participation is completely free of charge to encourage wide participation."
  },
  {
    question: "How are the winners selected?",
    answer: "Winners are selected through a rigorous two-stage evaluation process conducted by an independent jury of esteemed industry experts, academics, and thought leaders. The criteria include innovation, impact, scalability, and leadership."
  },
  {
    question: "When and where will the awards ceremony take place?",
    answer: "The awards ceremony is scheduled for January 25, 2026. The venue and further details will be announced closer to the date. All finalists will be personally invited to attend the gala event."
  }
];

const FaqAccordionItem: React.FC<{ item: FaqItem; isOpen: boolean; onClick: () => void; }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-300">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-2 focus:outline-none"
      >
        <span className="text-lg font-medium text-gray-900">{item.question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-6 h-6 text-[#A95CFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="pb-5 px-2 text-gray-600">
          {item.answer}
        </p>
      </div>
    </div>
  );
};

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Frequently Asked <span className="gradient-text">Questions</span></h2>
        <div className="max-w-3xl mx-auto">
          {faqData.map((item, index) => (
            <FaqAccordionItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;