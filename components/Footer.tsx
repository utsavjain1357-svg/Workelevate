import React from 'react';
import { LogoIcon, LinkedinIcon, TwitterIcon, YoutubeIcon } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent border-t border-gray-300/80">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div>
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
              <LogoIcon />
              <span className="text-2xl font-bold text-[#1a1a2e]">Workelevate</span>
            </div>
            <p className="text-gray-600">&copy; {new Date().getFullYear()} Workelevate. All rights reserved.</p>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-600 hover:text-red-500 transition-colors"><LinkedinIcon /></a>
              <a href="#" className="text-gray-600 hover:text-red-500 transition-colors"><TwitterIcon /></a>
              <a href="#" className="text-gray-600 hover:text-red-500 transition-colors"><YoutubeIcon /></a>
            </div>
            <a href="mailto:events@workelevate.ai" className="text-red-500 hover:text-red-700 transition-colors">
              Reach out: events@workelevate.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;