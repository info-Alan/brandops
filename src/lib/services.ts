export interface ServiceSection {
  heading: string;
  paragraphs: string[];
}

export interface ServiceDetail {
  slug: string;
  num: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  heroImage: {
    src: string;
    alt: string;
  };
  galleryImages: Array<{
    src: string;
    alt: string;
  }>;
  deliverables: string[];
  sections: ServiceSection[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: "brand-identity",
    num: "001",
    shortTitle: "Brand Identity & Visual Systems",
    title: "Brand Identity & Visual Systems",
    seoTitle: "Brand Identity Design & Visual Systems in Kochi | BrandOps",
    seoDescription:
      "Complete brand identity design, logo systems, brand guidelines, and graphic design in Kochi, Kerala for startups, retail, hospitality, and global businesses.",
    summary:
      "Distinctive brand identity design and logo architecture built for recognition across packaging, real estate, hospitality, retail, and digital platforms.",
    heroImage: {
      src: "/home-craft-identity.webp",
      alt: "BrandOps matte black hardcover brand guidelines book and bespoke luxury packaging on dark slate",
    },
    galleryImages: [
      {
        src: "/portfolio/urban-hoardings-moodboard.webp",
        alt: "Urban Hoardings brand identity moodboard showing 3D signage, color palette, and billboard mockups",
      },
      {
        src: "/portfolio/kad-moodboard.webp",
        alt: "KAD Interior Solutions visual identity moodboard with material textures and Montserrat typography",
      },
    ],
    deliverables: [
      "Logo Design & Mark Systems",
      "Visual Identity Systems",
      "Brand Guidelines & Brand Books",
      "Color & Typography Architecture",
      "Graphic Design & Print Collateral",
      "Corporate Rebranding Services",
    ],
    sections: [
      {
        heading: "Beyond a Single Logo File",
        paragraphs: [
          "A standalone logo cannot carry a modern company across websites, social media feeds, packaging, and outdoor hoardings. At BrandOps in Kochi, we design complete visual identity systems where every color token, typographic ratio, and layout grid works together seamlessly.",
          "Whether you are launching a new venture or leading a corporate rebrand for clients in India, the US, or the Middle East, our identity architecture ensures your business looks unmistakable on both high-resolution screens and physical print materials.",
        ],
      },
      {
        heading: "Built for Real-World Scale",
        paragraphs: [
          "From primary logomarks and responsive wordmarks to custom graphic motifs and comprehensive brand guidelines, we equip your team with practical rules they can deploy immediately. Every deliverable is structured so internal designers, print vendors, and web engineers can produce consistent collateral without guesswork.",
          "By uniting brand identity design with digital engineering discipline, we help startups, retail brands, hospitality properties, and real estate companies earn immediate trust from the very first impression.",
          "Our visual identity systems are delivered with full source assets, color specifications across print and digital, and scalable typography rules. As your business grows from Kochi across India, the US, and the Middle East, your brand maintains complete visual authority without needing to reinvent layouts for every new product launch, trade show, or digital campaign.",
        ],
      },
    ],
  },
  {
    slug: "brand-strategy",
    num: "002",
    shortTitle: "Brand Strategy & Positioning",
    title: "Brand Strategy & Positioning",
    seoTitle: "Brand Strategy & Positioning Consultancy in Kochi | BrandOps",
    seoDescription:
      "Strategic brand consulting, market positioning, naming, and messaging frameworks from BrandOps in Kochi, Kerala for high-growth companies.",
    summary:
      "Sharp market positioning, brand consulting, and marketing strategy that differentiate your company and align every customer touchpoint around a clear narrative.",
    heroImage: {
      src: "/blog/brand-strategy.webp",
      alt: "Architectural obsidian and crimson compass geometry symbolizing BrandOps brand strategy",
    },
    galleryImages: [
      {
        src: "/home-ethos.webp",
        alt: "Blind-embossed cream and matte black stationery with neutral paper swatches on travertine stone",
      },
      {
        src: "/portfolio/ranthal-woods-moodboard.webp",
        alt: "Ranthal Woods hospitality brand essence, color palette, and nature moodboard by BrandOps",
      },
    ],
    deliverables: [
      "Brand Strategy & Audits",
      "Market Positioning Frameworks",
      "Corporate Branding Architecture",
      "Messaging & Brand Voice",
      "Naming & Tagline Development",
      "Marketing Strategy Roadmaps",
    ],
    sections: [
      {
        heading: "Clarity Before Creative Execution",
        paragraphs: [
          "Before designing a single visual asset, we establish the strategic spine of your business. Without clear market positioning, even expensive advertising campaigns struggle to convert prospects because your offer sounds interchangeable with competitors.",
          "Our brand consulting process examines your competitive landscape, buyer objections, and category whitespace—defining exactly who you serve, what distinct promise you own, and how your brand voice should sound across every channel.",
        ],
      },
      {
        heading: "Messaging That Converts",
        paragraphs: [
          "We translate strategic insights into actionable messaging frameworks, taglines, and founder narratives. When your website headlines, sales decks, and paid ad copy all reinforce the same positioning, prospects arrive on discovery calls already confident in your value.",
          "This strategic clarity serves both emerging startups and established enterprises seeking rebranding across Kerala, the US, and the Middle East.",
          "In addition to positioning and messaging, we map your brand architecture across sub-brands, services, and buyer personas. Every stakeholder—from leadership to sales and performance marketing—operates from one unified playbook, shortening sales cycles and elevating perceived brand value before a prospect ever books a consultation.",
          "With clear brand consulting and competitive benchmarks documented from day one, your organization avoids reactive discounting and builds a defensible position that compounds recognition across every new campaign.",
        ],
      },
    ],
  },
  {
    slug: "social-media-content",
    num: "003",
    shortTitle: "Social Media & Content",
    title: "Social Media Branding & Content",
    seoTitle: "Social Media Branding & Content Creation in Kochi | BrandOps",
    seoDescription:
      "Consistent social media branding, creative direction, and content creation engines in Kochi, Kerala built for Instagram, LinkedIn, and digital platforms.",
    summary:
      "Consistent social media branding and content creation engines led by strong creative direction—helping your business show up with clarity every single week.",
    heroImage: {
      src: "/home-craft-systems.webp",
      alt: "Minimalist dark studio monitor displaying modular social and editorial grid systems",
    },
    galleryImages: [
      {
        src: "/blog/content-systems.webp",
        alt: "Aligned row of dark matte editorial cards with crimson rim lighting representing content consistency",
      },
      {
        src: "/portfolio/brandops-retro-tv.webp",
        alt: "BrandOps storytelling social media campaign visual featuring a retro television scene",
      },
    ],
    deliverables: [
      "Social Media Branding Systems",
      "Social Media Marketing Strategy",
      "Creative Direction & Art Direction",
      "Content Creation & Copywriting",
      "Carousel & Reel Design Templates",
      "Pitch Decks & Sales Collateral",
    ],
    sections: [
      {
        heading: "Repeatable Content Engines",
        paragraphs: [
          "Most brands start publishing with enthusiasm and stall within weeks because every post is treated as a one-off design task. We replace ad-hoc posting with structured content systems built around clear narrative pillars and modular visual grids.",
          "By defining your visual framing, typography rules, and art direction in advance, your brand communicates with one unmistakable voice across Instagram, LinkedIn, and editorial channels.",
        ],
      },
      {
        heading: "Creative Direction That Earns Recall",
        paragraphs: [
          "Our team combines copywriting, carousel architecture, reel direction, and campaign graphics so every piece of content builds cumulative authority. Over time, audiences recognize your brand within half a second of scrolling—before they even read your handle.",
          "Organic content that resonates also serves as a testing ground for paid campaigns, giving your marketing team proven angles ready to scale.",
          "Beyond social feeds, we extend your content system into investor pitch decks, digital brochures, and campaign landing pages. Whether you serve regional audiences in Kerala or global clients in the US and Middle East, your brand maintains effortless editorial consistency week after week without overwhelming internal teams.",
          "Each deliverable is built around clear typographic rules, adaptable grid templates, and consistent art direction so your marketing presence feels unmistakably cohesive at every customer touchpoint.",
        ],
      },
    ],
  },
  {
    slug: "meta-ads-campaigns",
    num: "004",
    shortTitle: "Advertising & Meta Ads",
    title: "Advertising & Meta Ads Campaigns",
    seoTitle: "Meta Ads Management & Creative Advertising in Kochi | BrandOps",
    seoDescription:
      "Performance-led Meta Ads management, Facebook and Instagram advertising, and creative campaign design in Kochi, Kerala for qualified business enquiries.",
    summary:
      "Performance-focused Meta Ads management, Facebook and Instagram advertising, and creative campaigns designed to generate qualified leads and sales.",
    heroImage: {
      src: "/home-craft-campaigns.webp",
      alt: "Obsidian creative studio camera and lighting setup for campaign production",
    },
    galleryImages: [
      {
        src: "/blog/meta-ads-growth.webp",
        alt: "Glowing crimson glass prism splitting light rays symbolizing targeted Meta Ads growth",
      },
      {
        src: "/portfolio/holivo-forest-clean.webp",
        alt: "Holivo Holidays bilingual advertising campaign creative designed by BrandOps",
      },
    ],
    deliverables: [
      "Meta Ads Management (FB & IG)",
      "Instagram Advertising Creatives",
      "Facebook Ads Campaign Strategy",
      "Digital Advertising & Funnels",
      "Advertising Design & Key Visuals",
      "Product & Brand Launch Campaigns",
    ],
    sections: [
      {
        heading: "Creative-Led Performance Marketing",
        paragraphs: [
          "On Facebook and Instagram today, your advertising creative is your strongest targeting lever. Generic stock templates drive up acquisition costs, while high-contrast, insight-driven ad visuals capture attention and teach the algorithm exactly who your ideal buyers are.",
          "At BrandOps, we pair structured Meta Ads management with bespoke advertising design—ensuring every static ad, carousel, and video hook reflects your brand system while speaking directly to buyer intent.",
        ],
      },
      {
        heading: "Full-Funnel Lead & Sales Conversion",
        paragraphs: [
          "From awareness hooks and retargeting layers to frictionless WhatsApp and landing-page conversion flows, we engineer campaigns for measurable business enquiries rather than vanity impressions.",
          "Whether launching a seasonal retail offer, a real estate development, or a B2B service across Kerala, the US, or the Middle East, our campaigns turn creative clarity into pipeline.",
          "We also structure creative testing sprints and retargeting sequences so your campaigns avoid ad fatigue and continuously improve cost per qualified enquiry. By uniting sharp advertising design, clear landing-page messaging, and direct WhatsApp lead flows, BrandOps helps ambitious businesses scale predictably.",
          "Every campaign is reviewed against real sales outcomes rather than vanity impressions, giving your leadership team transparent insight into which creative hooks and audience segments deliver the strongest return across both regional and international markets.",
        ],
      },
    ],
  },
];

export const SUBMENU_SERVICES = [
  SERVICES_DATA[0],
  SERVICES_DATA[1],
  SERVICES_DATA[3],
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}

