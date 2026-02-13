# Implementation Guide: Adding Brochure Page to Existing RoomService AI Website

## Overview
This guide shows you how to integrate the animated brochure page into your existing Next.js website.

## Prerequisites
- Your existing RoomService AI website is using Next.js 13+ with App Router
- Tailwind CSS is already configured
- You have access to the repository

## Step-by-Step Integration

### 1. Install Required Dependencies

Add these to your existing `package.json`:

```bash
npm install framer-motion @studio-freight/lenis lucide-react
```

### 2. Copy Component Files

Copy these files to your existing project:

```
your-project/
├── components/
│   ├── AnimatedSection.tsx       # Copy this
│   ├── ParallaxHero.tsx          # Copy this
│   ├── TextReveal.tsx            # Copy this
│   ├── FeatureCard.tsx           # Copy this
│   ├── MetricCard.tsx            # Copy this
│   └── SmoothScroll.tsx          # Copy this
└── app/
    └── brochure/
        └── page.tsx              # Copy this
```

### 3. Update Tailwind Config

Add the copper and charcoal colors to your existing `tailwind.config.ts`:

```typescript
// tailwind.config.ts
export default {
  // ... existing config
  theme: {
    extend: {
      // ... existing extensions
      colors: {
        // ... existing colors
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
      },
    },
  },
}
```

### 4. Add Smooth Scroll to Layout

Update your root layout to include smooth scrolling:

```tsx
// app/layout.tsx
import SmoothScroll from '@/components/SmoothScroll';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
```

### 5. Add Navigation Link

Add a link to the brochure page in your navigation:

```tsx
// components/Navigation.tsx
<nav>
  <Link href="/">Home</Link>
  <Link href="/features">Features</Link>
  <Link href="/pricing">Pricing</Link>
  <Link href="/brochure">Brochure</Link>  {/* Add this */}
</nav>
```

### 6. Create Download Functionality

#### Option A: Static PDF Download

1. Place your PDF in `/public/downloads/`:
```
public/
└── downloads/
    └── RoomServiceAI_Brochure.pdf
```

2. Update the CTA buttons in `app/brochure/page.tsx`:
```tsx
<a 
  href="/downloads/RoomServiceAI_Brochure.pdf" 
  download="RoomService-AI-Brochure.pdf"
  className="px-10 py-5 bg-white text-copper-600 font-inter font-bold text-lg rounded-lg"
>
  Download Full Brochure
</a>
```

#### Option B: Lead-Gated Download (Recommended)

1. Create a modal component:

```tsx
// components/DownloadModal.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DownloadModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    hotelSize: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Send to your CRM/database
    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    // Track event
    if (typeof gtag !== 'undefined') {
      gtag('event', 'lead_captured', {
        event_category: 'brochure_download',
      });
    }

    // Trigger PDF download
    window.location.href = '/downloads/RoomServiceAI_Brochure.pdf';
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-charcoal-900 border border-copper-500/30 rounded-2xl p-8 max-w-md w-full"
          >
            <h3 className="text-2xl font-outfit text-white mb-2">
              Download Brochure
            </h3>
            <p className="text-gray-400 font-inter mb-6">
              Enter your details to receive the full RoomService AI brochure
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-charcoal-800 border border-copper-500/20 rounded-lg text-white focus:border-copper-500 focus:outline-none"
              />
              
              <input
                type="email"
                placeholder="Work Email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-charcoal-800 border border-copper-500/20 rounded-lg text-white focus:border-copper-500 focus:outline-none"
              />
              
              <input
                type="text"
                placeholder="Hotel/Company Name"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3 bg-charcoal-800 border border-copper-500/20 rounded-lg text-white focus:border-copper-500 focus:outline-none"
              />
              
              <select
                required
                value={formData.hotelSize}
                onChange={(e) => setFormData({ ...formData, hotelSize: e.target.value })}
                className="w-full px-4 py-3 bg-charcoal-800 border border-copper-500/20 rounded-lg text-white focus:border-copper-500 focus:outline-none"
              >
                <option value="">Hotel Size</option>
                <option value="50-100">50-100 rooms</option>
                <option value="100-200">100-200 rooms</option>
                <option value="200-300">200-300 rooms</option>
                <option value="300+">300+ rooms</option>
              </select>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-copper-500 hover:bg-copper-600 text-white font-inter font-medium rounded-lg transition-colors"
              >
                Download Brochure
              </button>
            </form>

            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

2. Update the brochure page CTA:

```tsx
// app/brochure/page.tsx
'use client';

