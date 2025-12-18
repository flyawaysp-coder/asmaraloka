import React from 'react';
import { Heart, Users, Leaf, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AboutSection = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Home, text: t.about.values.comfort },
    { icon: Heart, text: t.about.values.hospitality },
    { icon: Users, text: t.about.values.authenticity },
    { icon: Leaf, text: t.about.values.harmony }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-green-50/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#2d5016' }}>
              {t.about.title}
            </h2>
            <p className="text-xl text-amber-700 font-medium">{t.about.subtitle}</p>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                {t.about.desc1}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {t.about.desc2}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold mb-6" style={{ color: '#2d5016' }}>Our Values</h3>
              <div className="grid grid-cols-2 gap-6">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <div key={index} className="text-center space-y-3">
                      <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                        <Icon className="w-8 h-8" style={{ color: '#2d5016' }} />
                      </div>
                      <p className="text-sm font-medium text-gray-700">{value.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;