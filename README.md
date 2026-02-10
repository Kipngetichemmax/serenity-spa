# Serenity Spa & Salon Website

A professional, modern website for a local salon/spa business built with HTML, CSS, and JavaScript.

## 🌟 Features

### Core Features
- **Fully Responsive Design** - Mobile-first approach, works perfectly on all devices
- **Modern UI/UX** - Clean, professional design with smooth animations
- **SEO Optimized** - Proper meta tags, semantic HTML, optimized for search engines
- **Fast Performance** - Minimal dependencies, optimized assets
- **Accessibility** - WCAG compliant, keyboard navigation, screen reader friendly

### Pages Included
1. **Home** - Hero section, service preview, testimonials, CTA
2. **Services** - Detailed service listings with pricing and packages
3. **Booking** - Appointment booking form with validation
4. **Gallery** - Filterable image gallery showcasing work
5. **About** - Company story, values, team members
6. **Contact** - Contact form, map integration, business hours

### Key Functionality
- Interactive navigation with mobile menu
- Scroll animations and reveal effects
- Form validation (booking & contact forms)
- Filterable gallery
- Google Maps integration ready
- Social media integration ready

## 📁 File Structure

```
serenity-spa-website/
├── index.html              # Homepage
├── services.html           # Services page
├── book.html              # Booking page
├── gallery.html           # Gallery page
├── about.html             # About page
├── contact.html           # Contact page
├── css/
│   ├── main.css           # Main stylesheet
│   └── responsive.css     # Responsive breakpoints
├── js/
│   ├── main.js            # Main JavaScript
│   └── booking.js         # Booking form logic
└── README.md              # This file
```

## 🚀 Quick Start

### Option 1: Simple Setup (Local Development)
1. Download all files maintaining the folder structure
2. Open `index.html` in your web browser
3. That's it! The site works locally without any server

### Option 2: Deploy to Web Hosting
1. Upload all files to your web hosting via FTP/cPanel
2. Ensure folder structure is maintained
3. Your site will be live at your domain

### Option 3: Deploy to Netlify/Vercel (Recommended)
1. Create account on Netlify or Vercel
2. Drag and drop the entire folder
3. Get instant HTTPS and CDN
4. Free for small sites

## 🔧 Customization Guide

### 1. Update Business Information

**In ALL HTML files**, replace:
- `Serenity Spa & Salon` → Your business name
- `123 Westlands Avenue, Nairobi` → Your address
- `+254 700 123 456` → Your phone number
- `info@serenityspa.ke` → Your email

### 2. Update Colors & Branding

Edit `css/main.css` - CSS Variables section (lines 7-30):

```css
:root {
    --primary: #8B7355;        /* Main brand color */
    --secondary: #D4A574;      /* Accent color */
    --bg-light: #FAF8F5;       /* Background color */
    /* ... etc */
}
```

### 3. Replace Images

Update image URLs in:
- `index.html` - Service cards
- `gallery.html` - Gallery images
- `about.html` - Story section

Replace Unsplash placeholder URLs with your own images.

### 4. Update Services & Pricing

Edit `services.html`:
- Modify service categories
- Update pricing (search for "KSh" to find all prices)
- Add/remove services as needed

### 5. Customize Fonts

Current fonts (Google Fonts):
- Headings: `Cormorant Garamond`
- Body: `Montserrat`

To change fonts, edit the `<link>` tag in each HTML file header.

### 6. Google Maps Integration

In `contact.html`, replace the map iframe `src` with your Google Maps embed code:
1. Go to Google Maps
2. Search for your location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the existing iframe in `contact.html`

## 🔌 Backend Integration

### Booking Form Integration

The booking form (`book.html`) currently simulates submission. To connect to your backend:

**In `js/booking.js`**, replace the `simulateBookingSubmission` function:

```javascript
// Replace this simulation:
function simulateBookingSubmission(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true });
        }, 1500);
    });
}

// With actual API call:
async function submitBooking(bookingData) {
    const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
    });
    return await response.json();
}
```

### Recommended Backend Solutions

#### Option 1: FormSubmit (Easiest - No Coding)
1. Go to formsubmit.co
2. Update form action: `<form action="https://formsubit.co/your@email.com">`
3. Receive bookings via email

#### Option 2: Google Forms
1. Create Google Form
2. Get form action URL
3. Map form fields to Google Form fields

#### Option 3: Custom Backend
- **Node.js + Express**: Flexible, full control
- **PHP**: Traditional, widely supported
- **Firebase**: Serverless, real-time database
- **Supabase**: Open-source Firebase alternative

### Email Confirmation

Recommended email services:
- **SendGrid** (Free tier: 100 emails/day)
- **Mailgun** (Free tier: 5,000 emails/month)
- **AWS SES** (Very affordable)
- **Brevo** (formerly Sendinblue)

### Payment Integration

For deposits/payments:
- **MPESA** - For Kenyan clients (Safaricom API)
- **Stripe** - International cards
- **PayPal** - Alternative payment
- **Flutterwave** - African payment gateway

## 📱 Social Media Integration

Update social media links in the footer of ALL HTML files:

```html
<a href="https://facebook.com/yourpage" aria-label="Facebook">
<a href="https://instagram.com/yourhandle" aria-label="Instagram">
<a href="https://twitter.com/yourhandle" aria-label="Twitter">
```

## 🔍 SEO Optimization

### Already Implemented:
- ✅ Semantic HTML
- ✅ Meta descriptions
- ✅ Alt text for images
- ✅ Proper heading hierarchy
- ✅ Fast load times

### Additional Steps:
1. **Google Business Profile** - Critical for local SEO
2. **Google Search Console** - Submit sitemap
3. **Google Analytics** - Track visitors
4. **Schema Markup** - Add LocalBusiness schema
5. **SSL Certificate** - HTTPS (automatic with Netlify/Vercel)

### Add Google Analytics

Add before `</head>` in all HTML files:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🎨 Design System

### Colors
- Primary: `#8B7355` (Warm brown)
- Secondary: `#D4A574` (Gold)
- Background: `#FAF8F5` (Off-white)
- Text Dark: `#2C2820`

### Typography
- Display: Cormorant Garamond (serif)
- Body: Montserrat (sans-serif)

### Spacing Scale
- XS: 0.5rem (8px)
- SM: 1rem (16px)
- MD: 2rem (32px)
- LG: 4rem (64px)
- XL: 6rem (96px)

## 📊 Performance

### Current Performance:
- Minimal JavaScript (< 5KB)
- Optimized CSS
- Lazy loading ready
- No heavy frameworks

### Optimization Tips:
1. **Compress images** - Use TinyPNG or Squoosh
2. **Enable caching** - Set cache headers on server
3. **Use WebP images** - Better compression than JPG
4. **CDN** - Automatic with Netlify/Vercel

## 🐛 Troubleshooting

### Forms not submitting
- Check browser console for errors
- Verify form action URL
- Test with FormSubmit for quick testing

### Styles not loading
- Verify CSS file paths are correct
- Check folder structure matches exactly
- Clear browser cache

### Mobile menu not working
- Ensure `main.js` is loading
- Check browser console for JavaScript errors
- Verify jQuery not conflicting (we don't use it)

## 📞 Support & Updates

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Future Enhancements
- [ ] Online payment integration
- [ ] Real-time availability calendar
- [ ] Customer login portal
- [ ] Loyalty program
- [ ] Gift card purchases
- [ ] Blog/news section

## 📝 License

This template is provided as-is for your use. Feel free to customize and deploy for your business.

## 🎯 Best Practices for Local Business Success

1. **Keep contact info visible** - Every page has footer with details
2. **Mobile-first** - Most clients browse on phones
3. **Fast booking** - Reduce friction in appointment process
4. **Social proof** - Testimonials build trust
5. **Professional photos** - Invest in quality imagery
6. **Regular updates** - Keep gallery and services current
7. **Respond quickly** - Monitor contact form submissions
8. **Google reviews** - Encourage satisfied clients to review

## 🚀 Deployment Checklist

- [ ] Update all business information
- [ ] Replace placeholder images
- [ ] Update services and pricing
- [ ] Add Google Maps embed
- [ ] Connect booking form to backend
- [ ] Add social media links
- [ ] Set up Google Analytics
- [ ] Test on mobile devices
- [ ] Test all forms
- [ ] Optimize images
- [ ] Set up Google Business Profile
- [ ] Submit to Google Search Console

---

**Need help?** The code is well-commented. Check the JavaScript files for integration notes and examples.

**Good luck with your business! 🌿**
