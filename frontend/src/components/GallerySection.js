import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const GallerySection = () => {
  const { t } = useLanguage();

  const images = [
    {
      url: 'https://customer-assets.emergentagent.com/job_asmaraloka-retreat/artifacts/f5fd2vmx_a1.png',
      alt: 'Menu - Asmara Membara'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_asmaraloka-retreat/artifacts/99204dap_a2.png',
      alt: 'Rice Bowl Menu'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_asmaraloka-retreat/artifacts/w9tx3cq5_a3.png',
      alt: 'Romantic Dinner'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_asmaraloka-retreat/artifacts/2h15tm01_a4.png',
      alt: 'Cinta & Sita Area'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_asmaraloka-retreat/artifacts/y8pq6z1j_a5.png',
      alt: 'Indonesian Food Menu'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#2d5016' }}>
              {t.gallery.title}
            </h2>
            <p className="text-xl text-amber-700 font-medium">{t.gallery.subtitle}</p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div 
                key={index} 
                className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;