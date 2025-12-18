import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold" style={{ color: '#2d5016' }}>
              Asmaraloka
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="nav-link">{t.nav.home}</button>
            <button onClick={() => scrollToSection('about')} className="nav-link">{t.nav.about}</button>
            <button onClick={() => scrollToSection('villa')} className="nav-link">{t.nav.villa}</button>
            <button onClick={() => scrollToSection('restaurant')} className="nav-link">{t.nav.restaurant}</button>
            <button onClick={() => scrollToSection('gallery')} className="nav-link">{t.nav.gallery}</button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">{t.nav.contact}</button>
          </nav>

          {/* Language Switcher & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-green-50 transition-colors"
              style={{ color: '#2d5016' }}
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </button>

            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ color: '#2d5016' }}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="mobile-nav-link">{t.nav.home}</button>
            <button onClick={() => scrollToSection('about')} className="mobile-nav-link">{t.nav.about}</button>
            <button onClick={() => scrollToSection('villa')} className="mobile-nav-link">{t.nav.villa}</button>
            <button onClick={() => scrollToSection('restaurant')} className="mobile-nav-link">{t.nav.restaurant}</button>
            <button onClick={() => scrollToSection('gallery')} className="mobile-nav-link">{t.nav.gallery}</button>
            <button onClick={() => scrollToSection('contact')} className="mobile-nav-link">{t.nav.contact}</button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;