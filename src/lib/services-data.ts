// Every service, tier, price and inclusion on the site comes from this file.
// Source: "Zafaye Media - Services and Pricing Guide (Master).pdf" and the six
// per-service tier PDFs in /public/pdf, effective 20 December 2026.

export const PRICING_EFFECTIVE = "20 December 2026";

export type Complimentary = {
  title: string;
  audience?: string;
  body: string;
};

export type Tier = {
  slug: string; // value sent as ?package= to the contact form
  name: string;
  tagline: string;
  price: string;
  billing: string;
  extra?: string; // minimum ad spend, lead limit and similar
  features: string[];
  popular?: boolean;
  flag?: string;
};

export type Pdf = {
  file: string; // served from /public/pdf
  downloadName: string; // original filename, kept for the download
};

export type Service = {
  id: string; // section anchor on /services
  name: string;
  headline: string[];
  intro: string;
  billing: "monthly" | "one-time";
  billingLabel: string;
  glanceLimit?: (tier: Tier) => string;
  complimentary: Complimentary[];
  tiers: Tier[];
  included?: { heading: string; items: string[] };
  notes?: string[];
  pdf: Pdf;
};

export const MASTER_PDF: Pdf = {
  file: "services-and-pricing-guide.pdf",
  downloadName: "Zafaye Media - Services and Pricing Guide (Master).pdf",
};

export const META: Service = {
  id: "paid",
  name: "meta paid advertising",
  headline: ["more budget will not fix", "a broken campaign."],
  intro:
    "Recurring monthly management of your Facebook and Instagram campaigns. Ad spend is separate and paid by you directly to Meta.",
  billing: "monthly",
  billingLabel: "monthly, plus ad spend paid to Meta",
  complimentary: [
    {
      title: "account audit",
      audience: "For brands already running Meta ads.",
      body: "A written diagnosis of your ad account, tracking and past performance, done before any budget moves.",
    },
    {
      title: "growth blueprint",
      audience: "For brands new to paid ads.",
      body: "A complete plan built on offer, market and audience research, in place of the audit.",
    },
  ],
  tiers: [
    {
      slug: "meta-growth",
      name: "growth",
      tagline: "Structured foundations for brands building a profitable paid channel.",
      price: "PKR 30,000",
      billing: "per month",
      extra: "Minimum ad spend PKR 90,000 per month",
      features: [
        "Up to 2 campaigns",
        "Up to 10 creatives per month",
        "Two-stage funnel",
        "Basic audience targeting",
        "Creative testing",
        "Competitor research",
        "Weekly optimization",
        "Monthly report and strategy call",
        "Responsive support",
      ],
    },
    {
      slug: "meta-scale",
      name: "scale",
      tagline: "A structured system for brands ready to expand with confidence.",
      price: "PKR 50,000",
      billing: "per month",
      extra: "Minimum ad spend PKR 150,000 per month",
      popular: true,
      features: [
        "Everything in growth",
        "Up to 4 campaigns",
        "Up to 20 creatives per month",
        "Three-stage funnel",
        "Advanced audience targeting",
        "Structured monthly testing",
        "Competitor analysis and funnel mapping",
        "Twice-weekly optimization",
        "UGC content and creator collaboration",
        "Priority support",
      ],
    },
    {
      slug: "meta-dominate",
      name: "dominate",
      tagline: "Full-funnel growth for brands building market leadership.",
      price: "PKR 80,000",
      billing: "per month",
      extra: "Minimum ad spend PKR 250,000 per month",
      flag: "capped and limited availability",
      features: [
        "Everything in scale",
        "Up to 10 campaigns",
        "Up to 50 creatives per month, with creative direction",
        "Complete funnel, including retention",
        "Strategic audience targeting",
        "Continuous testing",
        "Competitor analysis and offer positioning",
        "Full-funnel growth and brand strategy",
        "Daily optimization",
        "Monthly report, weekly strategy call and quarterly growth review",
        "Dedicated account manager and priority support",
      ],
    },
  ],
  glanceLimit: (t) => t.extra?.replace("Minimum ad spend PKR ", "min ad spend ").replace(" per month", "") ?? "",
  included: {
    heading: "included in every meta tier",
    items: [
      "Account setup: Business Portfolio, ad account, payments, Page and Instagram connection, and secure access, under your ownership",
      "Tracking setup: Meta Pixel and conversion tracking, verified before launch",
      "Website and landing page audit",
      "Lead handling guidance",
      "Ad creative: conversion-led copy and creative built from your assets, or AI-generated visuals as agreed at onboarding",
      "Account monitoring",
      "Budget management",
    ],
  },
  notes: [
    "Creator fees on UGC are paid by the client.",
    "Dominate is offered to a capped and limited number of brands.",
    "No performance is promised.",
  ],
  pdf: {
    file: "meta-paid-advertising-tiers.pdf",
    downloadName: "Zafaye Media - Meta Paid Advertising Tiers (Master).pdf",
  },
};

