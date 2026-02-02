import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/80 dark:bg-[#0e0e12]/90 backdrop-blur-xl shadow-sm border-b border-gold/10 dark:border-gold/20 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gold to-[#b8962d] rounded-xl flex items-center justify-center font-serif font-bold text-white text-lg shadow-lg shadow-gold/20">
              V
            </div>
            <span className="text-lg font-serif font-semibold text-[#1a1a2e] dark:text-cream tracking-wide hidden sm:block">
              Veronika Hordieieva
            </span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <nav className="flex items-center gap-1">
              {['home', 'projects', 'skills', 'about', 'contact'].map((section) => (
                <button 
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="px-4 py-2 text-[#1a1a2e]/70 dark:text-cream/70 hover:text-gold dark:hover:text-gold transition-colors rounded-lg text-sm font-medium"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </nav>

            {/* Theme toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2.5 ml-2 rounded-xl bg-[#1a1a2e]/5 dark:bg-cream/5 hover:bg-gold/10 dark:hover:bg-gold/10 transition-all"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={18} className="text-gold" /> : <Moon size={18} className="text-[#1a1a2e]/70" />}
            </button>

            <a 
              href="mailto:vhordieieva@gmail.com"
              className="ml-3 px-5 py-2.5 bg-gradient-to-r from-gold to-[#b8962d] text-white font-medium rounded-xl shadow-lg shadow-gold/20 hover:shadow-gold/40 hover:scale-105 transition-all text-sm"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-[#1a1a2e]/5 dark:bg-cream/5"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={18} className="text-gold" /> : <Moon size={18} />}
            </button>
            <button 
              onClick={toggleMenu}
              className="p-2 rounded-xl bg-[#1a1a2e]/5 dark:bg-cream/5 text-[#1a1a2e] dark:text-cream"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-[#0e0e12]/95 backdrop-blur-xl border-b border-gold/10 dark:border-gold/20 py-4 animate-fadeIn">
          <nav className="container mx-auto px-4 flex flex-col gap-1">
            {['home', 'projects', 'skills', 'about', 'contact'].map((section) => (
              <button 
                key={section}
                onClick={() => scrollToSection(section)}
                className="py-3 px-4 text-[#1a1a2e] dark:text-cream hover:text-gold dark:hover:text-gold hover:bg-gold/5 rounded-xl transition-all text-left font-medium"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
            <a 
              href="mailto:vhordieieva@gmail.com"
              className="mt-2 py-3 px-4 bg-gradient-to-r from-gold to-[#b8962d] text-white font-medium rounded-xl text-center"
            >
              Hire Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
