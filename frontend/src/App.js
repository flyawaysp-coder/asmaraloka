import React from 'react';
import './App.css';
import { LanguageProvider } from './context/LanguageContext';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import VillaSection from './components/VillaSection';
import RestaurantSection from './components/RestaurantSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <Header />
        <HeroSection />
        <AboutSection />
        <VillaSection />
        <RestaurantSection />
        <GallerySection />
        <ContactSection />
        <Footer />
        <WhatsAppButton />
        <Toaster />
      </div>
    </LanguageProvider>
  );
}

export default App;