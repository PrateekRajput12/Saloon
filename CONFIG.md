# Configuration Guide

Quick reference for customizing the website.

## 🔧 Essential Configuration

### 1. WhatsApp Number
**File:** `src/utils/whatsapp.js`
```javascript
export const whatsappNumber = '919876543210' // Replace with your number
```
Format: Country code + number (no + or spaces)
- India: `919876543210`
- US: `1234567890`

### 2. Contact Information

**File:** `src/components/Footer.jsx`
- Update address
- Update phone number
- Update social media links

**File:** `src/pages/Contact.jsx`
- Update contact info array
- Update Google Maps embed URL

### 3. EmailJS (Optional)
**File:** `src/pages/Contact.jsx`
```javascript
const serviceId = 'YOUR_SERVICE_ID'
const templateId = 'YOUR_TEMPLATE_ID'
const publicKey = 'YOUR_PUBLIC_KEY'
```
If not configured, form will redirect to WhatsApp.

### 4. Google Maps
**File:** `src/pages/Contact.jsx`
Replace the iframe src with your location's embed URL.

### 5. Images
Replace Unsplash placeholder URLs with your own images:
- Gallery images: `src/pages/Gallery.jsx`
- About page images: `src/pages/About.jsx`
- Home hero background: `src/pages/Home.jsx`

### 6. Service Pricing
**File:** `src/pages/Services.jsx`
Update prices and service details as needed.

### 7. Team Members
**File:** `src/pages/About.jsx`
Update barber profiles with real information.

### 8. Testimonials
**File:** `src/pages/Testimonials.jsx` and `src/pages/Home.jsx`
Replace with real client testimonials.

### 9. Offers & Memberships
**File:** `src/pages/Offers.jsx`
Update offers and membership plans.

## 🎨 Design Customization

### Colors
**File:** `tailwind.config.js`
All colors are defined in the theme.extend.colors section.

### Fonts
**File:** `index.html`
Google Fonts are loaded in the head section.

## 📝 Content Updates

All text content can be found in respective page components:
- `src/pages/Home.jsx`
- `src/pages/About.jsx`
- `src/pages/Services.jsx`
- etc.

## 🚀 Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Recommended: Vercel, Netlify, or GitHub Pages

