import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, Globe, ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { NavItem } from '../types';
import { useTranslation } from '../contexts/LanguageContext';

const navItems: NavItem[] = [
  { label: 'nav.home', path: '/' },
  { label: 'nav.philosophy', path: '/philosophy' },
  { label: 'nav.system', path: '/system' },
  { label: 'nav.programs', path: '/programs' },
  { label: 'nav.centre', path: '/centre' },
  { label: 'nav.join', path: '/join' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isLanguageDropdownOpen) {
        const target = event.target as Element;
        if (!target.closest('.language-dropdown')) {
          setIsLanguageDropdownOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isLanguageDropdownOpen]);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 animate-slide-down ${
        scrolled ? 'bg-hv-forest/95 backdrop-blur-md shadow-lg py-3' : 'bg-hv-sand/90 backdrop-blur-sm py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2 group">
            <img 
              src="/images/logo1.png" 
              alt="Healthvadi Logo" 
              className="w-[170px] object-contain"
            />
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-base font-bold tracking-wider transition-all duration-300 hover:-translate-y-0.5 ${
                    isActive
                      ? scrolled 
                        ? 'text-yellow-400 border-b-2 border-yellow-400 font-black bg-hv-forest/20 px-2 py-1 rounded'
                        : 'text-hv-forest border-b-2 border-hv-forest font-black bg-yellow-400/20 px-2 py-1 rounded'
                      : scrolled ? 'text-white hover:text-yellow-400 hover:font-black font-bold' : 'text-hv-forest hover:text-hv-forest hover:bg-hv-forest/10 hover:px-3 hover:py-1 hover:rounded font-bold'
                  }`
                }
              >
                {t(item.label)}
              </NavLink>
            ))}

            {/* Phone and WhatsApp Options */}
            <div className="flex items-center space-x-2 ml-4">
              <a
                href="tel:+917065111888"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg font-medium transition-all ${
                  scrolled 
                    ? 'text-hv-cream hover:text-yellow-400 hover:bg-hv-forest/20' 
                    : 'text-hv-forest hover:text-hv-forest hover:bg-hv-forest/10'
                }`}
                title="Call Us"
              >
                <Phone size={18} />
                <span className="hidden sm:inline text-sm">+91 7065111888</span>
              </a>
              
              <a
                href="https://wa.me/917065111888"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg font-medium transition-all ${
                  scrolled 
                    ? 'text-hv-cream hover:text-green-400 hover:bg-hv-forest/20' 
                    : 'text-green-600 hover:text-green-700 hover:bg-green-50'
                }`}
                title="WhatsApp Us"
              >
                <MessageCircle size={18} />
                <span className="hidden sm:inline text-sm">WhatsApp</span>
              </a>
            </div>

            {/* Language Dropdown */}
            <div className="relative language-dropdown">
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg font-medium transition-all ${
                  scrolled 
                    ? 'text-hv-cream hover:text-yellow-400 hover:bg-hv-forest/20' 
                    : 'text-hv-forest hover:text-hv-forest hover:bg-hv-forest/10'
                }`}
              >
                <Globe size={18} />
                <span className="text-sm">{language === 'en' ? 'EN' : 'हिं'}</span>
                <ChevronDown size={14} className={`transition-transform ${isLanguageDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isLanguageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <button
                    onClick={() => {
                      setLanguage('en');
                      setIsLanguageDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-hv-sage/10 transition-colors ${
                      language === 'en' ? 'bg-hv-sage/20 text-hv-forest font-medium' : 'text-gray-700'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('hi');
                      setIsLanguageDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-hv-sage/10 transition-colors ${
                      language === 'hi' ? 'bg-hv-sage/20 text-hv-forest font-medium' : 'text-gray-700'
                    }`}
                  >
                    हिंदी
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-hv-cream' : 'text-hv-forest'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-hv-forest/98 z-40 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-center items-center space-y-8 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '0' }}
      >
        <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-hv-cream">
           <X size={32} />
        </button>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="text-2xl font-serif text-hv-cream hover:text-hv-sage transition-colors"
          >
            {t(item.label)}
          </NavLink>
        ))}
        
        {/* Mobile Phone and WhatsApp Options */}
        <div className="flex flex-col space-y-4 pt-4 border-t border-hv-cream/20">
          <a
            href="tel:+917065111888"
            className="flex items-center justify-center space-x-2 text-hv-cream hover:text-yellow-400 transition-colors"
          >
            <Phone size={20} />
            <span className="text-lg">+91 7065111888</span>
          </a>
          
          <a
            href="https://wa.me/917065111888"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 text-hv-cream hover:text-green-400 transition-colors"
          >
            <MessageCircle size={20} />
            <span className="text-lg">WhatsApp</span>
          </a>
        </div>
      </div>
    </nav>
  );
};