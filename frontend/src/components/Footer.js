import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-green-900 to-green-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Asmaraloka Villa & Resto</h3>
            <p className="text-green-100">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">{t.footer.quickLinks}</h4>
            <div className="space-y-2">
              <button onClick={() => scrollToSection('home')} className="block text-green-100 hover:text-white transition-colors">{t.nav.home}</button>
              <button onClick={() => scrollToSection('about')} className="block text-green-100 hover:text-white transition-colors">{t.nav.about}</button>
              <button onClick={() => scrollToSection('villa')} className="block text-green-100 hover:text-white transition-colors">{t.nav.villa}</button>
              <button onClick={() => scrollToSection('restaurant')} className="block text-green-100 hover:text-white transition-colors">{t.nav.restaurant}</button>
              <button onClick={() => scrollToSection('gallery')} className="block text-green-100 hover:text-white transition-colors">{t.nav.gallery}</button>
              <button onClick={() => scrollToSection('contact')} className="block text-green-100 hover:text-white transition-colors">{t.nav.contact}</button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">{t.footer.contactInfo}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <p className="text-green-100 text-sm">{t.contact.addressText}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <p className="text-green-100">0823-3833-3960</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-green-800 pt-8 text-center">
          <p className="text-green-200 text-sm">
            © {currentYear} Asmaraloka Villa & Resto. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;