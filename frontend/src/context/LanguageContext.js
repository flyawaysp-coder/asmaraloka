import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      villa: 'Villa',
      restaurant: 'Restaurant',
      gallery: 'Gallery',
      contact: 'Contact'
    },
    hero: {
      title: 'Experience Serenity at Asmaraloka',
      subtitle: 'Nature-inspired luxury in the highlands of East Java',
      bookNow: 'Book Now',
      whatsapp: 'Contact via WhatsApp'
    },
    about: {
      title: 'About Asmaraloka Villa & Resto',
      subtitle: 'Your Mountain Retreat',
      desc1: 'Nestled in the peaceful highlands of Trawas East Java, Asmaraloka Villa & Resto offers a perfect escape from the everyday. Our villa and restaurant combine natural beauty with warm hospitality to create unforgettable moments.',
      desc2: 'Whether you seek a romantic getaway, a family retreat, or a place to celebrate special moments, Asmaraloka provides the tranquility and comfort you deserve.',
      values: {
        comfort: 'Comfort',
        hospitality: 'Hospitality',
        authenticity: 'Authenticity',
        harmony: 'Harmony with Nature'
      }
    },
    villa: {
      title: 'Villa Accommodations',
      subtitle: 'Your Private Mountain Sanctuary',
      desc: 'Our villa offers a peaceful retreat with stunning mountain views, perfect for romantic stays, family getaways, and intimate gatherings. Each room is designed with comfort and privacy in mind.',
      features: {
        rooms: 'Private Rooms',
        view: 'Scenic Mountain Views',
        peaceful: 'Peaceful Environment',
        ideal: 'Ideal for Couples & Families'
      }
    },
    restaurant: {
      title: 'Restaurant',
      subtitle: 'Authentic Indonesian Cuisine',
      desc: 'Savor delicious local and Indonesian-inspired dishes while enjoying breathtaking mountain views. Our restaurant is perfect for romantic dinners, family meals, and special celebrations.',
      viewMenu: 'View Full Menu',
      packages: 'Romantic Dinner Packages'
    },
    menu: {
      title: 'Our Menu',
      categories: {
        appetizers: 'Asmara Membara',
        dimsum: 'Ku Cinta Kau & Dia',
        ricebowl: 'Rice Bowl',
        fastfood: 'Fast Food',
        indonesian: 'Indonesian Food',
        pribumi: 'Asmara Pribumi',
        rindu: 'Rindu Penyét',
        drinks_coffee: 'Coffee Based',
        drinks_milk: 'Milk Based',
        drinks_tea: 'Tea Based',
        packages: 'Romantic Packages'
      }
    },
    gallery: {
      title: 'Gallery',
      subtitle: 'Moments at Asmaraloka'
    },
    contact: {
      title: 'Visit Us',
      subtitle: 'Get in Touch',
      address: 'Address',
      addressText: 'Kemendung, Penanggungan, Trawas, Mojokerto Regency, East Java 61375',
      phone: 'Phone',
      form: {
        title: 'Send Us a Message',
        name: 'Your Name',
        email: 'Email Address',
        message: 'Your Message',
        submit: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Failed to send message. Please try again.'
      }
    },
    footer: {
      description: 'Experience tranquility and comfort in the heart of nature.',
      quickLinks: 'Quick Links',
      contactInfo: 'Contact Information',
      rights: 'All rights reserved.'
    }
  },
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      villa: 'Villa',
      restaurant: 'Restoran',
      gallery: 'Galeri',
      contact: 'Kontak'
    },
    hero: {
      title: 'Rasakan Ketenangan di Asmaraloka',
      subtitle: 'Kemewahan terinspirasi alam di dataran tinggi Jawa Timur',
      bookNow: 'Pesan Sekarang',
      whatsapp: 'Hubungi via WhatsApp'
    },
    about: {
      title: 'Tentang Asmaraloka Villa & Resto',
      subtitle: 'Tempat Peristirahatan Anda di Pegunungan',
      desc1: 'Terletak di dataran tinggi yang damai di Trawas Jawa Timur, Asmaraloka Villa & Resto menawarkan pelarian sempurna dari kesibukan sehari-hari. Villa dan restoran kami menggabungkan keindahan alam dengan keramahan hangat untuk menciptakan momen yang tak terlupakan.',
      desc2: 'Baik Anda mencari liburan romantis, retret keluarga, atau tempat untuk merayakan momen spesial, Asmaraloka menyediakan ketenangan dan kenyamanan yang Anda layak dapatkan.',
      values: {
        comfort: 'Kenyamanan',
        hospitality: 'Keramahan',
        authenticity: 'Keaslian',
        harmony: 'Harmoni dengan Alam'
      }
    },
    villa: {
      title: 'Akomodasi Villa',
      subtitle: 'Tempat Perlindungan Pribadi Anda di Pegunungan',
      desc: 'Villa kami menawarkan tempat peristirahatan yang damai dengan pemandangan gunung yang menakjubkan, sempurna untuk menginap romantis, liburan keluarga, dan pertemuan intim. Setiap kamar dirancang dengan kenyamanan dan privasi sebagai prioritas.',
      features: {
        rooms: 'Kamar Pribadi',
        view: 'Pemandangan Gunung',
        peaceful: 'Lingkungan Tenang',
        ideal: 'Ideal untuk Pasangan & Keluarga'
      }
    },
    restaurant: {
      title: 'Restoran',
      subtitle: 'Masakan Indonesia Otentik',
      desc: 'Nikmati hidangan lokal dan terinspirasi Indonesia yang lezat sambil menikmati pemandangan gunung yang menakjubkan. Restoran kami sempurna untuk makan malam romantis, makan keluarga, dan perayaan khusus.',
      viewMenu: 'Lihat Menu Lengkap',
      packages: 'Paket Makan Malam Romantis'
    },
    menu: {
      title: 'Menu Kami',
      categories: {
        appetizers: 'Asmara Membara',
        dimsum: 'Ku Cinta Kau & Dia',
        ricebowl: 'Rice Bowl',
        fastfood: 'Fast Food',
        indonesian: 'Makanan Indonesia',
        pribumi: 'Asmara Pribumi',
        rindu: 'Rindu Penyét',
        drinks_coffee: 'Berbasis Kopi',
        drinks_milk: 'Berbasis Susu',
        drinks_tea: 'Berbasis Teh',
        packages: 'Paket Romantis'
      }
    },
    gallery: {
      title: 'Galeri',
      subtitle: 'Momen di Asmaraloka'
    },
    contact: {
      title: 'Kunjungi Kami',
      subtitle: 'Hubungi Kami',
      address: 'Alamat',
      addressText: 'Kemendung, Penanggungan, Trawas, Kabupaten Mojokerto, Jawa Timur 61375',
      phone: 'Telepon',
      form: {
        title: 'Kirim Pesan',
        name: 'Nama Anda',
        email: 'Alamat Email',
        message: 'Pesan Anda',
        submit: 'Kirim Pesan',
        sending: 'Mengirim...',
        success: 'Pesan berhasil dikirim!',
        error: 'Gagal mengirim pesan. Silakan coba lagi.'
      }
    },
    footer: {
      description: 'Rasakan ketenangan dan kenyamanan di jantung alam.',
      quickLinks: 'Tautan Cepat',
      contactInfo: 'Informasi Kontak',
      rights: 'Hak cipta dilindungi.'
    }
  }
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'id' : 'en');
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};