// Comparison table for the three Meta tiers: [row label, growth, scale, dominate]
export const META_COMPARISON: [string, string, string, string][] = [
  ["monthly fee", "PKR 30,000", "PKR 50,000", "PKR 80,000"],
  ["minimum monthly ad spend", "PKR 90,000", "PKR 150,000", "PKR 250,000"],
  ["campaigns", "Up to 2", "Up to 4", "Up to 10"],
  ["creatives per month", "Up to 10", "Up to 20", "Up to 50"],
  ["funnel", "Two-stage", "Three-stage", "Complete"],
  ["audience targeting", "Basic", "Advanced", "Strategic"],
  ["testing", "Creative testing", "Structured monthly testing", "Continuous testing"],
  ["competitor work", "Research", "Analysis and funnel mapping", "Analysis and offer positioning"],
  ["UGC and creator collaboration", "No", "Yes", "Yes"],
  ["growth and brand strategy", "No", "No", "Yes"],
  ["optimization", "Weekly", "Twice weekly", "Daily"],
  ["performance report", "Monthly", "Monthly", "Monthly"],
  ["strategy call", "Monthly", "Monthly", "Weekly"],
  ["quarterly growth review", "No", "No", "Yes"],
  ["support", "Responsive", "Priority", "Dedicated account manager"],
  ["availability", "Open", "Open", "Capped and limited"],
];

export const SOCIAL: Service = {
  id: "social",
  name: "social media management",
  headline: ["organic presence", "and community."],
  intro:
    "Organic presence and community, built around what your audience engages with. Platforms are scoped per client, not fixed to a tier.",
  billing: "monthly",
  billingLabel: "monthly",
  complimentary: [
    {
      title: "social media audit",
      audience: "For existing pages.",
      body: "A written review of your profile, content and engagement, with a priority list.",
    },
    {
      title: "growth blueprint",
      audience: "For new pages.",
      body: "A plan for positioning, content and growth before the first post goes out.",
    },
  ],
  tiers: [
    {
      slug: "social-core",
      name: "core",
      tagline: "A dependable monthly presence for brands getting started.",
      price: "PKR 25,000",
      billing: "per month",
      features: [
        "Page optimization and content strategy",
        "12 posts per month, including 2 reels",
        "On-brand captions",
        "Content calendar",
        "Monthly insights",
      ],
    },
    {
      slug: "social-signature",
      name: "signature",
      tagline: "Consistent, engaging content for brands building an audience.",
      price: "PKR 40,000",
      billing: "per month",
      popular: true,
      features: [
        "Everything in core",
        "20 posts per month, including 4 reels",
        "Story posting",
        "Comment and DM replies",
        "Weekly tracking",
      ],
    },
    {
      slug: "social-prestige",
      name: "prestige",
      tagline: "A full-time social presence for brands leading their market.",
      price: "PKR 60,000",
      billing: "per month",
      features: [
        "Everything in signature",
        "Daily posting, including 8 reels",
        "Full community management",
        "ManyChat and WhatsApp funnel setup",
      ],
    },
  ],
  included: {
    heading: "included in every tier",
    items: [
      "Content built from your photos, videos and product images, or from AI-generated visuals as agreed at onboarding",
      "A monthly report in plain numbers",
    ],
  },
  pdf: {
    file: "social-media-management-tiers.pdf",
    downloadName: "Zafaye Media - Social Media Management Tiers.pdf",
  },
};

