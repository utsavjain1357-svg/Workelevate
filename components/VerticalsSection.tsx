import React from 'react';
import { verticals } from '../data/verticals';
import type { Vertical } from '../types';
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

interface VerticalCardProps {
  vertical: Vertical;
  index: number;
  onSelect: (vertical: Vertical) => void;
}

const VerticalCard: React.FC<VerticalCardProps> = ({ vertical, index, onSelect }) => {
  const IconComponent = iconMap[vertical.slug];

  return (
    <button
      onClick={() => onSelect(vertical)}
      className="relative overflow-hidden bg-white/30 backdrop-blur-md border border-white/40 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:border-white/60 hover:-translate-y-2 text-left w-full group"
    >
      <div className="absolute top-4 right-4 text-8xl font-black text-gray-900/5 -z-10 transition-transform duration-300 group-hover:scale-110">
        {String(index + 1).padStart(2, '0')}
      </div>
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#FF3B5C] to-[#A95CFF] text-white rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-md">
            {IconComponent && <IconComponent className="w-8 h-8" />}
          </div>
          <h3 className="text-xl font-bold text-[#1a1a2e] flex-1">{vertical.title}</h3>
        </div>
        {/* FIX: Use mainPageDescription for the card view, as it's more concise. */}
        <p className="text-gray-700 leading-relaxed min-h-[100px]">{vertical.mainPageDescription}</p>
      </div>
    </button>
  );
};

const VerticalsSection: React.FC<{ onVerticalSelect: (vertical: Vertical) => void }> = ({ onVerticalSelect }) => {
  return (
    <section id="verticals" className="py-20 sm:py-28">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">Award <span className="gradient-text">Verticals</span></h2>
          <p className="text-lg text-gray-700">
            The Elevate AI 100 awards recognize excellence across a wide spectrum of AI applications. Explore our 10 categories to find where your innovation fits best.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {verticals.map((vertical, index) => (
            <VerticalCard key={vertical.slug} vertical={vertical} index={index} onSelect={onVerticalSelect} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VerticalsSection;