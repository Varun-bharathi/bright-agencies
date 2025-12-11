# Comfort Craft - Furniture Manufacturing Website

A professional, multi-page React website for a furniture manufacturing business specializing in mattresses, chairs, dining tables, and cots.

## Features

- **5 Interconnected Pages:**
  - Home - Hero section with company overview
  - About - Company history, values, and team
  - Products - Filterable product catalog
  - Manufacturing - Production process and certifications
  - Contact - Contact form with WhatsApp integration

- **Professional Design:**
  - Warm, natural color scheme perfect for furniture business
  - Consistent animations and transitions
  - Fully responsive (mobile, tablet, desktop)
  - Scroll-triggered animations
  - Hover effects and micro-interactions

- **WhatsApp Integration:**
  - Contact form sends inquiries directly to owner's WhatsApp
  - Form validation for all fields
  - Mobile-friendly implementation

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the website.

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## Customization Guide

### 1. Update WhatsApp Number

To change the WhatsApp number that receives contact form submissions:

**File:** `src/pages/Contact.jsx`

**Line 73:**
```javascript
const whatsappNumber = '919876543210'; // Change this number
```

**Format:** Country code + number (no spaces, no +)
- India: `919876543210`
- USA: `11234567890`
- UK: `447123456789`

### 2. Update Company Information

**Company Name & Branding:**
- Header: `src/components/Header.jsx` (Line 29-31)
- Footer: `src/components/Footer.jsx` (Line 11)

**Contact Information:**
- Footer: `src/components/Footer.jsx` (Lines 36-39)
- Contact Page: `src/pages/Contact.jsx` (Lines 106-151)

**Social Media Links:**
- Footer & Contact Page: Update the `href` attributes in social links sections

### 3. Customize Products

**File:** `src/pages/Products.jsx`

**Lines 7-68:** Product array
```javascript
{
  id: 1,
  name: 'Product Name',
  category: 'mattresses', // or 'chairs', 'tables', 'cots'
  price: '₹25,999',
  image: 'image-url',
  features: ['Feature 1', 'Feature 2', 'Feature 3']
}
```

**Add New Category:**
1. Add to `categories` array (Line 70)
2. Update products with new category

### 4. Change Color Scheme

**File:** `src/App.css`

**Lines 7-20:** CSS Variables
```css
--primary-color: #8B4513;      /* Main brown */
--primary-dark: #654321;       /* Dark brown */
--primary-light: #A0522D;      /* Light brown */
--secondary-color: #2C5F2D;    /* Green accent */
--accent-color: #D4AF37;       /* Gold */
```

### 5. Update Images

Replace Pexels image URLs with your own:
- Home Page: `src/pages/Home.jsx`
- About Page: `src/pages/About.jsx`
- Products Page: `src/pages/Products.jsx`
- Manufacturing Page: `src/pages/Manufacturing.jsx`

### 6. Customize About Page

**File:** `src/pages/About.jsx`

- Company story (Lines 23-33)
- Core values (Lines 37-60)
- Timeline/Journey (Lines 66-96)
- Team members (Lines 102-131)

### 7. Update Manufacturing Process

**File:** `src/pages/Manufacturing.jsx`

**Lines 19-50:** Process steps array
```javascript
{
  step: '01',
  title: 'Step Title',
  description: 'Step description',
  icon: '🌲' // Emoji icon
}
```

## Deployment Options

### Option 1: Netlify (Recommended)

1. Create account at [netlify.com](https://netlify.com)
2. Connect your Git repository or drag-drop `dist` folder
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Option 2: Vercel

1. Create account at [vercel.com](https://vercel.com)
2. Import your Git repository
3. Deploy (auto-detects Vite settings)

### Option 3: GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/repo-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

### Option 4: Traditional Hosting

1. Build: `npm run build`
2. Upload `dist/` folder contents to your web host
3. Ensure server redirects all routes to `index.html`

## Project Structure

```
src/
├── components/
│   ├── Header.jsx       # Navigation header
│   └── Footer.jsx       # Site footer
├── pages/
│   ├── Home.jsx         # Landing page
│   ├── About.jsx        # Company information
│   ├── Products.jsx     # Product catalog
│   ├── Manufacturing.jsx # Production process
│   └── Contact.jsx      # Contact form
├── App.jsx              # Main app with routing
├── App.css              # All styles and animations
├── index.css            # Base styles
└── main.jsx             # Entry point
```

## Animation Details

- **Scroll Animations:** Fade-in and slide-up on scroll
- **Hover Effects:** Scale, shadow, and color transitions
- **Page Transitions:** Smooth fade and slide effects
- **Button Interactions:** Lift and shadow on hover
- **Mobile Menu:** Slide-in navigation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- React 18
- React Router 6
- Vite
- CSS3 Animations
- WhatsApp Web API

## Important Notes

1. **WhatsApp Integration:** Opens WhatsApp Web/App with pre-filled message
2. **Images:** All images are from Pexels (replace with your own)
3. **Responsive:** Tested on mobile, tablet, and desktop
4. **SEO:** Meta tags included in `index.html`
5. **No Backend:** Pure frontend, no database required

## Support & Customization

For additional customization or support:
- Review component files for inline documentation
- All animations are in `App.css` with clear class names
- Form validation logic in `Contact.jsx`

## License

This project is created for Comfort Craft Furniture Manufacturing.

---

**Built with React + Vite**

For questions or issues, refer to the code comments or create an issue in the repository.
