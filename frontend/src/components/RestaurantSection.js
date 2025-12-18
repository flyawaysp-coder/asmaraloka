import React, { useState } from 'react';
import { UtensilsCrossed, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { menuData, formatPrice } from '../data/menuData';

const RestaurantSection = () => {
  const { t } = useLanguage();
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [showFullMenu, setShowFullMenu] = useState(false);

  const categories = [
    { key: 'appetizers', title: t.menu.categories.appetizers, items: menuData.appetizers },
    { key: 'dimsum', title: t.menu.categories.dimsum, items: menuData.dimsum },
    { key: 'ricebowl', title: t.menu.categories.ricebowl, items: menuData.ricebowl },
    { key: 'fastfood', title: t.menu.categories.fastfood, items: menuData.fastfood },
    { key: 'indonesian', title: t.menu.categories.indonesian, items: menuData.indonesian },
    { key: 'pribumi', title: t.menu.categories.pribumi, items: menuData.pribumi },
    { key: 'rindu', title: t.menu.categories.rindu, items: menuData.rindu },
    { key: 'drinks_coffee', title: t.menu.categories.drinks_coffee, items: menuData.drinks_coffee },
    { key: 'drinks_milk', title: t.menu.categories.drinks_milk, items: menuData.drinks_milk },
    { key: 'drinks_tea', title: t.menu.categories.drinks_tea, items: menuData.drinks_tea },
  ];

  const toggleCategory = (key) => {
    setExpandedCategory(expandedCategory === key ? null : key);
  };

  return (
    <section id="restaurant" className="py-20 bg-gradient-to-b from-green-50/30 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#2d5016' }}>
              {t.restaurant.title}
            </h2>
            <p className="text-xl text-amber-700 font-medium mb-6">{t.restaurant.subtitle}</p>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {t.restaurant.desc}
            </p>
          </div>

          {/* Romantic Packages Section */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-8" style={{ color: '#2d5016' }}>
              {t.restaurant.packages}
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {menuData.packages.map((pkg, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
                  <div className="p-8 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-100 flex items-center justify-center">
                      <UtensilsCrossed className="w-10 h-10" style={{ color: '#c2932f' }} />
                    </div>
                    <h4 className="text-2xl font-bold mb-2" style={{ color: '#2d5016' }}>{pkg.name}</h4>
                    <p className="text-3xl font-bold text-amber-700 mb-2">{formatPrice(pkg.price)}</p>
                    <p className="text-sm text-gray-600 mb-4">/ {pkg.perCouple ? 'Couple' : 'Person'}</p>
                    <p className="text-gray-700">{pkg.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Menu Preview */}
          <div className="text-center mb-8">
            <button
              onClick={() => setShowFullMenu(!showFullMenu)}
              className="px-8 py-4 bg-green-800 text-white rounded-full font-semibold text-lg hover:bg-green-900 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center space-x-2"
            >
              <span>{showFullMenu ? 'Hide Menu' : t.restaurant.viewMenu}</span>
              {showFullMenu ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
          </div>

          {/* Full Menu with Accordion */}
          {showFullMenu && (
            <div className="space-y-4">
              {categories.map((category) => (
                <div key={category.key} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <button
                    onClick={() => toggleCategory(category.key)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-green-50 transition-colors"
                  >
                    <h4 className="text-xl font-bold" style={{ color: '#2d5016' }}>{category.title}</h4>
                    {expandedCategory === category.key ? 
                      <ChevronUp className="w-6 h-6" style={{ color: '#2d5016' }} /> : 
                      <ChevronDown className="w-6 h-6" style={{ color: '#2d5016' }} />
                    }
                  </button>
                  
                  {expandedCategory === category.key && (
                    <div className="px-6 pb-6 grid md:grid-cols-2 gap-4">
                      {category.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="flex-1">
                            <p className="font-medium text-gray-800">
                              {item.name}
                              {item.recommended && <span className="ml-2 text-xs text-amber-600 font-semibold">★ Recommended</span>}
                            </p>
                            {item.description && <p className="text-xs text-gray-600 mt-1">{item.description}</p>}
                          </div>
                          <span className="font-semibold text-amber-700 ml-4 whitespace-nowrap">{formatPrice(item.price)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RestaurantSection;