export const LEADBRIDGE: Service = {
  id: "leadbridge",
  name: "leadbridge",
  headline: ["ads bring the lead.", "leadbridge follows it."],
  intro:
    "An optional add-on that picks up every lead your ads and pages generate, qualifies it, follows it up and books the appointment. Priced by leads handled per month.",
  billing: "monthly",
  billingLabel: "monthly, optional add-on",
  complimentary: [
    {
      title: "lead handling blueprint",
      body: "Before we start, we write your lead handling strategy: first replies and quick replies, qualification questions, follow-up messages, objection handling, status labels and your booking process.",
    },
  ],
  tiers: [
    {
      slug: "leadbridge-starter",
      name: "starter",
      tagline: "For brands with a steady flow of inquiries.",
      price: "PKR 25,000",
      billing: "per month",
      extra: "Up to 500 leads handled per month",
      features: [
        "Up to 500 leads handled per month",
        "About PKR 50 per lead at full use",
        "Extra leads at PKR 30 each",
      ],
    },
    {
      slug: "leadbridge-standard",
      name: "standard",
      tagline: "For brands running Meta ads at a healthy volume.",
      price: "PKR 40,000",
      billing: "per month",
      extra: "Up to 1,000 leads handled per month",
      popular: true,
      features: [
        "Everything in starter",
        "Up to 1,000 leads handled per month",
        "About PKR 40 per lead at full use",
      ],
    },
    {
      slug: "leadbridge-volume",
      name: "volume",
      tagline: "For brands with a high lead volume.",
      price: "PKR 60,000",
      billing: "per month",
      extra: "Up to 2,000 leads handled per month",
      features: [
        "Everything in standard",
        "Up to 2,000 leads handled per month",
        "About PKR 30 per lead at full use",
      ],
    },
  ],
  glanceLimit: (t) => t.extra?.replace("Up to", "up to").replace(" handled per month", "") ?? "",
  included: {
    heading: "included in every tier",
    items: [
      "Lead flow setup from the approved lead handling blueprint",
      "Lead handling: every lead picked up, replied to and sorted by status",
      "Qualification",
      "Follow-up and nurturing through a structured sequence, with objections handled to the close",
      "Appointment coordination",
      "A weekly lead status update and a monthly performance summary",
    ],
  },
  pdf: {
    file: "leadbridge-tiers.pdf",
    downloadName: "Zafaye Media - LeadBridge Tiers.pdf",
  },
};

export const BRANDING: Service = {
  id: "brand",
  name: "branding",
  headline: ["your brand looks premium.", "your ads do not."],
  intro:
    "A one-time project that gives your business a logo, color, type and guidelines you can apply everywhere.",
  billing: "one-time",
  billingLabel: "one-time project",
  complimentary: [
    {
      title: "brand audit",
      audience: "For brands with an existing identity.",
      body: "A written review of your logo, color, fonts and consistency, with a priority list.",
    },
    {
      title: "brand direction",
      audience: "For brands starting fresh.",
      body: "Audience research, a style direction and moodboard, and a recommended tier.",
    },
  ],
  tiers: [
    {
      slug: "branding-mark",
      name: "mark",
      tagline: "A clean, professional logo and the basics to use it.",
      price: "PKR 30,000",
      billing: "one-time",
      features: [
        "2 logo concepts, with one refined",
        "Primary and secondary logo",
        "Color palette and 3 font pairings",
        "One-page brand sheet",
        "2 revision rounds",
      ],
    },
    {
      slug: "branding-identity",
      name: "identity",
      tagline: "A complete identity for a consistent look everywhere.",
      price: "PKR 45,000",
      billing: "one-time",
      popular: true,
      features: [
        "Everything in mark",
        "3 logo concepts",
        "Brand voice and positioning",
        "Full brand guidelines PDF",
        "Social media kit",
        "Business card and letterhead",
        "3 revision rounds",
      ],
    },
    {
      slug: "branding-system",
      name: "system",
      tagline: "A brand system built on strategy and made for your ads.",
      price: "PKR 70,000",
      billing: "one-time",
      features: [
        "Everything in identity",
        "Audience and messaging strategy",
        "Up to 4 extended applications",
        "Meta ad creative style guide",
        "4 revision rounds",
      ],
    },
  ],
  included: {
    heading: "included in every tier",
    items: [
      "Discovery before design",
      "Print and digital files",
      "Ownership of the final brand on full payment",
    ],
  },
  pdf: {
    file: "branding-tiers.pdf",
    downloadName: "Zafaye Media - Branding Tiers.pdf",
  },
};

