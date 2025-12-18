import React from 'react';
import { Bed, Mountain, Trees, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const VillaSection = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Bed, text: t.villa.features.rooms },
    { icon: Mountain, text: t.villa.features.view },
    { icon: Trees, text: t.villa.features.peaceful },
    { icon: Heart, text: t.villa.features.ideal }
  ];

  return (
    <section id="villa" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#2d5016' }}>
              {t.villa.title}
            </h2>
            <p className="text-xl text-amber-700 font-medium">{t.villa.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Description */}
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                {t.villa.desc}
              </p>
              
              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3 p-4 rounded-lg bg-green-50/50 hover:bg-green-50 transition-colors">
                      <Icon className="w-6 h-6 mt-1" style={{ color: '#2d5016' }} />
                      <span className="text-sm font-medium text-gray-700">{feature.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://customer-assets.emergentagent.com/job_asmaraloka-retreat/artifacts/v64e2pp0_2025-10-01.webp"
                  alt="Asmaraloka Villa Accommodations"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VillaSection;