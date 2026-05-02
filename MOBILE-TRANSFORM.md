# QuickFix Tech Transformation: Agency Site → Tech Repair Shop

This codebase was copied from the dark-themed agency website. We need to transform it into a fictional tech repair shop "QuickFix Tech" that covers ALL device categories — phones, tablets, laptops, desktop computers, and smartwatches. NOT just mobile repair.

The dark theme is mostly correct already. We're tweaking accent colors (gold → electric blue + orange), removing agency-specific content, and adding repair-shop features (pricing matrix, quote calculator, sticky call button).

## Brand Identity

- Shop name: "QuickFix Tech"
- Tagline: "Phones · Laptops · Computers — Fixed Fast."
- Email: hello@quickfixtech.com
- Phone: (555) 345-6789
- Address: "456 Tech Avenue, [City], TX 75001"
- Hours: Mon-Sat 9 AM - 8 PM, Sun 11 AM - 6 PM
- Founded: 2019
- Type: Single-location walk-in tech repair shop
- Coverage: Smartphones, Tablets, Laptops, Desktop Computers, Smartwatches
- USP: Same-day repairs, transparent pricing, lifetime warranty on screens
- Domain (placeholder): https://quickfix-tech.vercel.app

## Phase 1: Theme Tweaks (Dark theme stays, accents change)

Open `app/globals.css`. Locate `@theme inline { ... }` block.

### Update brand color tokens

Replace these specific tokens:

    /* ── Brand colors (UPDATED for tech repair) ────────── */
    --color-brand-primary: #3B82F6;        /* electric blue — buttons, headings */
    --color-brand-primary-hover: #2563EB;
    --color-brand-secondary: #F97316;      /* vivid orange — urgency, CTAs */
    --color-brand-secondary-hover: #EA580C;
    
    /* ── Glow effects ──────────────────────────────────── */
    --shadow-glow: 0 0 24px rgba(59, 130, 246, 0.3);

KEEP these dark backgrounds (do not change — already correct):

    --color-bg-primary: #09090B (or similar near-black)
    --color-bg-secondary: #18181B
    --color-bg-tertiary: #27272A
    --color-text-heading: #FAFAFA
    --color-text-body: #D4D4D8
    --color-text-muted: #A1A1AA
    --color-border: #3F3F46