import { useState } from 'react';
import DownloadModal from '@/components/DownloadModal';

export default function BrochurePage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <main>
      {/* ... existing content ... */}
      
      <button
        onClick={() => setShowModal(true)}
        className="px-10 py-5 bg-white text-copper-600..."
      >
        Download Full Brochure
      </button>

      <DownloadModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
      />
    </main>
  );
}
```

### 7. Create Lead Capture API

Create an API route to handle form submissions:

```tsx
// app/api/leads/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const data = await request.json();

  // Validate data
  if (!data.email || !data.name) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400 }
    );
  }

  // Option 1: Save to database
  // await db.leads.create({ data });

  // Option 2: Send to email list (Mailchimp, SendGrid, etc.)
  // await addToMailingList(data);

  // Option 3: Send to CRM
  // await sendToCRM(data);

  // Send notification email to your team
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'leads@roomserviceai.com',
      to: 'sales@roomserviceai.com',
      subject: 'New Brochure Download Lead',
      html: `
        <h2>New Lead from Brochure Download</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Company:</strong> ${data.company}</p>
        <p><strong>Hotel Size:</strong> ${data.hotelSize}</p>
      `,
    }),
  });

  return NextResponse.json({ success: true });
}
```

### 8. Add Analytics Tracking

```tsx
// app/brochure/page.tsx

useEffect(() => {
  // Track page view
  if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
      page_path: '/brochure',
      page_title: 'RoomService AI Brochure',
    });
  }
}, []);

// Track scroll depth
useEffect(() => {
  const handleScroll = () => {
    const scrollPercentage = 
      (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    
    if (scrollPercentage > 75 && !scrollTracked) {
      gtag('event', 'scroll_depth', {
        percent: 75,
        page: '/brochure'
      });
      setScrollTracked(true);
    }
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 9. SEO Optimization

Add metadata to the brochure page:

```tsx
// app/brochure/page.tsx
export const metadata = {
  title: 'RoomService AI Brochure - Transform Your Room Service',
  description: 'Download our comprehensive brochure showcasing how luxury hotels achieve 60-75% profit margins with AI-powered room service.',
  openGraph: {
    title: 'RoomService AI Brochure',
    description: 'AI-powered room service for luxury hotels',
    images: ['/og-image-brochure.jpg'],
  },
};
```

### 10. Testing Checklist

Before going live, test:

- [ ] All animations work smoothly
- [ ] Smooth scrolling is enabled
- [ ] Form validation works
- [ ] PDF downloads correctly
- [ ] Lead data is captured
- [ ] Email notifications sent
- [ ] Analytics tracking fires
- [ ] Mobile responsiveness
- [ ] Different browsers (Chrome, Safari, Firefox)
- [ ] Accessibility (keyboard navigation, screen readers)

## Advanced Features

### A/B Testing Different CTAs

```tsx
// Use Vercel Edge Config or similar
const variant = getABTestVariant();

<button>
  {variant === 'A' ? 'Download Brochure' : 'Get Your Free Guide'}
</button>
```

### Exit Intent Popup

```tsx
useEffect(() => {
  const handleMouseLeave = (e) => {
    if (e.clientY <= 0) {
      setShowExitPopup(true);
    }
  };

  document.addEventListener('mouseleave', handleMouseLeave);
  return () => document.removeEventListener('mouseleave', handleMouseLeave);
}, []);
```

### Chat Widget Integration

```tsx
// Add at bottom of page
<ChatWidget 
  message="Questions about the brochure? Chat with our team!"
  position="bottom-right"
/>
```

## Deployment

1. Commit changes:
```bash
git add .
git commit -m "Add animated brochure page"
git push
```

2. Deploy to Vercel:
```bash
vercel --prod
```

3. Test live site:
- Visit `yourdomain.com/brochure`
- Complete full user flow
- Check analytics

## Maintenance

- Update metrics quarterly with latest data
- Refresh testimonials/case studies
- A/B test different headlines
- Monitor conversion rates
- Update PDF with new features

## Support

If you encounter issues:
1. Check browser console for errors
2. Verify all dependencies are installed
3. Ensure environment variables are set
4. Test in incognito mode (clears cache)

---

**Ready to launch!** 🚀