export const SHOPIFY: Service = {
  id: "shopify",
  name: "shopify store creation",
  headline: ["the clicks arrive.", "the orders do not."],
  intro:
    "A store built for paid traffic and for how Pakistan buys, set up on your own accounts. One-time project fee.",
  billing: "one-time",
  billingLabel: "one-time project",
  complimentary: [
    {
      title: "store audit",
      audience: "For existing stores.",
      body: "A written review of speed, product pages, checkout, payments, courier and tracking.",
    },
    {
      title: "store blueprint",
      audience: "For new stores.",
      body: "A plan for products, pages, payments, courier and tracking before the build.",
    },
  ],
  tiers: [
    {
      slug: "shopify-shelf",
      name: "shelf",
      tagline: "A clean, working store for a small catalog.",
      price: "PKR 30,000",
      billing: "one-time",
      extra: "Up to 25 products",
      features: [
        "Up to 25 products",
        "5 pages and policy pages",
        "Theme set up in your brand",
        "Cash on delivery and 1 payment gateway",
        "1 courier connected",
        "Meta Pixel and Conversions API",
        "1 revision round",
        "30 days support",
      ],
    },
    {
      slug: "shopify-showroom",
      name: "showroom",
      tagline: "A fuller store for brands running ads every month.",
      price: "PKR 55,000",
      billing: "one-time",
      extra: "Up to 75 products",
      popular: true,
      features: [
        "Everything in shelf",
        "Up to 75 products and 6 collections",
        "8 pages",
        "2 payment gateways",
        "Courier with order sync",
        "Facebook and Instagram catalog",
        "Abandoned cart emails and reviews",
        "2 revisions",
        "45 days support",
      ],
    },
    {
      slug: "shopify-flagship",
      name: "flagship",
      tagline: "A custom store built to convert at scale.",
      price: "PKR 90,000",
      billing: "one-time",
      extra: "Up to 200 products",
      features: [
        "Everything in showroom",
        "Up to 200 products and 12 collections",
        "12 pages, including blog and an ad landing page",
        "Custom sections and product page",
        "Up to 3 couriers with rate rules",
        "Dynamic ads catalog and TikTok pixel",
        "Email flows and COD confirmation workflow",
        "3 revisions",
        "60 days support",
        "Training video",
      ],
    },
  ],
  glanceLimit: (t) => t.extra?.replace("Up to", "up to") ?? "",
  notes: [
    "Built on your own accounts and email.",
    "Courier and payment gateway integrations are done only where you already hold an account.",
    "Domain, Shopify plan, themes, apps and gateway or courier fees are paid by you directly. Zafaye charges only its service fee.",
  ],
  pdf: {
    file: "shopify-store-tiers.pdf",
    downloadName: "Zafaye Media - Shopify Store Tiers.pdf",
  },
};

