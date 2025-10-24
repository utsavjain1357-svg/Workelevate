import React from 'react';
import type { Vertical } from '../types';
import { CheckIcon } from '../constants';
import {
  EnterpriseAutomationIcon,
  CustomerExperienceIcon,
  BusinessGrowthIcon,
  ItOperationsIcon,
  WorkforceEngagementIcon,
  SupplyChainIcon,
  DataAnalyticsIcon,
  CybersecurityIcon,
  CollaborationToolsIcon,
  ChangemakerIcon,
} from '../constants';

const iconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  'enterprise-automation': EnterpriseAutomationIcon,
  'customer-experience': CustomerExperienceIcon,
  'business-growth': BusinessGrowthIcon,
  'it-operations': ItOperationsIcon,
  'workforce-engagement': WorkforceEngagementIcon,
  'supply-chain': SupplyChainIcon,
  'data-analytics': DataAnalyticsIcon,
  'cybersecurity': CybersecurityIcon,
  'collaboration-tools': CollaborationToolsIcon,
  'changemaker': ChangemakerIcon,
};


interface VerticalDetailPageProps {
  vertical: Vertical;
  onBack: () => void;
  onNominateClick: () => void;
}

const VerticalDetailPage: React.FC<VerticalDetailPageProps> = ({ vertical, onBack, onNominateClick }) => {
  const IconComponent = iconMap[vertical.slug];

  return (
    <div className="py-28 sm:py-32">
      <div className="container mx-auto px-6">
        <button onClick={onBack} className="mb-8 text-red-500 font-semibold hover:text-red-700 transition-colors flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Back to all verticals
        </button>

        <div className="bg-white/60 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-xl border border-white/40">
          <div className="flex flex-col sm:flex-row items-start gap-6 mb-10">
            <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-[#FF3B5C] to-[#A95CFF] text-white rounded-xl flex items-center justify-center shadow-lg">
              {IconComponent && <IconComponent className="w-10 h-10" />}
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a2e]">{vertical.title}</h1>
              <p className="mt-2 text-lg text-gray-700">{vertical.detailPage.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-red-200 pb-2">Who Should Enter?</h2>
              <p className="text-gray-700 leading-relaxed">{vertical.detailPage.whoShouldEnter}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-red-200 pb-2">Key Focus Areas</h2>
              <ul className="space-y-3">
                {vertical.detailPage.keyFocusAreas.map((area, index) => (
                  <li key={index} className="flex items-start">
                    <CheckIcon />
                    <span className="ml-3 text-gray-700">{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center">
            <button
              onClick={onNominateClick}
              className="px-8 py-4 bg-gradient-to-r from-[#FF3B5C] to-[#A95CFF] text-white font-bold rounded-full shadow-lg transform transition-transform duration-300 hover:scale-105"
            >
              Nominate for this Award
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerticalDetailPage;