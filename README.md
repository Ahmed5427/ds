# RoomService AI - Animated Brochure Page

A luxury, animated web brochure for RoomService AI featuring smooth parallax scrolling, fade-in animations, and downloadable PDF functionality.

## 🎨 Features

- **Smooth Parallax Hero** - Eye-catching hero section with parallax scrolling effect
- **Animated Sections** - Fade-in animations as you scroll through the page
- **Text Reveal** - Word-by-word animated text reveals
- **Hover Effects** - Interactive cards with smooth hover animations
- **Metric Counters** - Animated statistics display
- **Buttery Smooth Scrolling** - Using Lenis for premium scroll experience
- **Luxury Design** - Copper and charcoal color scheme matching your brand
- **Responsive** - Works perfectly on all devices
- **Performance Optimized** - Fast loading with proper optimization

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000/brochure](http://localhost:3000/brochure) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📦 Dependencies

- **Next.js 14** - React framework with App Router
- **Framer Motion** - Animation library for smooth transitions
- **Lenis** - Smooth scrolling library
- **Lucide React** - Icon library
- **Tailwind CSS** - Utility-first CSS framework

## 🎭 Animation Components

### AnimatedSection
Smooth fade-in and slide-up animation when elements come into view:

```tsx
<AnimatedSection delay={0.2}>
  <YourContent />
</AnimatedSection>
```

### ParallaxHero
Hero section with parallax background effect and animated content.

### TextReveal
Word-by-word text animation:

```tsx
<TextReveal text="Your amazing headline here" />
```

### FeatureCard
Animated cards with hover effects for showcasing features.

### MetricCard
Animated statistics display with number counters.

## 🎨 Customization

### Colors
Update the copper and charcoal colors in `tailwind.config.ts`:

```typescript
colors: {
  copper: {
    400: '#e69456',
    500: '#B87333',
    600: '#a65d28',
  },
  charcoal: {
    800: '#454545',
    900: '#2C2C2C',
    950: '#1a1a1a',
  },
}
```

### Fonts
The project uses:
- **Outfit** - For headlines (luxury feel)
- **Inter** - For body text (readability)

Change in `app/layout.tsx` if needed.

### Content
All content is in `app/brochure/page.tsx`. Update text, metrics, and features as needed.

## 📄 PDF Download Implementation

### Option 1: Lead-Gated Download (Recommended)

Add a form before download:

```tsx
<button onClick={handleDownloadWithForm}>
  Download Full Brochure
</button>

const handleDownloadWithForm = () => {
  // Show modal with form
  // Collect: name, email, company, hotel size
  // Send to your CRM/email list
  // Then trigger PDF download
}
```

### Option 2: Direct Download

Link directly to your PDF:

```tsx
<a 
  href="/RoomServiceAI_Brochure.pdf" 
  download="RoomService-AI-Brochure.pdf"
>
  Download Brochure
</a>
```

### Option 3: Dynamic PDF Generation

Generate PDF on-demand with user data:

```tsx
const handleDownload = async () => {
  const response = await fetch('/api/generate-pdf', {
    method: 'POST',
    body: JSON.stringify({ customData }),
  });
  const blob = await response.blob();
  // Download blob
}
```

## 🔧 Integration with Main Website

### 1. As Standalone Page
Deploy at `yourdomain.com/brochure`

### 2. As Modal/Popup
Import components into existing pages:

```tsx
import ParallaxHero from '@/components/ParallaxHero';
import AnimatedSection from '@/components/AnimatedSection';
```

### 3. Embedded Section
Use individual sections in your main landing page.

## 📊 Analytics & Tracking

Add tracking to download buttons:

```tsx
<button onClick={() => {
  // Track with Google Analytics
  gtag('event', 'download_brochure', {
    event_category: 'engagement',
    event_label: 'brochure_pdf'
  });
  
  // Download PDF
  handleDownload();
}}>
  Download Brochure
</button>
```

## 🎯 Lead Capture Setup

### Using Formspree (Easy)

```tsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <input type="email" name="email" required />
  <input type="text" name="company" required />
  <button type="submit">Get Brochure</button>
</form>
```

### Using Custom API

```tsx
const handleSubmit = async (data) => {
  await fetch('/api/leads', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  // Then provide download
  triggerDownload();
}
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
The project works on any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Digital Ocean

## 📱 Mobile Optimization

The brochure is fully responsive. Test on:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktop (1024px+)

## ♿ Accessibility

The page includes:
- Reduced motion support for users who prefer less animation
- Semantic HTML
- Proper heading hierarchy
- Keyboard navigation support

## 🐛 Troubleshooting

### Animations not working
- Check if Framer Motion is installed: `npm install framer-motion`
- Ensure client components use `'use client'` directive

### Smooth scroll not working
- Install Lenis: `npm install @studio-freight/lenis`
- Check browser console for errors

### Build errors
- Clear cache: `rm -rf .next`
- Reinstall: `rm -rf node_modules && npm install`

## 📝 TODO

- [ ] Add form validation for lead capture
- [ ] Implement PDF generation API
- [ ] Add email automation for downloads
- [ ] Create A/B test variants
- [ ] Add more animation variations
- [ ] Implement chat widget integration

## 🤝 Support

For issues or questions:
- Email: contact@roomserviceai.com
- Review code comments for implementation details

## 📜 License

Proprietary - RoomService AI

---

**Built with ❤️ for luxury hospitality**