export const WEBSITE: Service = {
  id: "website",
  name: "website",
  headline: ["a business website,", "coded or on wordpress."],
  intro:
    "A business website, built as a coded site on GitHub or on WordPress, on your own accounts. One-time project fee. The timeline is agreed at kickoff.",
  billing: "one-time",
  billingLabel: "one-time project",
  complimentary: [
    {
      title: "website audit",
      audience: "For existing sites.",
      body: "A written review of mobile experience, speed, messaging, contact and tracking.",
    },
    {
      title: "website blueprint",
      audience: "For new sites.",
      body: "A page list, layout direction and platform recommendation before the build.",
    },
  ],
  tiers: [
    {
      slug: "website-foundation",
      name: "foundation",
      tagline: "A clear, professional site for a small business.",
      price: "PKR 25,000",
      billing: "one-time",
      extra: "Up to 5 pages",
      features: [
        "Up to 5 pages",
        "Coded site or WordPress",
        "Template styled to your brand",
        "Contact form, WhatsApp button and map",
        "Meta Pixel and Google Analytics",
        "Basic SEO and SSL",
        "1 revision round",
        "30 days support",
      ],
    },
    {
      slug: "website-presence",
      name: "presence",
      tagline: "A fuller site for businesses that get inquiries online.",
      price: "PKR 45,000",
      billing: "one-time",
      extra: "Up to 10 pages",
      popular: true,
      features: [
        "Everything in foundation",
        "Up to 10 pages",
        "Custom layout",
        "Blog",
        "Lead form with email alerts",
        "Conversions API and WhatsApp click tracking",
        "Schema and speed pass",
        "2 revisions",
        "45 days support",
      ],
    },
    {
      slug: "website-authority",
      name: "authority",
      tagline: "A custom site built to win trust and capture leads.",
      price: "PKR 75,000",
      billing: "one-time",
      extra: "Up to 15 pages",
      features: [
        "Everything in presence",
        "Up to 15 pages and 2 ad landing pages",
        "Custom design with motion",
        "Booking calendar",
        "Urdu and English",
        "Leads sent to LeadBridge or a CRM",
        "Full event tracking and advanced SEO",
        "3 revisions",
        "60 days support",
      ],
    },
  ],
  glanceLimit: (t) => t.extra?.replace("Up to", "up to") ?? "",
  notes: [
    "Domain, hosting, plugins and licenses are paid by you directly. Zafaye charges only its service fee.",
  ],
  pdf: {
    file: "website-tiers.pdf",
    downloadName: "Zafaye Media - Website Tiers.pdf",
  },
};

export const SERVICES: Service[] = [META, SOCIAL, LEADBRIDGE, BRANDING, SHOPIFY, WEBSITE];

export const CUSTOM = {
  slug: "custom",
  name: "paid ads and social media management, combined",
  body: "One offering built around your requirements and priced together with the team before anything is signed. No price is shown, because it depends on your requirements.",
};

export const THIRD_PARTY_NOTE =
  "Ad spend, domains, hosting, themes, apps and other third-party costs are paid by the client directly.";

// Key terms, shown on /services and reflected in full on /terms.
export const KEY_TERMS = [
  "Monthly services are billed monthly in advance. One-time projects are paid 50 percent to begin and 50 percent before launch or on delivery of the final files.",
  `Fees are quoted in PKR and effective from ${PRICING_EFFECTIVE}. The upfront payment on a one-time project is non-refundable once work begins.`,
  "You own your ad account, Page, pixel, store, domain, website, brand files (on full payment) and data. Ad spend, domains, hosting, themes, apps and third-party fees are paid by you directly.",
  "Pay your Meta ad spend on time. Late or failed payments can pause delivery, disrupt campaigns and affect results.",
  "Either party may end a Service Agreement with 15 days written notice.",
  "No sales, growth, inquiries or other specific results are promised.",
  "Development of stores and websites is AI-assisted and reviewed by the Zafaye team. The creative approach, including AI-generated visuals, is agreed at onboarding as part of the Service Agreement, in line with the Zafaye Shariah Compliance Policy.",
];

// Options for the contact form's tier select, grouped by service.
export const TIER_OPTION_GROUPS = [
  ...SERVICES.map((s) => ({
    label: s.name,
    options: [
      { value: complimentarySlug(s), label: "complimentary start" },
      ...s.tiers.map((t) => ({ value: t.slug, label: t.name })),
    ],
  })),
  { label: "custom", options: [{ value: CUSTOM.slug, label: "paid ads and social media, combined" }] },
];

export function complimentarySlug(service: Service) {
  return `${service.id === "paid" ? "meta" : service.id === "brand" ? "branding" : service.id}-complimentary`;
}
