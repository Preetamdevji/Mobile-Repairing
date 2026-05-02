/**
 * site-content.ts — single source of truth for ALL page copy.
 */

// ─── Shared primitive types ────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface MetaTags {
  title: string;
  description: string;
  ogImage: string;
}

export interface CTABannerContent {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ValueProp {
  icon: string;
  title: string;
  description: string;
}

// ─── Nav ──────────────────────────────────────────────────────────────────

export interface NavContent {
  logo: string;
  items: NavItem[];
  ctaLabel: string;
  ctaHref: string;
}

// ─── Footer ───────────────────────────────────────────────────────────────

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface FooterContent {
  tagline: string;
  servicesLinks: NavItem[];
  companyLinks: NavItem[];
  contactEmail: string;
  copyright: string;
  socialLinks: SocialLink[];
}

// ─── Home ─────────────────────────────────────────────────────────────────

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface HomePageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: NavItem;
    secondaryCta: NavItem;
    badgeText: string;
    socialProof: string;
  };
  stats: StatItem[];
  services: {
    headline: string;
    subheadline: string;
    cards: ServiceCard[];
  };
  whyUs: {
    headline: string;
    subheadline: string;
    items: ValueProp[];
  };
  process: {
    headline: string;
    steps: ProcessStep[];
  };
  faq: {
    headline: string;
    items: FAQItem[];
  };
  ctaBanner: CTABannerContent;
}

// ─── About ────────────────────────────────────────────────────────────────

export interface AboutPageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
  };
  story: {
    headline: string;
    paragraphs: string[];
    image: string;
  };
  mission: {
    headline: string;
    body: string;
  };
  values: {
    headline: string;
    subheadline: string;
    items: ValueProp[];
  };
  ctaBanner: CTABannerContent;
}

// ─── Services ─────────────────────────────────────────────────────────────

export interface ServiceDetail {
  id: string;
  icon: string;
  headline: string;
  subheadline: string;
  description: string;
  features: string[];
  commonIssues: string[];
  priceRange: string;
}

export interface ServicesPageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
  };
  services: ServiceDetail[];
  ctaBanner: CTABannerContent;
}

// ─── Pricing ──────────────────────────────────────────────────────────────

export interface PricingItem {
  device: string;
  service: string;
  price: string;
  timeEstimate?: string;
}

export interface PricingCategory {
  id: string;
  title: string;
  description?: string;
  items: PricingItem[];
}

export interface PricingPageContent {
  meta: MetaTags;
  hero: { headline: string; subheadline: string };
  categories: PricingCategory[];
  disclaimer: string;
  ctaBanner: CTABannerContent;
}

// ─── Contact ──────────────────────────────────────────────────────────────

export interface ContactPageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
  };
  form: {
    nameLabel: string;
    emailLabel: string;
    companyLabel: string;
    phoneLabel: string;
    serviceLabel: string;
    serviceOptions: string[];
    budgetLabel: string;
    budgetOptions: string[];
    messageLabel: string;
    submitLabel: string;
  };
  info: {
    email: string;
    bookCallLabel: string;
    calendlyPlaceholderText: string;
    location: string;
  };
  faq: {
    headline: string;
    items: FAQItem[];
  };
}

// ─── Root export ──────────────────────────────────────────────────────────

export interface SiteContent {
  agencyName: string;
  tagline: string;
  siteUrl: string;
  nav: NavContent;
  footer: FooterContent;
  home: HomePageContent;
  about: AboutPageContent;
  services: ServicesPageContent;
  pricing: PricingPageContent;
  contact: ContactPageContent;
}

// ─── Content ──────────────────────────────────────────────────────────────

