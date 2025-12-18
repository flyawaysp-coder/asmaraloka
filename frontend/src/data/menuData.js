export const menuData = {
  appetizers: [
    { name: 'Tahu Pok-pok', price: 15000 },
    { name: 'Tahu Petis', price: 15000 },
    { name: 'Tahu Gejrot', price: 15000 },
    { name: 'Banana Crispy', price: 20000 },
    { name: 'Chicken Wings', price: 25000, recommended: true },
    { name: 'Mendoan', price: 15000 },
    { name: 'Pisang Goreng', price: 20000 },
    { name: 'French Fries', price: 15000, recommended: true },
    { name: 'Donat', price: 20000 }
  ],
  dimsum: [
    { name: 'Siomay Ayam', price: 15000, recommended: true },
    { name: 'Siomay Jamur', price: 15000 },
    { name: 'Siomay Keju', price: 15000, recommended: true },
    { name: 'Siomay Cumi', price: 15000 },
    { name: 'Siomay Sosis', price: 15000 },
    { name: 'Siomay Kepiting', price: 15000 },
    { name: 'Siomay Pedas', price: 15000 },
    { name: 'Lumpia Nori', price: 15000 },
    { name: 'Bola Krebo (Udang Rambutan)', price: 15000 },
    { name: 'Pangsit Kepiting', price: 15000 }
  ],
  ricebowl: [
    { name: 'Chicken Sambal Matah', price: 30000, description: 'Experience the perfect blend of Balinese flavors with our Chicken Sambal Matah Rice Bowl' },
    { name: 'Chicken Teriyaki', price: 30000, description: 'Indulge in a delicious blend of savory and sweet with our Chicken Teriyaki Rice Bowl' },
    { name: 'Chicken Black Pepper', price: 30000, description: 'Get ready for a bold and flavorful experience with our Chicken Black Pepper Rice Bowl' },
    { name: 'Chicken Sweet & Sour', price: 30000, description: 'Craving something tangy, sweet, and savory?' }
  ],
  fastfood: [
    { name: 'Sop Ayam Klaten', price: 25000 },
    { name: 'Soto Penanggungan', price: 25000 },
    { name: 'Bakso Asmaraloka', price: 25000, recommended: true },
    { name: 'Ayam Crispy (Original/Geprek)', price: 25000 },
    { name: 'Sop Buntut', price: 55000 },
    { name: 'Tongseng Iga', price: 55000 }
  ],
  indonesian: [
    { name: 'Rawon Rindu', price: 30000 },
    { name: 'Nasi Goreng Asmaraloka', price: 20000 },
    { name: 'Nasi Goreng Gemez', price: 20000 },
    { name: 'Mie Godhog Trawas', price: 25000 },
    { name: 'Sop Buntut Bakar', price: 55000 },
    { name: 'Bebek Bakar', price: 35000 },
    { name: 'Bebek Kremes', price: 35000 },
    { name: 'Bebek Goreng', price: 35000 },
    { name: 'Dorang Dabu-dabu', price: 55000 },
    { name: 'Gurame Goreng/Bakar', price: 55000 },
    { name: 'Asem-asem Iga Bakar', price: 55000 }
  ],
  pribumi: [
    { name: 'Tahu Telor Trawas', price: 20000 },
    { name: 'Iga Penyét', price: 55000, recommended: true }
  ],
  rindu: [
    { name: 'Ayam', price: 15000 },
    { name: 'Bebek', price: 25000 },
    { name: 'Tahu Tempe', price: 5000 },
    { name: 'Telur', price: 5000 },
    { name: 'Terong', price: 5000 },
    { name: 'Ikan Asin', price: 10000 },
    { name: 'Ikan Mujaer', price: 15000 },
    { name: 'Dorang', price: 45000 },
    { name: 'Gurame', price: 40000 },
    { name: 'Udang', price: 35000 },
    { name: 'Nasi', price: 4000 },
    { name: 'Sambal (bawang, terasi, ijo, pencit)', price: 4000 },
    { name: 'Lalapan', price: 2000 }
  ],
  packages: [
    { 
      name: 'Romantic Dining', 
      price: 388000, 
      description: 'Set Menu & Table Decoration',
      perCouple: true
    },
    { 
      name: 'Day of Love', 
      price: 588000, 
      description: 'Set Menu & Table Decoration',
      perCouple: true
    }
  ]
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};