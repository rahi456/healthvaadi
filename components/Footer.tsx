import React from 'react';
import { Leaf, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../contexts/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="bg-hv-forest text-hv-cream pt-20 pb-10 rounded-t-[3rem] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-hv-sage" />
              <span className="font-serif text-2xl font-bold">HEALTHVADI</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('footer.brandDescription')}
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="https://www.instagram.com/healthvadi?igsh=MTM1aTZiM21lenkyMg==" target="_blank" rel="noopener noreferrer" className="bg-hv-forest border border-hv-sage p-2 rounded-full hover:bg-hv-sage transition-colors"><Instagram size={18} /></a>
              <a href="https://x.com/Healthvadi" target="_blank" rel="noopener noreferrer" className="bg-hv-forest border border-hv-sage p-2 rounded-full hover:bg-hv-sage transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl mb-6 text-hv-sage">{t('footer.explore')}</h3>
            <ul className="space-y-3">
              <li><Link to="/philosophy" className="text-gray-300 hover:text-hv-leaf transition-colors">{t('footer.philosophy')}</Link></li>
              <li><Link to="/system" className="text-gray-300 hover:text-hv-leaf transition-colors">{t('footer.system')}</Link></li>
              <li><Link to="/programs" className="text-gray-300 hover:text-hv-leaf transition-colors">{t('footer.programs')}</Link></li>
              <li><Link to="/centre" className="text-gray-300 hover:text-hv-leaf transition-colors">{t('footer.centre')}</Link></li>
              <li><Link to="/join" className="text-gray-300 hover:text-hv-leaf transition-colors">{t('footer.join')}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl mb-6 text-hv-sage">{t('footer.contact')}</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-hv-copper mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">A-84, Sector 57, Noida,<br/>Uttar Pradesh, 201301</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-hv-copper flex-shrink-0" />
                <span className="text-gray-300 text-sm">+91 7065111888</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-hv-copper flex-shrink-0" />
                <span className="text-gray-300 text-sm">Info@healthvadi.com</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-serif text-xl mb-6 text-hv-sage">{t('footer.legal')}</h3>
            <ul className="space-y-3">
              <li><Link to="/privacy-policy" className="text-gray-300 hover:text-hv-leaf transition-colors text-sm">{t('footer.privacyPolicy')}</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-hv-leaf transition-colors text-sm">{t('footer.termsConditions')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-hv-leaf transition-colors text-sm">{t('footer.refundPolicy')}</a></li>
              <li><a href="#" className="text-gray-300 hover:text-hv-leaf transition-colors text-sm">{t('footer.disclaimer')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-hv-sage/30 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Sudarshan Holistic Wellness Pvt Ltd. All rights reserved.</p>
          <p className="mt-2 md:mt-0">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};