export const siteContent: SiteContent = {
  agencyName: "QuickFix Tech",
  tagline: "Phones · Laptops · Computers — Fixed Fast.",
  siteUrl: "https://quickfix-tech.vercel.app",

  // ── Navigation ────────────────────────────────────────────────────────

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
  },

  // ── Footer ────────────────────────────────────────────────────────────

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
  },

  // ── Home ──────────────────────────────────────────────────────────────

  home: {
    meta: {
      title: "QuickFix Tech — Same-Day Phone, Laptop & Computer Repair",
      description:
        "Phones, laptops, computers, tablets, smartwatches — fixed fast. Lifetime warranty on screens. Walk in today. (555) 345-6789",
      ogImage: "/images/og/home.svg",
    },

    hero: {
      headline: "Phones · Laptops · Computers — Fixed Fast.",
      subheadline:
        "Same-day repairs for any device. Phones, tablets, laptops, desktop computers, smartwatches. Transparent pricing, lifetime warranty on screens.",
      primaryCta: { label: "Get Instant Quote", href: "/pricing" },
      secondaryCta: { label: "Walk In Today", href: "/contact" },
      badgeText: "Local Tech Repair · Open Today",
      socialProof: "10,000+ devices fixed since 2019 · 4.9★ Google rating",
    },

    stats: [
      { value: "10,000+", label: "Devices Repaired" },
      { value: "30 min", label: "Average Repair Time" },
      { value: "Lifetime", label: "Screen Warranty" },
      { value: "4.9★", label: "Google Rating" },
    ],

    services: {
      headline: "We Fix Everything",
      subheadline:
        "Phones, tablets, laptops, computers, smartwatches — same-day repairs, original parts, lifetime warranty on screens.",
      cards: [
        {
          id: "phones",
          icon: "Smartphone",
          title: "Phone Repair",
          description:
            "iPhone, Samsung, Google Pixel, OnePlus. Cracked screens, batteries, charging ports, water damage — all major brands.",
          href: "/services#phones",
        },
        {
          id: "tablets",
          icon: "Tablet",
          title: "Tablet Repair",
          description:
            "iPad, iPad Pro, Galaxy Tab, Surface. Screens, batteries, charging issues — same-day on most models.",
          href: "/services#tablets",
        },
        {
          id: "laptops",
          icon: "Laptop",
          title: "Laptop Repair",
          description:
            "MacBook, Windows laptops, gaming laptops. Screens, batteries, keyboards, liquid damage, slow performance.",
          href: "/services#laptops",
        },
        {
          id: "desktops",
          icon: "Monitor",
          title: "Computer Repair",
          description:
            "Desktop PCs and iMacs. Hardware upgrades, virus removal, slow performance, won't boot, data recovery.",
          href: "/services#desktops",
        },
        {
          id: "watches",
          icon: "Watch",
          title: "Smartwatch Repair",
          description:
            "Apple Watch, Galaxy Watch, Garmin. Screen replacement, battery, button repair.",
          href: "/services#watches",
        },
      ],
    },

    whyUs: {
      headline: "Why 10,000+ Customers Trust Us",
      subheadline: "Fast, fair, and warrantied — that's the QuickFix Tech difference.",
      items: [
        {
          icon: "Clock",
          title: "Same-Day Service",
          description:
            "Most repairs done in 30-90 minutes. Walk in before 6 PM, walk out same day with a fixed device.",
        },
        {
          icon: "DollarSign",
          title: "Transparent Pricing",
          description:
            "Upfront prices on our pricing page. Free diagnostic. No hidden fees. No obligation if you decide not to repair.",
        },
        {
          icon: "ShieldCheck",
          title: "Lifetime Screen Warranty",
          description:
            "If your replacement screen fails (not new damage), we replace it free — for as long as you own the device.",
        },
        {
          icon: "Award",
          title: "Quality Parts",
          description:
            "OEM-quality parts. Genuine batteries. Trained technicians. We use what we'd put in our own devices.",
        },
      ],
    },

    process: {
      headline: "How It Works",
      steps: [
        {
          number: "01",
          title: "Get Quote",
          description:
            "Use our pricing page or call us. Most repair quotes are instant. No appointment needed.",
        },
        {
          number: "02",
          title: "Walk In",
          description:
            "Stop by during business hours. Free diagnostic, even if you don't proceed with repair.",
        },
        {
          number: "03",
          title: "We Fix It",
          description:
            "Most repairs done while you wait — usually 30-90 minutes. Grab coffee next door, we'll text you.",
        },
        {
          number: "04",
          title: "Lifetime Warranty",
          description:
            "Every screen replacement comes with our lifetime warranty. Issues later? Bring it back.",
        },
      ],
    },

    faq: {
      headline: "Common Questions",
      items: [
        {
          question: "What devices do you repair?",
          answer:
            "Smartphones (iPhone, Android), tablets (iPad, Galaxy Tab, Surface), laptops (MacBook, Windows, gaming), desktop computers (PC, iMac), and smartwatches (Apple Watch, Galaxy Watch). If it has a screen and a battery, we probably fix it.",
        },
        {
          question: "How long does a screen replacement take?",
          answer:
            "Phones: 30-45 minutes. Tablets: 1-3 hours. Laptops: 1-2 days (parts often need ordering). MacBooks: 1-2 days. We'll give you an exact estimate when you drop off.",
        },
        {
          question: "Do you use original parts?",
          answer:
            "We use OEM-quality parts. For iPhones, we offer both standard (LCD) and premium (OLED) screen options. For laptops, we source genuine batteries and OEM-quality components. Ask your technician what's right for your device.",
        },
        {
          question: "What's covered under your lifetime warranty?",
          answer:
            "Our lifetime warranty covers manufacturing defects on replaced screens — for as long as you own the device. Damage from drops, water, or new accidents isn't covered, but warranty customers get discounted re-repairs.",
        },
        {
          question: "Can I get a quote without bringing in my device?",
          answer:
            "Yes — visit our Pricing page for instant quotes. For complex laptop or desktop issues, call us at (555) 345-6789 with your device model and we'll quote over the phone.",
        },
        {
          question: "What if my device can't be repaired?",
          answer:
            "If we diagnose and it can't be repaired (or repair costs more than the device is worth), we'll tell you straight — no charge for the diagnostic. We can also help with data recovery and trade-in options.",
        },
        {
          question: "Do you offer mail-in repair?",
          answer:
            "Yes for customers outside [City]. Email hello@quickfixtech.com with your device and issue, and we'll send a prepaid shipping label. Most mail-in repairs completed within 2-3 days of receiving the device.",
        },
        {
          question: "Do you remove viruses and malware?",
          answer:
            "Yes — we offer virus removal and system cleanup for both Windows PCs and Macs. Includes malware scan, performance optimization, and basic data backup if needed. Usually $79-$129.",
        },
      ],
    },

    ctaBanner: {
      headline: "Need a Repair? Walk In Today.",
      subheadline:
        "We're open until 8 PM. Most repairs done same-day. Get an instant quote first or come straight in.",
      ctaLabel: "Get Instant Quote",
      ctaHref: "/pricing",
    },
  },

  // ── About ─────────────────────────────────────────────────────────────

  about: {
    meta: {
      title: "About QuickFix Tech",
      description:
        "Local tech repair shop in [City] since 2019. Phones, laptops, computers — fast, fair, warrantied repairs from trained technicians.",
      ogImage: "/images/og/about.svg",
    },

    hero: {
      headline: "Local Tech Repair, Done Right",
      subheadline:
        "QuickFix Tech has been [City]'s go-to repair shop since 2019. Trained technicians, real warranties, fair prices — for every device you own.",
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
          description:
            "Upfront pricing, free diagnostics, honest assessments. If your device isn't worth fixing, we'll tell you straight.",
        },
        {
          icon: "Award",
          title: "Quality",
          description:
            "OEM parts, certified technicians, lifetime warranty on screens. We do it right the first time.",
        },
        {
          icon: "Clock",
          title: "Speed",
          description:
            "Most repairs done in 30-90 minutes. We respect your time — you didn't budget two days without your phone or laptop.",
        },
      ],
    },

    ctaBanner: {
      headline: "Walk In, Walk Out Working.",
      subheadline: "Open Mon-Sat 9 AM - 8 PM, Sun 11 AM - 6 PM. No appointment needed.",
      ctaLabel: "Get Directions",
      ctaHref: "/contact",
    },
  },

  // ── Services ──────────────────────────────────────────────────────────

  services: {
    meta: {
      title: "Repair Services — QuickFix Tech",
      description:
        "Phone, tablet, laptop, computer, and smartwatch repair. Same-day service, OEM parts, lifetime warranty on screens.",
      ogImage: "/images/og/services.svg",
    },

    hero: {
      headline: "Repair Services",
      subheadline:
        "Every device category. Same-day where possible. Lifetime warranty on screens. Transparent pricing before we start.",
    },

    services: [
      {
        id: "phones",
        icon: "Smartphone",
        headline: "Phone Repair",
        subheadline: "Your phone back in your hands today.",
        description:
          "We repair all major smartphone brands — iPhone, Samsung Galaxy, Google Pixel, OnePlus, and more. Most phone repairs are completed in 30-45 minutes while you wait.",
        features: [
          "Screen replacement (LCD & OLED options for iPhone)",
          "Battery replacement — restore all-day battery life",
          "Charging port repair — fix slow or no charging",
          "Water damage diagnostic and repair",
          "Back glass replacement",
          "Camera lens and module replacement",
          "Speaker and microphone repair",
        ],
        commonIssues: [
          "Cracked or shattered screen",
          "Battery drains too fast",
          "Won't charge or charges slowly",
          "Dropped in water",
          "Camera not focusing",
        ],
        priceRange: "$79 – $279",
      },
      {
        id: "tablets",
        icon: "Tablet",
        headline: "Tablet Repair",
        subheadline: "iPad, Galaxy Tab, Surface — fixed same-day.",
        description:
          "Tablet screens are trickier than phones, but our technicians handle all major models. iPad, iPad Pro, Galaxy Tab, Microsoft Surface — most repaired same-day.",
        features: [
          "Screen replacement for all iPad models",
          "Battery replacement",
          "Charging port repair",
          "Home button and Touch ID repair",
          "Galaxy Tab and Surface screen replacement",
          "Keyboard connector repair",
          "Back shell replacement",
        ],
        commonIssues: [
          "Cracked or broken screen",
          "Battery won't hold charge",
          "Won't charge",
          "Touch screen unresponsive",
          "Won't turn on",
        ],
        priceRange: "$129 – $329",
      },
      {
        id: "laptops",
        icon: "Laptop",
        headline: "Laptop Repair",
        subheadline: "MacBook or Windows — we fix both.",
        description:
          "From MacBook Pro screen replacements to Windows laptop keyboard swaps, our technicians handle the full range of laptop repairs. Most parts arrive next day.",
        features: [
          "Screen replacement (MacBook, Dell, HP, Lenovo, ASUS, gaming laptops)",
          "Battery replacement — same-day on most models",
          "Keyboard replacement",
          "Liquid damage diagnostic and repair",
          "Hard drive / SSD upgrade",
          "RAM upgrade",
          "Slow performance tune-up",
          "Logic board / motherboard repair",
          "Trackpad replacement",
        ],
        commonIssues: [
          "Cracked or dim screen",
          "Battery not charging or dies fast",
          "Keys stopped working",
          "Spilled liquid on keyboard",
          "Running slow",
          "Won't turn on",
        ],
        priceRange: "$79 – $749",
      },
      {
        id: "desktops",
        icon: "Monitor",
        headline: "Computer Repair",
        subheadline: "Desktop PCs and iMacs — hardware and software.",
        description:
          "Desktop computers and iMacs — we handle hardware upgrades, virus removal, slow performance, won't boot, and full custom builds. Drop off or we can do a bench diagnostic.",
        features: [
          "Won't boot diagnostic (FREE)",
          "Virus and malware removal",
          "Slow performance tune-up",
          "Hard drive / SSD upgrade",
          "GPU installation or replacement",
          "Power supply replacement",
          "iMac screen replacement",
          "Custom PC build service",
          "Data recovery",
        ],
        commonIssues: [
          "Won't turn on or boot",
          "Running extremely slow",
          "Virus or malware infection",
          "Random shutdowns",
          "No display output",
          "Overheating",
        ],
        priceRange: "FREE – $799",
      },
      {
        id: "watches",
        icon: "Watch",
        headline: "Smartwatch Repair",
        subheadline: "Apple Watch, Galaxy Watch, Garmin.",
        description:
          "Smartwatch screens are delicate — but replaceable. We repair Apple Watch, Samsung Galaxy Watch, and Garmin units. Parts typically arrive within 1-2 days.",
        features: [
          "Screen replacement for all Apple Watch generations",
          "Battery replacement",
          "Crown and button repair",
          "Galaxy Watch screen replacement",
          "Garmin screen replacement",
          "Band connector repair",
          "Charging port repair",
        ],
        commonIssues: [
          "Cracked or shattered screen",
          "Battery dies too fast",
          "Crown or buttons not responding",
          "Won't charge",
          "Screen flicker or dead pixels",
        ],
        priceRange: "$79 – $249",
      },
    ],

    ctaBanner: {
      headline: "Don't See Your Device?",
      subheadline:
        "Call us at (555) 345-6789 with your device model and issue. Most repairs we can quote in 60 seconds.",
      ctaLabel: "Call (555) 345-6789",
      ctaHref: "tel:5553456789",
    },
  },

  // ── Pricing ───────────────────────────────────────────────────────────

  pricing: {
    meta: {
      title: "Repair Pricing — QuickFix Tech",
      description:
        "Transparent pricing for phone, tablet, laptop, and computer repairs. Screens, batteries, water damage, virus removal — all upfront prices.",
      ogImage: "/images/og/portfolio.svg",
    },
    hero: {
      headline: "Transparent Repair Pricing",
      subheadline:
        "Most repairs done same-day. Lifetime warranty on screens. Prices below current as of this month — confirm at drop-off.",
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
    disclaimer:
      "Prices reflect typical OEM-quality parts. Premium (OLED) screens available for iPhones at +$30-$50. Final price confirmed at drop-off after diagnostic. Repairs outside warranty conditions billed at standard rate. Parts ordering may extend timeline for some laptop and desktop repairs.",
    ctaBanner: {
      headline: "Don't See Your Device?",
      subheadline:
        "Call us at (555) 345-6789 with your device model and issue. Most repairs we can quote in 60 seconds.",
      ctaLabel: "Call (555) 345-6789",
      ctaHref: "tel:5553456789",
    },
  },

  // ── Contact ───────────────────────────────────────────────────────────

  contact: {
    meta: {
      title: "Contact QuickFix Tech — Walk In or Get a Quote",
      description:
        "Visit our shop or call (555) 345-6789. Open Mon-Sat 9 AM - 8 PM, Sun 11 AM - 6 PM. No appointment needed.",
      ogImage: "/images/og/contact.svg",
    },

    hero: {
      headline: "Walk In or Get in Touch",
      subheadline:
        "We're open 7 days a week. No appointment needed for most repairs. Or send a question and we'll respond within an hour during business hours.",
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
          answer:
            "Mon-Sat 9 AM - 8 PM, Sun 11 AM - 6 PM. Closed Christmas, New Year's Day, and Thanksgiving. Walk-ins welcome anytime during business hours.",
        },
        {
          question: "Do I need an appointment?",
          answer:
            "No — we're walk-in friendly. Most days you'll be helped within 10 minutes of arriving. If we're slammed, we'll give you an honest wait estimate.",
        },
        {
          question: "Is there parking?",
          answer:
            "Yes — free 2-hour parking lot directly in front. Street parking on Tech Avenue is metered (2-hour max).",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "Cash, all major credit cards (Visa, MC, Amex, Discover), Apple Pay, Google Pay, and Zelle. No checks.",
        },
      ],
    },
  },
};