### Replace gradient utility

    @utility text-brand-gradient {
      background-image: linear-gradient(to right, #3B82F6, #06B6D4);
      background-clip: text;
      color: transparent;
    }

### Replace glow utilities

    @utility btn-brand-glow {
      box-shadow: 0 0 24px rgba(59, 130, 246, 0.4);
    }
    
    @utility btn-brand-glow-hover {
      box-shadow: 0 0 36px rgba(59, 130, 246, 0.5);
    }

### Search & replace hardcoded values

Search the entire codebase and replace:

1. `#FFD700` → `#3B82F6`
2. `rgba(255, 215, 0` → `rgba(59, 130, 246`
3. Any `text-gold-gradient` reference → `text-brand-gradient`
4. Any `gold` keyword in className strings → `brand`

Update theme-color meta in `app/layout.tsx`:

    themeColor: "#3B82F6"

### Update favicon SVGs

Replace these favicon files with electric blue + multi-device themed icons.

For /public/favicon.svg (32x32) — show abstract device shapes:

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <rect width="32" height="32" fill="#3B82F6" rx="6"/>
      <rect x="8" y="9" width="6" height="14" rx="1.5" fill="none" stroke="white" stroke-width="1.8"/>
      <rect x="16" y="11" width="10" height="7" rx="1" fill="none" stroke="white" stroke-width="1.8"/>
      <line x1="16" y1="20" x2="26" y2="20" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
    </svg>

This shows a phone (left) + laptop (right) icon — covers the broad scope visually.

Apply same design to apple-touch-icon.svg (180x180), icon-192.svg, icon-512.svg with proportional scaling.

## Phase 2: Remove Agency Content

DELETE these files/folders:

1. `/app/blog/` (entire folder)
2. `/app/portfolio/` (entire folder)
3. `/app/api/newsletter/` (entire folder)
4. `/content/blog-posts.ts`
5. `/content/portfolio.ts`
6. `/content/blog-mdx/` (entire folder)
7. `/lib/blog.ts`
8. `/lib/blog-server.ts`
9. `/lib/portfolio.ts`
10. `/lib/reading-time.ts`
11. `/components/blog/` (entire folder)
12. `/components/portfolio/` (entire folder)
13. `/components/sections/BlogSection.tsx`
14. `/components/sections/FeaturedPortfolio.tsx`
15. `/components/sections/NewsletterStrip.tsx`
16. `/scripts/generate-rss.mjs`
17. `/public/images/blog/` (entire folder)
18. `/public/images/portfolio/` (entire folder)
19. `/public/images/authors/` (entire folder)

Update package.json scripts (remove RSS):

    "scripts": {
      "dev": "next dev",
      "build": "next build && next-sitemap",
      "start": "next start",
      "lint": "eslint"
    }

Update site-content.ts:
- Remove `portfolio` property
- Remove `blog` property
- Remove related interface definitions

Update Header nav and Footer (remove portfolio + blog references).

## Phase 3: Repair Shop Content

### 3A. Update site-content.ts top-level fields

    agencyName: "QuickFix Tech",
    tagline: "Phones · Laptops · Computers — Fixed Fast.",
    siteUrl: "https://quickfix-tech.vercel.app",

### Nav

    nav: {
      logo: "QuickFix Tech",
      items: [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Pricing", href: "/pricing" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
      ctaLabel: "Get a Quote",
      ctaHref: "/pricing",
    }

### Footer

    footer: {
      tagline: "Same-day repair for phones, tablets, laptops, and computers. Transparent pricing, lifetime warranty.",
      servicesLinks: [
        { label: "Phone Repair", href: "/services#phones" },
        { label: "Tablet Repair", href: "/services#tablets" },
        { label: "Laptop Repair", href: "/services#laptops" },
        { label: "Computer Repair", href: "/services#desktops" },
      ],
      companyLinks: [
        { label: "About Us", href: "/about" },
        { label: "Pricing", href: "/pricing" },
        { label: "Contact", href: "/contact" },
        { label: "Walk-In Hours", href: "/contact#hours" },
      ],
      contactEmail: "hello@quickfixtech.com",
      copyright: `© ${new Date().getFullYear()} QuickFix Tech. All rights reserved.`,
      socialLinks: [
        { platform: "Instagram", href: "#", icon: "FaInstagram" },
        { platform: "Facebook", href: "#", icon: "FaFacebook" },
        { platform: "Yelp", href: "#", icon: "FaYelp" },
      ],
    }

### Home Hero

    hero: {
      headline: "Phones · Laptops · Computers — Fixed Fast.",
      subheadline: "Same-day repairs for any device. Phones, tablets, laptops, desktop computers, smartwatches. Transparent pricing, lifetime warranty on screens.",
      primaryCta: { label: "Get Instant Quote", href: "/pricing" },
      secondaryCta: { label: "Walk In Today", href: "/contact" },
      badgeText: "Local Tech Repair · Open Today",
      socialProof: "10,000+ devices fixed since 2019 · 4.9★ Google rating",
    }

### Stats

    stats: [
      { value: "10,000+", label: "Devices Repaired" },
      { value: "30 min", label: "Average Repair Time" },
      { value: "Lifetime", label: "Screen Warranty" },
      { value: "4.9★", label: "Google Rating" },
    ]

### Services (5 cards — broader scope)

    services: {
      headline: "We Fix Everything",
      subheadline: "Phones, tablets, laptops, computers, smartwatches — same-day repairs, original parts, lifetime warranty on screens.",
      cards: [
        {
          id: "phones",
          icon: "Smartphone",
          title: "Phone Repair",
          description: "iPhone, Samsung, Google Pixel, OnePlus. Cracked screens, batteries, charging ports, water damage — all major brands.",
          href: "/services#phones",
        },
        {
          id: "tablets",
          icon: "Tablet",
          title: "Tablet Repair",
          description: "iPad, iPad Pro, Galaxy Tab, Surface. Screens, batteries, charging issues — same-day on most models.",
          href: "/services#tablets",
        },
        {
          id: "laptops",
          icon: "Laptop",
          title: "Laptop Repair",
          description: "MacBook, Windows laptops, gaming laptops. Screens, batteries, keyboards, liquid damage, slow performance.",
          href: "/services#laptops",
        },
        {
          id: "desktops",
          icon: "Monitor",
          title: "Computer Repair",
          description: "Desktop PCs and iMacs. Hardware upgrades, virus removal, slow performance, won't boot, data recovery.",
          href: "/services#desktops",
        },
        {
          id: "watches",
          icon: "Watch",
          title: "Smartwatch Repair",
          description: "Apple Watch, Galaxy Watch, Garmin. Screen replacement, battery, button repair.",
          href: "/services#watches",
        },
      ],
    }

Note: This is 5 cards now, not 4. The existing ServicesSection component should support this. If it has a fixed 2x2 grid assumption, update to wrap into 5 cards (responsive grid).

### Why Choose Us (4 cards)

    whyUs: {
      headline: "Why 10,000+ Customers Trust Us",
      subheadline: "Fast, fair, and warrantied — that's the QuickFix Tech difference.",
      items: [
        {
          icon: "Clock",
          title: "Same-Day Service",
          description: "Most repairs done in 30-90 minutes. Walk in before 6 PM, walk out same day with a fixed device.",
        },
        {
          icon: "DollarSign",
          title: "Transparent Pricing",
          description: "Upfront prices on our pricing page. Free diagnostic. No hidden fees. No obligation if you decide not to repair.",
        },
        {
          icon: "ShieldCheck",
          title: "Lifetime Screen Warranty",
          description: "If your replacement screen fails (not new damage), we replace it free — for as long as you own the device.",
        },
        {
          icon: "Award",
          title: "Quality Parts",
          description: "OEM-quality parts. Genuine batteries. Trained technicians. We use what we'd put in our own devices.",
        },
      ],
    }

### Process

    process: {
      headline: "How It Works",
      steps: [
        {
          number: "01",
          title: "Get Quote",
          description: "Use our pricing page or call us. Most repair quotes are instant. No appointment needed.",
        },
        {
          number: "02",
          title: "Walk In",
          description: "Stop by during business hours. Free diagnostic, even if you don't proceed with repair.",
        },
        {
          number: "03",
          title: "We Fix It",
          description: "Most repairs done while you wait — usually 30-90 minutes. Grab coffee next door, we'll text you.",
        },
        {
          number: "04",
          title: "Lifetime Warranty",
          description: "Every screen replacement comes with our lifetime warranty. Issues later? Bring it back.",
        },
      ],
    }

### FAQ

    faq: {
      headline: "Common Questions",
      items: [
        {
          question: "What devices do you repair?",
          answer: "Smartphones (iPhone, Android), tablets (iPad, Galaxy Tab, Surface), laptops (MacBook, Windows, gaming), desktop computers (PC, iMac), and smartwatches (Apple Watch, Galaxy Watch). If it has a screen and a battery, we probably fix it.",
        },
        {
          question: "How long does a screen replacement take?",
          answer: "Phones: 30-45 minutes. Tablets: 1-3 hours. Laptops: 1-2 days (parts often need ordering). MacBooks: 1-2 days. We'll give you an exact estimate when you drop off.",
        },
        {
          question: "Do you use original parts?",
          answer: "We use OEM-quality parts. For iPhones, we offer both standard (LCD) and premium (OLED) screen options. For laptops, we source genuine batteries and OEM-quality components. Ask your technician what's right for your device.",
        },
        {
          question: "What's covered under your lifetime warranty?",
          answer: "Our lifetime warranty covers manufacturing defects on replaced screens — for as long as you own the device. Damage from drops, water, or new accidents isn't covered, but warranty customers get discounted re-repairs.",
        },
        {
          question: "Can I get a quote without bringing in my device?",
          answer: "Yes — visit our Pricing page for instant quotes. For complex laptop or desktop issues, call us at (555) 345-6789 with your device model and we'll quote over the phone.",
        },
        {
          question: "What if my device can't be repaired?",
          answer: "If we diagnose and it can't be repaired (or repair costs more than the device is worth), we'll tell you straight — no charge for the diagnostic. We can also help with data recovery and trade-in options.",
        },
        {
          question: "Do you offer mail-in repair?",
          answer: "Yes for customers outside [City]. Email hello@quickfixtech.com with your device and issue, and we'll send a prepaid shipping label. Most mail-in repairs completed within 2-3 days of receiving the device.",
        },
        {
          question: "Do you remove viruses and malware?",
          answer: "Yes — we offer virus removal and system cleanup for both Windows PCs and Macs. Includes malware scan, performance optimization, and basic data backup if needed. Usually $79-$129.",
        },
      ],
    }

### CTA Banner

    ctaBanner: {
      headline: "Need a Repair? Walk In Today.",
      subheadline: "We're open until 8 PM. Most repairs done same-day. Get an instant quote first or come straight in.",
      ctaLabel: "Get Instant Quote",
      ctaHref: "/pricing",
    }

### About Page

    about: {
      meta: {
        title: "About QuickFix Tech",
        description: "Local tech repair shop in [City] since 2019. Phones, laptops, computers — fast, fair, warrantied repairs from trained technicians.",
        ogImage: "/images/og/about.svg",
      },
      hero: {
        headline: "Local Tech Repair, Done Right",
        subheadline: "QuickFix Tech has been [City]'s go-to repair shop since 2019. Trained technicians, real warranties, fair prices — for every device you own.",
      },
      story: {
        headline: "Our Story",
        paragraphs: [
          "QuickFix Tech was started in 2019 by Alex Rivera, a former Apple Store technician who got tired of seeing customers overcharged for simple repairs. He opened a small shop on Tech Avenue with a clear promise: do quality work at fair prices, and stand behind it with a real warranty.",
          "Five years later, we've grown to a team of three certified technicians and repaired over 10,000 devices for customers across [City]. We started focused on phones, then expanded as customers asked us to fix their laptops, computers, and watches too. Today we cover everything from cracked iPhones to slow gaming PCs.",
          "Most of our customers come from referrals. People bring us their devices because someone they trust told them to. That's the only marketing we believe in.",
        ],
        image: "/images/about/story.svg",
      },
      mission: {
        headline: "Our Mission",
        body: "To provide fast, fair, and warrantied tech repair to our community — treating every device like it's our own, and every customer like family.",
      },
      values: {
        headline: "What We Stand For",
        subheadline: "Three principles, every repair, every customer.",
        items: [
          {
            icon: "Eye",
            title: "Transparency",
            description: "Upfront pricing, free diagnostics, honest assessments. If your device isn't worth fixing, we'll tell you straight.",
          },
          {
            icon: "Award",
            title: "Quality",
            description: "OEM parts, certified technicians, lifetime warranty on screens. We do it right the first time.",
          },
          {
            icon: "Clock",
            title: "Speed",
            description: "Most repairs done in 30-90 minutes. We respect your time — you didn't budget two days without your phone or laptop.",
          },
        ],
      },
      ctaBanner: {
        headline: "Walk In, Walk Out Working.",
        subheadline: "Open Mon-Sat 9 AM - 8 PM, Sun 11 AM - 6 PM. No appointment needed.",
        ctaLabel: "Get Directions",
        ctaHref: "/contact",
      },
    }

### NEW: Pricing Page Content Interface + Data

Add to site-content.ts:

    interface PricingItem {
      device: string;
      service: string;
      price: string;
      timeEstimate?: string;
    }
    
    interface PricingCategory {
      id: string;
      title: string;
      description?: string;
      items: PricingItem[];
    }
    
    interface PricingPageContent {
      meta: MetaTags;
      hero: { headline: string; subheadline: string };
      categories: PricingCategory[];
      disclaimer: string;
      ctaBanner: CTABannerContent;
    }

Add to SiteContent root and provide pricing data:

    pricing: {
      meta: {
        title: "Repair Pricing — QuickFix Tech",
        description: "Transparent pricing for phone, tablet, laptop, and computer repairs. Screens, batteries, water damage, virus removal — all upfront prices.",
        ogImage: "/images/og/portfolio.svg",
      },
      hero: {
        headline: "Transparent Repair Pricing",
        subheadline: "Most repairs done same-day. Lifetime warranty on screens. Prices below current as of this month — confirm at drop-off.",
      },
      categories: [
        {
          id: "iphone",
          title: "iPhone Repairs",
          description: "Lifetime warranty on all iPhone screens.",
          items: [
            { device: "iPhone 15 / 15 Pro Max", service: "Screen Replacement", price: "$229-$279", timeEstimate: "45 min" },
            { device: "iPhone 14 / 14 Pro Max", service: "Screen Replacement", price: "$199-$249", timeEstimate: "45 min" },
            { device: "iPhone 13 / 13 Pro Max", service: "Screen Replacement", price: "$179-$229", timeEstimate: "45 min" },
            { device: "iPhone 12 / 12 Pro", service: "Screen Replacement", price: "$149-$179", timeEstimate: "30 min" },
            { device: "iPhone 11 / XR / XS", service: "Screen Replacement", price: "$109-$129", timeEstimate: "30 min" },
            { device: "iPhone 8 / SE", service: "Screen Replacement", price: "$89", timeEstimate: "30 min" },
            { device: "iPhone (any)", service: "Battery Replacement", price: "$79-$99", timeEstimate: "30 min" },
            { device: "iPhone (any)", service: "Charging Port Repair", price: "$89", timeEstimate: "1 hour" },
            { device: "iPhone (any)", service: "Water Damage Diagnostic", price: "$49 (free if repaired)", timeEstimate: "24-48 hrs" },
          ],
        },
        {
          id: "android",
          title: "Android & Samsung",
          description: "Samsung, Google Pixel, OnePlus, and other Android brands.",
          items: [
            { device: "Samsung Galaxy S24 / S23 / S22", service: "Screen Replacement", price: "$199-$269", timeEstimate: "1 hour" },
            { device: "Samsung Galaxy A-Series", service: "Screen Replacement", price: "$129-$179", timeEstimate: "1 hour" },
            { device: "Google Pixel 8 / 7 / 6", service: "Screen Replacement", price: "$179-$249", timeEstimate: "1 hour" },
            { device: "OnePlus (recent models)", service: "Screen Replacement", price: "$179-$229", timeEstimate: "1 hour" },
            { device: "Android (any)", service: "Battery Replacement", price: "$79-$129", timeEstimate: "45 min" },
            { device: "Android (any)", service: "Charging Port Repair", price: "$89-$129", timeEstimate: "1 hour" },
          ],
        },
        {
          id: "tablets",
          title: "Tablets",
          description: "iPad, iPad Pro, Galaxy Tab, Surface.",
          items: [
            { device: "iPad Pro 12.9\"", service: "Screen Replacement", price: "$329", timeEstimate: "2-3 hrs" },
            { device: "iPad Pro 11\"", service: "Screen Replacement", price: "$279", timeEstimate: "2-3 hrs" },
            { device: "iPad Air / iPad", service: "Screen Replacement", price: "$199", timeEstimate: "2 hrs" },
            { device: "iPad Mini", service: "Screen Replacement", price: "$179", timeEstimate: "2 hrs" },
            { device: "iPad (any)", service: "Battery Replacement", price: "$129-$179", timeEstimate: "2 hrs" },
            { device: "Galaxy Tab / Surface", service: "Screen Replacement", price: "$179-$329", timeEstimate: "2-3 hrs" },
          ],
        },
        {
          id: "macbook",
          title: "MacBook Repairs",
          description: "Apple MacBook line — Pro, Air, all generations.",
          items: [
            { device: "MacBook Pro 14\" / 16\" (M-series)", service: "Screen Replacement", price: "$649-$749", timeEstimate: "1-2 days" },
            { device: "MacBook Air M1/M2/M3", service: "Screen Replacement", price: "$499", timeEstimate: "1-2 days" },
            { device: "MacBook Pro (Intel)", service: "Screen Replacement", price: "$429", timeEstimate: "1-2 days" },
            { device: "MacBook (any)", service: "Battery Replacement", price: "$179-$249", timeEstimate: "Same day" },
            { device: "MacBook (any)", service: "Keyboard Repair", price: "$199-$329", timeEstimate: "1 day" },
            { device: "MacBook (any)", service: "Liquid Damage Diagnostic", price: "$99 (credited if repaired)", timeEstimate: "24-48 hrs" },
            { device: "MacBook (any)", service: "Logic Board Repair", price: "Quote required", timeEstimate: "3-5 days" },
            { device: "MacBook (any)", service: "Trackpad Repair", price: "$149-$229", timeEstimate: "Same day" },
          ],
        },
        {
          id: "windows-laptop",
          title: "Windows Laptop Repairs",
          description: "Dell, HP, Lenovo, ASUS, Acer, gaming laptops.",
          items: [
            { device: "Standard Laptop", service: "Screen Replacement", price: "$199-$329", timeEstimate: "1-2 days" },
            { device: "Gaming Laptop", service: "Screen Replacement", price: "$329-$499", timeEstimate: "2-3 days" },
            { device: "Laptop (any)", service: "Battery Replacement", price: "$129-$199", timeEstimate: "Same day" },
            { device: "Laptop (any)", service: "Keyboard Replacement", price: "$149-$249", timeEstimate: "Same day" },
            { device: "Laptop (any)", service: "Hard Drive / SSD Upgrade", price: "$99 + part", timeEstimate: "1 hour" },
            { device: "Laptop (any)", service: "RAM Upgrade", price: "$49 + part", timeEstimate: "30 min" },
            { device: "Laptop (any)", service: "Slow Performance Tune-Up", price: "$79", timeEstimate: "1-2 hrs" },
            { device: "Laptop (any)", service: "Virus / Malware Removal", price: "$99", timeEstimate: "1-2 hrs" },
            { device: "Laptop (any)", service: "Liquid Damage Diagnostic", price: "$99 (credited if repaired)", timeEstimate: "24-48 hrs" },
          ],
        },
        {
          id: "desktop",
          title: "Desktop Computer Repairs",
          description: "PCs, iMacs, gaming desktops, custom builds.",
          items: [
            { device: "Desktop PC", service: "Won't Boot Diagnostic", price: "FREE", timeEstimate: "30 min" },
            { device: "Desktop PC", service: "Power Supply Replacement", price: "$99 + part", timeEstimate: "1 hour" },
            { device: "Desktop PC", service: "Hard Drive / SSD Upgrade", price: "$99 + part", timeEstimate: "1 hour" },
            { device: "Desktop PC", service: "GPU Installation/Replacement", price: "$99 + part", timeEstimate: "1 hour" },
            { device: "Desktop PC", service: "Virus / Malware Removal", price: "$129", timeEstimate: "1-2 hrs" },
            { device: "Desktop PC", service: "Slow Performance Tune-Up", price: "$99", timeEstimate: "1-2 hrs" },
            { device: "Desktop PC", service: "Custom Build Service", price: "Quote required", timeEstimate: "2-3 days" },
            { device: "iMac", service: "Screen Replacement", price: "$499-$799", timeEstimate: "2-3 days" },
            { device: "iMac", service: "Hard Drive Replacement", price: "$199-$349", timeEstimate: "1-2 days" },
          ],
        },
        {
          id: "watches",
          title: "Smartwatch Repairs",
          description: "Apple Watch, Galaxy Watch, Garmin, Fitbit.",
          items: [
            { device: "Apple Watch (recent)", service: "Screen Replacement", price: "$179-$249", timeEstimate: "2-3 days" },
            { device: "Apple Watch (older)", service: "Screen Replacement", price: "$129-$179", timeEstimate: "2-3 days" },
            { device: "Apple Watch (any)", service: "Battery Replacement", price: "$99", timeEstimate: "1-2 days" },
            { device: "Galaxy Watch", service: "Screen Replacement", price: "$129-$179", timeEstimate: "2-3 days" },
            { device: "Smartwatch (any)", service: "Button / Crown Repair", price: "$79-$129", timeEstimate: "1 day" },
          ],
        },
        {
          id: "data-services",
          title: "Data Recovery & Services",
          description: "Recover lost data from any device.",
          items: [
            { device: "Phone / Tablet", service: "Data Recovery (basic)", price: "$49-$199", timeEstimate: "1-2 days" },
            { device: "Hard Drive (working)", service: "Data Recovery", price: "$99-$199", timeEstimate: "1-2 days" },
            { device: "Hard Drive (failed)", service: "Data Recovery", price: "Quote required", timeEstimate: "5-10 days" },
            { device: "Any Device", service: "Data Backup Service", price: "$49", timeEstimate: "1-2 hrs" },
            { device: "Any Device", service: "Data Transfer (old to new)", price: "$49-$99", timeEstimate: "1-2 hrs" },
          ],
        },
        {
          id: "other",
          title: "Other Services",
          items: [
            { device: "Any Device", service: "Free Diagnostic", price: "FREE", timeEstimate: "15-30 min" },
            { device: "Any Device", service: "Software / Settings Reset", price: "$39", timeEstimate: "30 min" },
            { device: "Any Device", service: "Mail-In Repair (shipping)", price: "+$15 each way", timeEstimate: "+2-3 days" },
            { device: "Any Device", service: "Rush Service (when possible)", price: "+$50", timeEstimate: "Priority" },
          ],
        },
      ],
      disclaimer: "Prices reflect typical OEM-quality parts. Premium (OLED) screens available for iPhones at +$30-$50. Final price confirmed at drop-off after diagnostic. Repairs outside warranty conditions billed at standard rate. Parts ordering may extend timeline for some laptop and desktop repairs.",
      ctaBanner: {
        headline: "Don't See Your Device?",
        subheadline: "Call us at (555) 345-6789 with your device model and issue. Most repairs we can quote in 60 seconds.",
        ctaLabel: "Call (555) 345-6789",
        ctaHref: "tel:5553456789",
      },
    }

### Contact Page

    contact: {
      meta: {
        title: "Contact QuickFix Tech — Walk In or Get a Quote",
        description: "Visit our shop or call (555) 345-6789. Open Mon-Sat 9 AM - 8 PM, Sun 11 AM - 6 PM. No appointment needed.",
        ogImage: "/images/og/contact.svg",
      },
      hero: {
        headline: "Walk In or Get in Touch",
        subheadline: "We're open 7 days a week. No appointment needed for most repairs. Or send a question and we'll respond within an hour during business hours.",
      },
      form: {
        nameLabel: "Your Name",
        emailLabel: "Email",
        companyLabel: "Phone (optional)",
        phoneLabel: "Device & Issue",
        serviceLabel: "What's wrong?",
        serviceOptions: [
          "Phone — Cracked screen",
          "Phone — Battery / charging",
          "Phone — Water damage",
          "Tablet — Screen / battery",
          "Laptop — Screen / battery",
          "Laptop — Slow / virus",
          "Desktop — Hardware issue",
          "Desktop — Slow / virus",
          "Smartwatch repair",
          "Data recovery",
          "Mail-in repair quote",
          "Other",
        ],
        budgetLabel: "Urgency",
        budgetOptions: [
          "Same-day (walking in today)",
          "Within 1-2 days",
          "This week",
          "Just getting a quote",
        ],
        messageLabel: "Tell us about the device and issue",
        submitLabel: "Send Message",
      },
      info: {
        email: "hello@quickfixtech.com",
        bookCallLabel: "Or Call Us",
        calendlyPlaceholderText: "Walk-in only — no appointments needed",
        location: "456 Tech Avenue, [City], TX 75001",
      },
      faq: {
        headline: "Quick Answers",
        items: [
          {
            question: "What are your hours?",
            answer: "Mon-Sat 9 AM - 8 PM, Sun 11 AM - 6 PM. Closed Christmas, New Year's Day, and Thanksgiving. Walk-ins welcome anytime during business hours.",
          },
          {
            question: "Do I need an appointment?",
            answer: "No — we're walk-in friendly. Most days you'll be helped within 10 minutes of arriving. If we're slammed, we'll give you an honest wait estimate.",
          },
          {
            question: "Is there parking?",
            answer: "Yes — free 2-hour parking lot directly in front. Street parking on Tech Avenue is metered (2-hour max).",
          },
          {
            question: "What payment methods do you accept?",
            answer: "Cash, all major credit cards (Visa, MC, Amex, Discover), Apple Pay, Google Pay, and Zelle. No checks.",
          },
        ],
      },
    }

## Phase 4: NEW Components

### 1. components/sections/PricingMatrixSection.tsx

A reusable pricing display:

- Section heading + subheadline
- For each category in pricing.categories:
  - Category heading (H3) with anchor id matching category.id
  - Optional description
  - Table with columns: Device | Service | Time | Price (4 cols desktop, stacked card layout mobile)
  - Subtle alternating row backgrounds
  - Rows use design tokens (no hardcoded colors)
- Below all categories: disclaimer paragraph
- Used on /pricing page

### 2. components/sections/QuoteCalculator.tsx

Interactive client-side widget:

- Two dropdowns: Device + Service
- On selection, looks up price + time from hardcoded mapping
- Shows: Price, Estimated Time, "Walk In Today" CTA button
- If "Other" / unmapped combo selected, shows: "Call us at (555) 345-6789 for a custom quote"
- Used in homepage hero (right side desktop, below hero on mobile) AND embedded on /pricing page top
- Uses `"use client"` directive — interactive

Hardcoded pricing mapping (covers common combos):

    const QUOTE_DATA: Record<string, Record<string, string>> = {
      "iPhone 15": {
        "Screen Replacement": "$229 · 45 min",
        "Battery Replacement": "$99 · 30 min",
        "Charging Port": "$89 · 1 hr",
      },
      "iPhone 14": {
        "Screen Replacement": "$199 · 45 min",
        "Battery Replacement": "$89 · 30 min",
        "Charging Port": "$89 · 1 hr",
      },
      "iPhone 13 / Older": {
        "Screen Replacement": "$129-$179 · 30 min",
        "Battery Replacement": "$79-$89 · 30 min",
        "Charging Port": "$89 · 1 hr",
      },
      "Samsung Galaxy": {
        "Screen Replacement": "$179-$269 · 1 hr",
        "Battery Replacement": "$129 · 45 min",
        "Charging Port": "$129 · 1 hr",
      },
      "iPad Pro": {
        "Screen Replacement": "$279-$329 · 2-3 hrs",
        "Battery Replacement": "$179 · 2 hrs",
      },
      "iPad / Tablet": {
        "Screen Replacement": "$179-$199 · 2 hrs",
        "Battery Replacement": "$129 · 2 hrs",
      },
      "MacBook Pro": {
        "Screen Replacement": "$649+ · 1-2 days",
        "Battery Replacement": "$249 · same day",
        "Keyboard Repair": "$199+ · 1 day",
      },
      "MacBook Air": {
        "Screen Replacement": "$499 · 1-2 days",
        "Battery Replacement": "$199 · same day",
        "Keyboard Repair": "$199+ · 1 day",
      },
      "Windows Laptop": {
        "Screen Replacement": "$199-$329 · 1-2 days",
        "Battery Replacement": "$149 · same day",
        "Slow Performance": "$79 · 1-2 hrs",
      },
      "Desktop PC": {
        "Won't Boot Diagnostic": "FREE · 30 min",
        "Slow Performance": "$99 · 1-2 hrs",
        "Virus Removal": "$129 · 1-2 hrs",
      },
      "Apple Watch": {
        "Screen Replacement": "$179-$249 · 2-3 days",
        "Battery Replacement": "$99 · 1-2 days",
      },
    };

Layout:
- Title: "Get an Instant Quote"
- Subtitle: "Pick your device + issue. We'll give you a price right now."
- Device dropdown (sorted: phones, tablets, laptops, desktops, watches)
- Service dropdown (filtered based on device — only show services that exist for selected device)
- On selection, show result card with price + time + "Walk In Today" CTA
- Style: prominent border, subtle gradient bg, electric blue accents

### 3. components/sections/StickyCallButton.tsx

Mobile-only floating call button:

- Shows ONLY on screens < 768px (use Tailwind `lg:hidden md:hidden` or media query)
- Position: fixed bottom-right (bottom-6 right-6)
- Floating circle with phone icon (Lucide PhoneCall icon)
- Background: electric blue (var(--color-brand-primary))
- Click: triggers tel:5553456789
- Subtle pulse animation (CSS keyframes — soft scale 1 to 1.05 every 2s)
- Always visible while scrolling on mobile
- Uses `"use client"` directive
- z-index high (50+)

### 4. components/sections/HoursLocationCard.tsx

Compact card:

- 3-column desktop, stacked mobile
- Column 1: Hours table (Mon-Sat | Sun)
- Column 2: Location (address with map pin icon, "Get Directions" link to Google Maps)
- Column 3: Phone/Email (click-to-call + email link)
- Used on homepage and contact page

## Phase 5: Pages

### /app/page.tsx (Home)

Sections in order:
1. Hero (with QuoteCalculator widget on right side desktop, below hero on mobile)
2. StickyCallButton (mobile only, sticky)
3. Stats
4. Services (5 cards)
5. Why Choose Us (4 cards)
6. Process (4 steps)
7. HoursLocationCard
8. FAQ
9. CTA Banner

### /app/services/page.tsx

5 service detail sections (alternating L/R):
- Phone Repair detail
- Tablet Repair detail
- Laptop Repair detail
- Computer Repair detail
- Smartwatch Repair detail

Each with features list, common issues, average pricing range.

### /app/pricing/page.tsx (NEW)

- Hero
- QuoteCalculator embedded near top
- PricingMatrixSection (full matrix with all 9 categories)
- Disclaimer
- CTA banner

### /app/about/page.tsx

- Hero
- Story section
- Mission section
- Values section (3 cards)
- Stats section
- HoursLocationCard
- CTA banner

### /app/contact/page.tsx

- Hero
- 2-column: contact form + info card
- HoursLocationCard with map placeholder
- FAQ section

## Phase 6: Header + Logo

In Header component:

    import { Wrench } from "lucide-react";
    
    <Link href="/" className="flex items-center gap-2">
      <Wrench className="h-6 w-6 text-[var(--color-brand-primary)]" />
      <span className="font-bold text-xl">QuickFix Tech</span>
    </Link>

CTA button: "Get a Quote" linking to /pricing.

## Phase 7: Update Icon Map

In `lib/icons.ts`, ensure these icons are imported and registered (replace agency-specific icons):

- Smartphone (phones)
- Phone (alternative phone)
- Tablet (tablets)
- Laptop (laptops)
- Monitor (desktops)
- Watch (smartwatches)
- Wrench (tools/repair)
- Clock (timing)
- DollarSign (pricing)
- ShieldCheck (warranty)
- Award (quality)
- Eye (transparency)
- Zap (speed)
- Users
- MapPin (location)
- PhoneCall (call action)
- HardDrive (data)
- Cpu (hardware)

## Phase 8: SEO + Schema

Update layout.tsx metadata:

    title: {
      template: "%s | QuickFix Tech",
      default: "QuickFix Tech — Same-Day Phone, Laptop & Computer Repair in [City]",
    },
    description: "Phones, laptops, computers, tablets, smartwatches — fixed fast. Lifetime warranty on screens. Walk in today. (555) 345-6789",

JSON-LD schema homepage:
- @type: "LocalBusiness"
- priceRange: "$$"
- openingHours: ["Mo-Sa 09:00-20:00", "Su 11:00-18:00"]
- areaServed: city/region

Update OG SVG images at /public/images/og/ with QuickFix Tech branding (electric blue background, "QuickFix Tech" title, "Phones · Laptops · Computers — Fixed Fast" subtitle).

Update /public/manifest.json:
- name: "QuickFix Tech"
- short_name: "QuickFix"
- description: "Same-day tech repair — phones, laptops, computers"
- theme_color: "#3B82F6"

## Build Order

Strict execution order:

1. Phase 1: Theme tweaks (gold → electric blue + orange) in globals.css
2. Phase 1: Update favicon SVGs (5 files)
3. Phase 1: Update theme-color meta in layout.tsx
4. Phase 2: Delete agency content (portfolio, blog, related files — see complete list)
5. Phase 2: Update package.json scripts (remove RSS)
6. Phase 3: Update site-content.ts with QuickFix Tech content (top fields, nav, footer, home, about, contact)
7. Phase 3: Add PricingPageContent interface + full pricing data
8. Phase 7: Update icon map (lib/icons.ts) with tech-relevant icons
9. Phase 4: Build QuoteCalculator component (with hardcoded pricing data)
10. Phase 4: Build PricingMatrixSection component
11. Phase 4: Build StickyCallButton component (mobile only)
12. Phase 4: Build/verify HoursLocationCard component
13. Phase 5: Create /app/pricing/page.tsx
14. Phase 5: Update /app/page.tsx (homepage with QuoteCalculator + StickyCallButton)
15. Phase 5: Update /app/services/page.tsx (5 service detail sections)
16. Phase 5: Update /app/about/page.tsx
17. Phase 5: Update /app/contact/page.tsx
18. Phase 6: Update Header logo (Wrench icon + "QuickFix Tech")
19. Update Footer with QuickFix branding
20. Phase 8: Update layout.tsx metadata + JSON-LD schema
21. Update OG SVG images at /public/images/og/
22. Update /public/manifest.json
23. Update story.svg and any about images placeholders
24. Run npx tsc --noEmit (must be clean)
25. Run npm run build (must succeed, expect 5 static pages: /, /services, /pricing, /about, /contact)

## After Completion

Provide:
1. Summary of changes per phase
2. Final route list (5 pages)
3. tsc --noEmit status
4. npm run build success + page count
5. Confirmation QuoteCalculator dropdowns work
6. Any issues encountered

Pause for visual review before deployment.

## Important

- Do NOT use bash heredocs for SVG creation — use Write tool directly
- Theme stays dark — only accents change (gold → electric blue + orange)
- Provide checkpoint updates after major phases (1-3, 4, 5, 6-8)
- Keep design system architecture (CSS variables in globals.css)
- StickyCallButton must use "use client" directive (interactive)
- QuoteCalculator must use "use client" directive (interactive)
- Test the QuoteCalculator dropdowns work properly before considering complete
- Service cards now 5 (not 4) — verify ServicesSection grid renders cleanly
- This is a SUBSTANTIAL transformation — token-heavy. If session limits hit, summarize state and resume
