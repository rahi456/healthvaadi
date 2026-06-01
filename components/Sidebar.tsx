import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Philosophy', path: '/philosophy' },
  { label: 'The System', path: '/system' },
  { label: 'Programs & Services', path: '/programs' },
  { label: 'Join Healthvadi ID', path: '/join' },
  { label: 'Wellness Centre', path: '/centre' },
  { label: 'About Dr. Suresh Chavhanke', path: '#' },
  { label: 'Contact & Telemedicine', path: '#' },
  { label: 'Results & Stories', path: '#' },
  { label: 'FAQs', path: '#' },
  { label: 'Media & Press', path: '#' },
  { label: 'Legal & Trust', path: '#' },
];

export const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="bg-hv-sidebar text-hv-cream p-2 rounded-md shadow-lg"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 left-0 h-full bg-hv-sidebar z-40 w-72 transform transition-transform duration-300 ease-in-out flex flex-col overflow-y-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-8">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2 mb-10" onClick={() => setIsOpen(false)}>
            <div className="bg-hv-peach p-1.5 rounded-full text-hv-base">
               <Leaf size={16} fill="currentColor" />
            </div>
            <span className="font-serif text-xl font-bold tracking-wide text-hv-peach">
              HealthVadi™
            </span>
          </NavLink>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-4">
            {navItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-hv-peach ${
                    isActive ? 'text-hv-peach font-bold' : 'text-hv-cream'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom CTA */}
        <div className="mt-auto p-8">
           <NavLink 
             to="/join" 
             className="block w-full bg-hv-peach text-hv-base text-center py-3 rounded-full font-bold text-sm hover:bg-white transition-colors"
             onClick={() => setIsOpen(false)}
           >
             Join The Revolution
           </NavLink>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};