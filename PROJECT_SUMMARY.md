# Asmaraloka Villa & Resto - Website Project

## 🎉 Project Complete

A modern, elegant, and fully functional bilingual website for Asmaraloka Villa & Resto, a premium villa and restaurant destination in the highlands of East Java.

---

## ✨ Features Implemented

### Frontend Features
- **Bilingual Support (EN/ID)**: Language switcher with React Context
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile
- **Modern UI Components**: Using Shadcn UI library
- **Smooth Navigation**: Sticky header with smooth scrolling
- **Hero Section**: Stunning mountain background with elegant gradient overlay
- **Interactive Menu**: Accordion-style menu with 7+ categories
- **Gallery Section**: Showcasing villa and restaurant images
- **Contact Form**: Fully functional with real-time validation
- **WhatsApp Integration**: Sticky floating button + CTA buttons
- **Toast Notifications**: User-friendly success/error messages

### Backend Features
- **FastAPI Server**: RESTful API with async support
- **MongoDB Integration**: Contact form submissions saved to database
- **CORS Enabled**: Secure cross-origin requests
- **Contact Management**: 
  - POST `/api/contact` - Submit contact form
  - GET `/api/contact` - Retrieve all submissions (admin)

---

## 📁 Project Structure

```
/app
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js              # Navigation with language switcher
│   │   │   ├── HeroSection.js         # Hero with mountain background
│   │   │   ├── AboutSection.js        # About villa & resto
│   │   │   ├── VillaSection.js        # Villa accommodations
│   │   │   ├── RestaurantSection.js   # Menu & packages
│   │   │   ├── GallerySection.js      # Image gallery
│   │   │   ├── ContactSection.js      # Contact form & map
│   │   │   ├── Footer.js              # Footer with links
│   │   │   └── WhatsAppButton.js      # Floating WhatsApp button
│   │   ├── context/
│   │   │   └── LanguageContext.js     # i18n translations
│   │   └── data/
│   │       └── menuData.js            # Restaurant menu data
│   └── package.json
│
└── backend/
    ├── server.py                      # FastAPI application
    └── requirements.txt
```

---

## 🎨 Design Features

### Color Palette
- **Primary Green**: #2d5016 (Earth tone)
- **Accent Amber**: #c2932f (Gold accent)
- **Background**: White & light green gradients
- **Typography**: Playfair Display (headings) + Inter (body)

### Key Design Elements
- Clean, modern serif for elegance
- Earth tones matching nature theme
- Generous whitespace for luxury feel
- Smooth transitions and hover effects
- Glass-morphism effects with backdrop blur

---

## 🍽️ Restaurant Menu

### Complete Menu Categories:
1. **Asmara Membara** (Appetizers) - 9 items
2. **Ku Cinta Kau & Dia** (Dim Sum) - 10 items
3. **Rice Bowl** - 4 premium dishes (Rp 30.000)
4. **Fast Food** - 6 items
5. **Indonesian Food** - 11 traditional dishes
6. **Asmara Pribumi** - 2 specialty items
7. **Rindu Penyét** - 13 à la carte options

### Special Packages:
- **Romantic Dining**: Rp 388.000/couple
- **Day of Love**: Rp 588.000/couple

---

## 🔧 Technical Stack

### Frontend
- React 19
- Tailwind CSS
- Shadcn UI Components
- Axios for API calls
- Sonner for toast notifications
- Lucide React for icons

### Backend
- FastAPI (Python)
- Motor (Async MongoDB driver)
- Pydantic for data validation
- CORS middleware

### Database
- MongoDB (contact_messages collection)

---

## 🌐 API Endpoints

### Base URL: `${BACKEND_URL}/api`

#### Contact Form
```
POST /api/contact
Body: {
  name: string
  email: string
  message: string
}
Response: ContactMessage object with timestamp
```

```
GET /api/contact
Response: Array of all contact messages
```

---

## 📱 WhatsApp Integration

- **Phone Number**: 0823-3833-3960 (6282338333960)
- **Locations**:
  - Floating button (bottom-right, always visible)
  - Hero section "Book Now" button
  - Hero section "Contact via WhatsApp" button

---

## 🗺️ Location Information

**Address**: Kemendung, Penanggungan, Trawas, Mojokerto Regency, East Java 61375

**Google Maps**: Embedded iframe in contact section

---

## ✅ Testing Results

### Frontend Testing
✅ Hero section loads with mountain background
✅ Language switcher (EN ↔ ID) works perfectly
✅ All navigation links smooth scroll to sections
✅ Menu accordion expands/collapses correctly
✅ Gallery images display properly
✅ Contact form validates and submits
✅ WhatsApp button redirects correctly
✅ Responsive on mobile devices
✅ Mobile menu hamburger works

### Backend Testing
✅ Contact form saves to MongoDB
✅ Data retrieved successfully from database
✅ CORS configured properly
✅ Server running on port 8001

### Database Verification
✅ Contact message stored with:
  - Unique ID (UUID)
  - Name, email, message fields
  - ISO timestamp

---

## 🚀 Deployment Ready

The website is production-ready with:
- Environment variables configured
- Responsive design tested
- Database integration working
- All features functional
- Professional design standards met

---

## 🎯 Project Goals Achieved

✅ Modern, elegant website design
✅ Nature-inspired luxury aesthetic
✅ Bilingual support (English & Indonesian)
✅ Full menu display with pricing
✅ Contact form with database storage
✅ WhatsApp direct booking integration
✅ Mobile-responsive layout
✅ Professional gallery showcase
✅ SEO-friendly structure
✅ Fast loading performance

---

## 📝 Future Enhancement Possibilities

- Online reservation system
- Payment gateway integration
- Admin dashboard for contact messages
- Villa availability calendar
- Customer reviews section
- Blog for events and updates
- Email notification system
- Social media integration

---

**Built with ❤️ by Emergent AI**
