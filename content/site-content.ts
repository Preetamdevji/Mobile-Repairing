/**
 * site-content.ts — single source of truth for ALL page copy.
 *
 * Rules:
 *  - Every string marked [PLACEHOLDER] must be replaced before launch.
 *  - SEO fields: title < 60 chars, description < 160 chars.
 *  - The gold-gradient headline rule: ONE h1 per page (hero), MAX one h2
 *    accent per page. Do not apply gradient text to body copy.
 *  - ogImage paths are relative to /public.
 */

// ─── Shared primitive types ────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface MetaTags {
  title: string; // < 60 chars
  description: string; // < 160 chars
  ogImage: string; // path under /public, e.g. "/images/og/home.jpg"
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
  icon: string; // lucide-react icon name, e.g. "Zap"
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string; // path under /public/images/
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
  };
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
  icon: string; // lucide-react icon name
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
  value: string; // gold-gradient text, e.g. "100+"
  label: string;
}

export interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  href: string; // links to the service anchor on /services
}

export interface ProcessStep {
  number: string; // "01" | "02" | "03" | "04"
  title: string;
  description: string;
}

export interface HomePageContent {
  meta: MetaTags;
  hero: {
    headline: string; // gold gradient — H1
    subheadline: string;
    primaryCta: NavItem;
    secondaryCta: NavItem;
    badgeText: string;   // pre-heading label pill, e.g. "Web Agency — United States"
    socialProof: string; // micro-line below CTAs
  };
  stats: StatItem[];
  services: {
    headline: string; // max ONE gold-gradient h2 per page
    subheadline: string;
    cards: ServiceCard[];
  };
  portfolio: {
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
  };
  whyUs: {
    headline: string;
    subheadline: string;
    items: ValueProp[];
  };
  process: {
    headline: string;
    subheadline: string;
    steps: ProcessStep[];
  };
  blog: {
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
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
    headline: string; // gold-gradient accent h2
    paragraphs: string[];
    image: string; // path under /public/images/
  };
  mission: {
    headline: string; // gold gradient h2
    body: string;
  };
  values: {
    headline: string;
    subheadline: string;
    items: ValueProp[];
  };
  team: {
    headline: string;
    subheadline: string;
    members: TeamMember[];
  };
  ctaBanner: CTABannerContent;
}

// ─── Services ─────────────────────────────────────────────────────────────

export interface ServiceDetail {
  id: string; // HTML anchor id, e.g. "web-development" → /services#web-development
  icon: string;
  headline: string; // gold-gradient accent h2
  subheadline: string;
  description: string;
  features: string[];
  illustration: string; // path under /public/images/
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

// ─── Portfolio (list page only — project data is in portfolio.ts) ─────────

export interface PortfolioPageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
  };
  filterLabel: string;
  emptyStateMessage: string;
  ctaBanner: CTABannerContent;
}

// ─── Blog (list page only — post data is in blog-posts.ts) ───────────────

export interface BlogPageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
    searchPlaceholder: string;
  };
  newsletter: {
    headline: string;
    subheadline: string;
    inputPlaceholder: string;
    ctaLabel: string;
    disclaimer: string;
  };
}

// ─── Contact ──────────────────────────────────────────────────────────────

export interface ContactPageContent {
  meta: MetaTags;
  hero: {
    headline: string; // gold-gradient — h1
    subheadline: string;
  };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    serviceOptions: string[];
    budgetLabel: string;
    budgetOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    errorMessage: string;
  };
  info: {
    email: string;
    bookCallLabel: string;
    bookCallSubtext: string;
    calendlyNote: string; // shown inside the dashed-border Calendly placeholder box
    locationLabel: string;
    locationValue: string;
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
  siteUrl: string; // canonical base URL — no trailing slash
  nav: NavContent;
  footer: FooterContent;
  home: HomePageContent;
  about: AboutPageContent;
  services: ServicesPageContent;
  portfolio: PortfolioPageContent;
  blog: BlogPageContent;
  contact: ContactPageContent;
}

