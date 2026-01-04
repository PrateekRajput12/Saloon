# Premium Men's Salon Website

A premium, modern men's salon website built with React.js, Tailwind CSS, and Framer Motion. Designed to attract customers and increase WhatsApp appointment bookings.

## 🚀 Features

- **Premium Design**: Masculine luxury color palette with gold/copper accents
- **Fully Responsive**: Works seamlessly on mobile, tablet, and desktop
- **Smooth Animations**: Professional animations using Framer Motion
- **WhatsApp Integration**: Direct booking via WhatsApp with pre-filled messages
- **8 Complete Pages**: Home, About, Services, Appointment, Gallery, Testimonials, Offers, Contact
- **SEO Optimized**: Meta tags and clean structure
- **No Backend Required**: All client-side functionality

## 📋 Pages

1. **Home** - Hero section, service highlights, why choose us, testimonials preview
2. **About** - Brand story, team profiles, hygiene standards
3. **Services** - Service categories with pricing and booking buttons
4. **Appointment** - Booking form that redirects to WhatsApp
5. **Gallery** - Image gallery with category filters and lightbox
6. **Testimonials** - Client reviews with star ratings
7. **Offers** - Current offers and membership plans
8. **Contact** - Contact form, Google Maps, contact information

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **EmailJS** - Contact form handling (optional)
- **React Icons** - Icon library
- **Vite** - Build tool

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure WhatsApp Number:**
   - Open `src/utils/whatsapp.js`
   - Replace `whatsappNumber` with your actual WhatsApp number (format: country code + number, e.g., '919876543210')

3. **Configure EmailJS (Optional):**
   - Open `src/pages/Contact.jsx`
   - Replace EmailJS credentials:
     - `YOUR_SERVICE_ID`
     - `YOUR_TEMPLATE_ID`
     - `YOUR_PUBLIC_KEY`
   - Or leave as is to use WhatsApp fallback

4. **Update Contact Information:**
   - Update address, phone, email in `src/components/Footer.jsx`
   - Update contact info in `src/pages/Contact.jsx`
   - Update Google Maps embed URL in `src/pages/Contact.jsx`

5. **Run development server:**
   ```bash
   npm run dev
   ```

6. **Build for production:**
   ```bash
   npm run build
   ```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- `matte-black`: #1a1a1a
- `charcoal`: #2d2d2d
- `dark-brown`: #3d2817
- `gold`: #d4af37
- `copper`: #b87333

### Fonts
Fonts are loaded from Google Fonts in `index.html`. Customize in `tailwind.config.js`:
- Headings: Bebas Neue, Oswald, Montserrat
- Body: Inter, Poppins

### Images
Replace placeholder images (Unsplash URLs) with your own:
- Update image URLs in gallery, about page, etc.
- Use Cloudinary or similar service for image hosting

## 📱 WhatsApp Integration

The website includes:
- Floating WhatsApp button on all pages
- Pre-filled booking messages
- Direct WhatsApp links from service pages
- Appointment form redirects to WhatsApp

## 🔧 Configuration

### WhatsApp Number Format
Use international format without + or spaces:
- India: `919876543210`
- US: `1234567890`

### Google Maps
Replace the embed URL in `Contact.jsx` with your salon's location.

## 📄 License

This project is open source and available for commercial use.

## 🤝 Support

For questions or support, contact via WhatsApp or email.

---

Built with ❤️ for premium men's grooming

