import React, { useState, useEffect } from 'react';
import { LogoIcon } from '../constants';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Verticals', href: '#verticals' },
  { name: 'Benefits', href: '#benefits' },
  { name: 'Process', href: '#judging' },
  { name: 'Dates', href: '#dates' },
  { name: 'FAQ', href: '#faq' },
];

const Header: React.FC<{ onNominateClick: () => void }> = ({ onNominateClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-[#EAE6FF]/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <a href="#" className="flex items-center space-x-2">
            <LogoIcon />
            <span className="text-xl font-bold text-[#1a1a2e]">Elevate AI 100</span>
          </a>

          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-gray-700 hover:text-red-500 transition-colors">{link.name}</a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
             <button onClick={onNominateClick} className="hidden lg:block px-5 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-full hover:from-red-600 hover:to-red-700 transition-all">
                Nominate
             </button>
             <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-[#1a1a2e] focus:outline-none"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#EAE6FF]/95 rounded-b-lg ${isMenuOpen ? 'max-h-96 pt-4 pb-4' : 'max-h-0'}`}>
           <nav className="flex flex-col space-y-4 px-6">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-red-500 transition-colors py-2">{link.name}</a>
            ))}
             <button onClick={() => { onNominateClick(); setIsMenuOpen(false); }} className="w-full mt-4 px-5 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-lg hover:from-red-600 hover:to-red-700 transition-all">
                Nominate Now
             </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;