// ─── Content ──────────────────────────────────────────────────────────────

export const siteContent: SiteContent = {
  agencyName: "YourAgency", // TODO: replace with real agency name before launch
  tagline: "Modern websites and SEO for US small businesses",
  siteUrl: "https://example.com", // replace before deploy — also set SITE_URL in .env.local

  // ── Navigation ────────────────────────────────────────────────────────

  nav: {
    logo: "YourAgency",
    items: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Blog", href: "/blog" },
    ],
    ctaLabel: "Book a Call",
    ctaHref: "/contact",
  },

  // ── Footer ────────────────────────────────────────────────────────────

  footer: {
    tagline: "Modern websites and SEO for US small businesses — plus smart automation when you're ready to scale.",
    servicesLinks: [
      { label: "Website Development", href: "/services#web-development" },
      { label: "SEO", href: "/services#seo" },
      { label: "Content Writing", href: "/services#content-writing" },
      { label: "Graphic Design", href: "/services#graphic-design" },
    ],
    companyLinks: [
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    contactEmail: "hello@agency.com",
    copyright: `© ${new Date().getFullYear()} YourAgency. All rights reserved.`,
    socialLinks: [
      { platform: "X (Twitter)", href: "https://twitter.com/youragency", icon: "FaXTwitter" }, // TODO: real handle
      { platform: "LinkedIn", href: "https://linkedin.com/company/youragency", icon: "FaLinkedin" }, // TODO: real handle
      { platform: "Instagram", href: "https://instagram.com/youragency", icon: "FaInstagram" }, // TODO: real handle
      { platform: "Facebook", href: "https://facebook.com/youragency", icon: "FaFacebook" }, // TODO: real handle
    ],
  },

  // ── Home ──────────────────────────────────────────────────────────────

  home: {
    meta: {
      title: "Modern Websites & SEO for US Small Businesses",
      description:
        "We build fast websites, run SEO campaigns, and automate workflows for US small businesses — restaurants, clinics, retailers, service providers, and more.",
      ogImage: "/images/og/home.svg",
    },

    hero: {
      headline: "Modern Websites & SEO for US Small Businesses",
      subheadline:
        "We build fast websites, run real SEO campaigns, and add smart automation — bringing actual customers to your business, not just traffic.",
      primaryCta: { label: "Book a Free Call", href: "/contact" },
      secondaryCta: { label: "See Our Work", href: "/portfolio" },
      badgeText: "Web Agency for US Small Businesses",
      socialProof: "Trusted by small businesses across the US — clinics, cafes, retailers, and service providers",
    },

    stats: [
      { value: "100+", label: "Clients Served" },
      { value: "5★", label: "Average Rating" },
      { value: "3×", label: "Average Traffic Growth" },
      { value: "48h", label: "Average Response Time" },
    ],

    services: {
      headline: "Everything Your Business Needs to Thrive Online",
      subheadline:
        "Four core services covering everything modern small businesses need online — plus smart automations like chatbots and workflow tools when you're ready to scale.",
      cards: [
        {
          icon: "Monitor",
          title: "Website Development",
          description:
            "Fast, mobile-first websites built to convert visitors into paying customers.",
          href: "/services#web-development",
        },
        {
          icon: "Search",
          title: "SEO",
          description:
            "Get found on Google by customers who are already looking for what you offer.",
          href: "/services#seo",
        },
        {
          icon: "PenLine",
          title: "Content Writing",
          description:
            "Clear, keyword-rich copy that builds trust and ranks well in search results.",
          href: "/services#content-writing",
        },
        {
          icon: "Palette",
          title: "Graphic Design",
          description:
            "A brand identity that looks professional and stands out from local competitors.",
          href: "/services#graphic-design",
        },
      ],
    },

    portfolio: {
      headline: "Recent Work",
      subheadline: "A few projects we're proud of.",
      ctaLabel: "View All Projects →",
      ctaHref: "/portfolio",
    },

    whyUs: {
      headline: "Why Choose Us",
      subheadline:
        "We've built our agency around one client type: US small businesses that need real results, not agency jargon.",
      items: [
        {
          icon: "Target",
          title: "Small Business Specialists",
          description:
            "We focus exclusively on US small businesses — restaurants, clinics, retailers, service providers, and more. We know your customers, your budget, and what works.",
        },
        {
          icon: "Gauge",
          title: "Performance First",
          description:
            "Every site we build scores 90+ on Google Lighthouse. Speed is not optional — it's revenue.",
        },
        {
          icon: "ShieldCheck",
          title: "Transparent Pricing",
          description:
            "Flat-rate packages and clear proposals. You'll always know what you're paying for.",
        },
        {
          icon: "HeartHandshake",
          title: "Long-Term Partnership",
          description:
            "We don't disappear after launch. Ongoing support, updates, and strategy are part of how we work.",
        },
      ],
    },

    process: {
      headline: "How We Work",
      subheadline: "A clear four-step process from first call to live site.",
      steps: [
        {
          number: "01",
          title: "Discover",
          description:
            "We start with a free strategy call to understand your business, goals, and competitors.",
        },
        {
          number: "02",
          title: "Design",
          description:
            "We create wireframes and a visual design that reflects your brand and converts visitors.",
        },
        {
          number: "03",
          title: "Build",
          description:
            "Development begins. You get a staging preview to review and request changes before launch.",
        },
        {
          number: "04",
          title: "Launch & Grow",
          description:
            "We go live, submit your sitemap to Google, and start tracking rankings and traffic from day one.",
        },
      ],
    },

    blog: {
      headline: "From the Blog",
      subheadline:
        "Practical tips on websites, SEO, and marketing for US small businesses.",
      ctaLabel: "View All Posts →",
      ctaHref: "/blog",
    },

    faq: {
      headline: "Frequently Asked Questions",
      items: [
        {
          question: "How long does it take to build a website?",
          answer:
            "Most projects take 3–4 weeks from kickoff to launch. Rush delivery is available for an additional fee.",
        },
        {
          question: "What does a website cost?",
          answer:
            "Our packages start at $[X]. The exact cost depends on the number of pages, integrations, and custom features. We provide fixed-price proposals so there are no surprises.",
        },
        {
          question: "What kinds of small businesses do you work with?",
          answer:
            "We work with US small businesses across many industries — restaurants and cafes, healthcare practices (dental, chiropractic, medical), home services (plumbing, electrical, repair), retailers, salons, fitness studios, and professional service providers. If you're a US small business looking for a modern web presence, we'd love to talk.",
        },
        {
          question: "What do you need from me to get started?",
          answer:
            "We need your brand assets (logo, colors), any existing content, and access to your domain registrar. We'll handle the rest.",
        },
        {
          question: "Do you offer ongoing support after launch?",
          answer:
            "Yes. We offer monthly maintenance plans that cover software updates, security monitoring, content edits, and SEO reporting.",
        },
        {
          question: "Can you help improve a site I already have?",
          answer:
            "Absolutely. We offer site audits, redesigns, and SEO optimization for existing websites. Book a call and we'll take a look.",
        },
      ],
    },

    ctaBanner: {
      headline: "Ready to Grow Your Business Online?",
      subheadline:
        "Book a free 30-minute strategy call. No pitch, no pressure — just an honest look at what's possible for your business.",
      ctaLabel: "Book Your Free Call",
      ctaHref: "/contact",
    },
  },

  // ── About ─────────────────────────────────────────────────────────────

  about: {
    meta: {
      title: "About YourAgency — Our Story & Values",
      description:
        "Learn who we are, why we started, and what makes us different from other web agencies.",
      ogImage: "/images/og/about.svg",
    },

    hero: {
      headline: "We're a Remote Agency Built for Main Street",
      subheadline:
        "We started YourAgency because we saw small businesses getting overcharged for mediocre websites. We wanted to fix that.",
    },

    story: {
      headline: "Our Story",
      paragraphs: [
        "YourAgency was founded with a simple thesis: US small businesses deserve websites that work as hard as they do. Most agencies treat small business clients as afterthoughts — generic templates, slow turnarounds, opaque pricing. We're building the agency we wished existed.",
        "We work with all kinds of US small businesses — dental practices, cafes, repair shops, chiropractic clinics, restaurants, retailers, home service providers, and more. What our clients share isn't an industry — it's the desire to grow online with a partner who explains things in plain English and delivers what was promised.",
        "We're new, and we're transparent about it. That means you get our full attention, founder-level commitment, and pricing that reflects our focus — not our overhead. Our first clients aren't just customers; they're partners in building something different.",
      ],
      image: "/images/about/story.svg", // TODO: replace with real team/office photo
    },

    mission: {
      headline: "Our Mission",
      body: "To make professional web presence accessible to every US small business — no enterprise bloat, no opaque pricing, just sites that work and SEO that earns real revenue.",
    },

    values: {
      headline: "What We Believe",
      subheadline: "The principles we refuse to compromise on.",
      items: [
        {
          icon: "Eye",
          title: "Radical Transparency",
          description:
            "No hidden fees, no confusing reports. You always know exactly what we're doing and why.",
        },
        {
          icon: "Rocket",
          title: "Outcomes Over Deliverables",
          description:
            "A beautiful website that doesn't generate leads is a failure. We optimize for the thing that matters: your revenue.",
        },
        {
          icon: "Users",
          title: "Small Business Specialists",
          description:
            "We only work with small businesses because it means we've solved your exact problems dozens of times already.",
        },
        {
          icon: "Infinity",
          title: "Always Improving",
          description:
            "We invest in staying current so you don't have to. When best practices change, we proactively update your site.",
        },
      ],
    },

    team: {
      headline: "Meet the Team",
      subheadline: "A small, focused team with deep expertise in web development, SEO, and content for US small businesses.",
      members: [
        {
          name: "Alex Rivera",
          role: "Founder & Lead Developer",
          bio: "10+ years building websites for small businesses. Specializes in Next.js, performance optimization, and local SEO strategy.",
          avatar: "/images/about/team-1.svg", // TODO: real headshot
          socialLinks: {
            linkedin: "https://linkedin.com/in/alexrivera", // TODO: real URL
            twitter: "https://twitter.com/alexrivera", // TODO: real URL
          },
        },
        {
          name: "Jordan Lee",
          role: "SEO Strategist",
          bio: "Former agency SEO lead with a track record of ranking 50+ local service businesses in the Google Local Pack.",
          avatar: "/images/about/team-2.svg", // TODO: real headshot
          socialLinks: {
            linkedin: "https://linkedin.com/in/jordanlee", // TODO: real URL
          },
        },
        {
          name: "Casey Morgan",
          role: "Design & Content Lead",
          bio: "Brand designer and copywriter who spent 8 years at a top US digital agency before joining YourAgency.", // TODO: update
          avatar: "/images/about/team-3.svg", // TODO: real headshot
          socialLinks: {
            linkedin: "https://linkedin.com/in/caseymorgan", // TODO: real URL
            twitter: "https://twitter.com/caseymorgan", // TODO: real URL
          },
        },
      ],
    },

    ctaBanner: {
      headline: "Like What You See?",
      subheadline: "Let's talk about your project.",
      ctaLabel: "Start a Project",
      ctaHref: "/contact",
    },
  },

  // ── Services ──────────────────────────────────────────────────────────

  services: {
    meta: {
      title: "Services — YourAgency",
      description:
        "Website development, SEO, content writing, and graphic design for US small businesses.",
      ogImage: "/images/og/services.svg",
    },

    hero: {
      headline: "Services Built for Small Business Growth",
      subheadline:
        "Four core services covering websites, SEO, content, and design — plus AI automation tools (chatbots, workflow automation) when you're ready to scale operations.",
    },

    services: [
      {
        id: "web-development",
        icon: "Monitor",
        illustration: "/images/services/web-development.svg",
        headline: "Website Development",
        subheadline: "Your site should earn its keep.",
        description:
          "We build custom websites on modern stacks (Next.js, React, Tailwind CSS) that load fast, rank well, and convert visitors into leads. Every site is mobile-first, fully accessible, and comes with Google Analytics and Search Console connected out of the box.",
        features: [
          "Mobile-first, fully responsive design",
          "90+ Lighthouse performance score guaranteed",
          "On-page SEO included on every page",
          "Contact forms with email delivery setup",
          "Google Analytics + Search Console integration",
          "SSL, CDN hosting setup, and DNS management",
          "30-day post-launch support window",
        ],
      },
      {
        id: "seo",
        icon: "Search",
        illustration: "/images/services/seo.svg",
        headline: "Search Engine Optimization",
        subheadline: "Be the first result, not the tenth.",
        description:
          "Our SEO work is rooted in technical fundamentals and local search optimization. We research the keywords your customers actually use, fix the technical issues Google penalizes, and build content that earns rankings over time — not overnight promises that evaporate.",
        features: [
          "Local SEO and Google Business Profile optimization",
          "Keyword research focused on buyer-intent terms",
          "Technical SEO audit and remediation",
          "Monthly content calendar and blog strategy",
          "Link-building outreach",
          "Monthly ranking and traffic reports",
          "Core Web Vitals monitoring and fixes",
        ],
      },
      {
        id: "content-writing",
        icon: "PenLine",
        illustration: "/images/services/content-writing.svg",
        headline: "Content Writing",
        subheadline: "Words that rank and convert.",
        description:
          "Great copy does two things: it convinces humans to contact you, and it convinces Google to rank you. Our writers research your competitors, understand your service area, and produce copy that sounds like a human wrote it — because one did.",
        features: [
          "Service pages optimized for local search",
          "Blog posts targeting informational and transactional keywords",
          "Homepage and about page copywriting",
          "Meta titles and descriptions for every page",
          "Email newsletter copy",
          "Google Business Profile posts",
          "All content delivered in Google Docs for easy review",
        ],
      },
      {
        id: "graphic-design",
        icon: "Palette",
        illustration: "/images/services/graphic-design.svg",
        headline: "Graphic Design",
        subheadline: "Branding that builds trust before a word is read.",
        description:
          "Your visual identity is the first impression you make. We create logos, brand guidelines, and marketing collateral that position your business as the professional, trustworthy option in your market.",
        features: [
          "Logo design with multiple concepts and revision rounds",
          "Full brand guidelines (colors, fonts, usage rules)",
          "Business card and letterhead design",
          "Social media profile and cover images",
          "Flyer and print collateral design",
          "Website icons and custom illustrations",
          "All files delivered in editable source formats (AI, Figma)",
        ],
      },
    ],

    ctaBanner: {
      headline: "Ready to Talk?",
      subheadline:
        "Book a free 15-minute call. We'll give you a straight answer on whether we're a fit — and if not, we'll point you somewhere better.",
      ctaLabel: "Book a Free Call",
      ctaHref: "/contact",
    },
  },

  // ── Portfolio ─────────────────────────────────────────────────────────

  portfolio: {
    meta: {
      title: "Sample Projects — YourAgency",
      description:
        "Concept projects showcasing our approach for various US small business industries — dental practices, cafes, repair shops, and more. Real client case studies coming soon.",
      ogImage: "/images/og/portfolio.svg",
    },

    hero: {
      headline: "Our Work",
      // TODO: When 3+ case studies exist, simplify subheadline to focus on real work.
      subheadline:
        "Concept designs across industries we've worked with — dental, mobile repair, hospitality, and more. Real client case studies will appear here as we partner with our founding clients.",
    },

    filterLabel: "Filter by:",
    emptyStateMessage:
      "No projects match the selected filter. Try selecting a different category.",

    ctaBanner: {
      headline: "Want Results Like These?",
      subheadline: "Let's talk about your project.",
      ctaLabel: "Start a Project",
      ctaHref: "/contact",
    },
  },

  // ── Blog ──────────────────────────────────────────────────────────────

  blog: {
    meta: {
      title: "Blog — YourAgency",
      description:
        "Practical guides on websites, SEO, and digital marketing for US small business owners.",
      ogImage: "/images/og/blog.svg",
    },

    hero: {
      headline: "The YourAgency Blog",
      subheadline:
        "No fluff. Practical tips on growing your small business online.",
      searchPlaceholder: "Search articles…",
    },

    newsletter: {
      headline: "Get the Good Stuff in Your Inbox",
      subheadline:
        "One email per week: one actionable tip, one tool recommendation, one resource. No spam.",
      inputPlaceholder: "your@email.com",
      ctaLabel: "Subscribe Free",
      disclaimer:
        "No spam. Unsubscribe any time. We don't share your email with anyone.",
    },
  },

  // ── Contact ───────────────────────────────────────────────────────────

  contact: {
    meta: {
      title: "Contact YourAgency — Book a Free Call",
      description:
        "Get in touch to discuss your website, SEO, or branding project. Free 30-minute strategy call available.",
      ogImage: "/images/og/contact.svg",
    },

    hero: {
      headline: "Let's Talk About Your Business",
      subheadline:
        "Tell us about what you're building. We'll respond within one business day with honest thoughts on whether we're the right fit — and if not, where to look.",
    },

    form: {
      nameLabel: "Full Name",
      namePlaceholder: "Jane Smith",
      emailLabel: "Email Address",
      emailPlaceholder: "jane@yourbusiness.com",
      companyLabel: "Company Name (optional)",
      companyPlaceholder: "Smith Plumbing LLC",
      phoneLabel: "Phone Number (optional)",
      phonePlaceholder: "+1 (555) 000-0000",
      serviceLabel: "Service Interested In",
      serviceOptions: [
        "Website for my dental practice",
        "Website for my repair shop",
        "Website for my chiropractic clinic",
        "Website for my coffee shop / cafe",
        "Website for another type of business",
        "Local SEO campaign",
        "Content writing / blog",
        "Brand identity / design",
        "AI automation / chatbots / workflows",
        "Multi-service package",
        "Not sure — let's talk",
      ],
      budgetLabel: "Estimated Budget",
      budgetOptions: [
        "Under $1,000",
        "$1,000 – $3,000",
        "$3,000 – $7,500",
        "$7,500 – $15,000",
        "$15,000+",
        "Not Sure Yet",
      ],
      messageLabel: "Tell Us About Your Project",
      messagePlaceholder:
        "What are you trying to achieve? What's your timeline? Any other context helps.",
      submitLabel: "Send Message",
      successMessage:
        "Message received! We'll get back to you within one business day.",
      errorMessage:
        "Something went wrong. Please try again or email us directly at hello@agency.com.",
    },

    info: {
      email: "hello@agency.com",
      bookCallLabel: "Book a Call",
      bookCallSubtext:
        "Pick a time that works for you — 30-minute strategy calls, no pitch.",
      calendlyNote:
        "Calendly Embed — paste your Calendly widget script tag here.",
      locationLabel: "Location",
      locationValue: "Remote — Serving the United States",
    },

    faq: {
      headline: "Quick Answers",
      items: [
        {
          question: "How fast will you respond?",
          answer:
            "We respond to all inquiries within one business day, usually same-day during US business hours.",
        },
        {
          question: "Is the strategy call really free?",
          answer:
            "Yes, with no strings attached. If we're not a good fit, we'll say so and point you in the right direction.",
        },
        {
          question: "Can I hire you for just one service?",
          answer:
            "Absolutely. Each service is available standalone. Many clients start with a website and add SEO a few months later.",
        },
        {
          question: "Do you require a contract?",
          answer:
            "Yes — we use a straightforward plain-English contract that protects both parties. No gotcha clauses.",
        },
      ],
    },
  },
};
