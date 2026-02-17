
import React, { useState, useEffect } from 'react';
import { SECTIONS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = SECTIONS.map(s => document.getElementById(s.id));
      const current = sections.find(section => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top >= -100 && rect.top <= 200;
      });
      
      if (current) setActiveSection(current.id);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="text-2xl font-bold tracking-tighter serif cursor-pointer hover:opacity-70 transition-opacity"
          onClick={() => scrollToSection('home')}
        >
          A<span className="text-amber-700">&</span>E
        </div>
        
        <ul className="hidden md:flex space-x-8">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => scrollToSection(section.id)}
                className={`text-sm font-medium tracking-wide transition-colors uppercase ${
                  activeSection === section.id 
                    ? 'text-amber-700 underline underline-offset-8' 
                    : isScrolled ? 'text-zinc-600 hover:text-amber-700' : 'text-zinc-800 hover:text-amber-700'
                }`}
              >
                {section.label}
              </button>
            </li>
          ))}
        </ul>

        <button 
          onClick={() => scrollToSection('contact')}
          className="bg-amber-900 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-amber-800 transition-colors"
        >
          Order Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
