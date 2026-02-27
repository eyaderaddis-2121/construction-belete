import React, { useState, useEffect } from 'react';
import { Menu, X, Construction, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = ({ onPortalClick, onLogoClick, isDarkMode, toggleTheme }: { 
  onPortalClick: () => void, 
  onLogoClick: () => void,
  isDarkMode: boolean,
  toggleTheme: () => void
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? (isDarkMode ? 'bg-brand-dark/90 backdrop-blur-md shadow-md py-3' : 'bg-white shadow-md py-3') : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={onLogoClick}>
            <div className="bg-brand-orange p-2 rounded-lg">
              <Construction className="text-white w-6 h-6" />
            </div>
            <span className={`font-display font-bold text-xl tracking-tight ${scrolled ? (isDarkMode ? 'text-white' : 'text-brand-dark') : 'text-white'}`}>
              Belete <span className="text-brand-orange">Construction</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors hover:text-brand-orange ${scrolled ? (isDarkMode ? 'text-gray-300' : 'text-brand-dark') : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all ${scrolled ? (isDarkMode ? 'bg-white/10 text-brand-orange hover:bg-white/20' : 'bg-gray-100 text-brand-orange hover:bg-gray-200') : 'bg-white/10 text-white hover:bg-white/20'}`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={onPortalClick}
              className="bg-brand-blue text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30"
            >
              Portal
            </button>
            <a
              href="#contact"
              className="bg-brand-orange text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/30"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all ${scrolled ? (isDarkMode ? 'bg-white/10 text-brand-orange' : 'bg-gray-100 text-brand-orange') : 'bg-white/10 text-white'}`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? (isDarkMode ? 'text-white' : 'text-brand-dark') : 'text-white'} p-2`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t overflow-hidden ${isDarkMode ? 'bg-brand-dark border-white/10' : 'bg-white border-gray-100'}`}
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-4 text-base font-medium rounded-md ${isDarkMode ? 'text-gray-300 hover:text-brand-orange hover:bg-white/5' : 'text-brand-dark hover:text-brand-orange hover:bg-gray-50'}`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 space-y-2">
                <button
                  onClick={() => { setIsOpen(false); onPortalClick(); }}
                  className="block w-full text-center bg-brand-blue text-white px-6 py-3 rounded-xl font-semibold mb-2"
                >
                  Portal
                </button>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-brand-orange text-white px-6 py-3 rounded-xl font-semibold"
                >
                  Get a Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
