// What each service delivers and who it is for, shown on /services (no prices).
// Wording is taken from the per-service tier PDFs in /public/pdf, with US
// spelling. Prices and tiers live in services-data.ts and appear on /pricing.

export type ServiceDetail = {
  approachHeading: string;
  approachIntro: string;
  approach: { title: string; body: string }[];
  processHeading?: string;
  process?: string[];
  choose?: string;
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  paid: {
    approachHeading: "what every tier includes",
    approachIntro:
      "We begin with an audit, build a structure around your budget, and report in plain numbers. You own your accounts, data and audiences at all times.",
    approach: [
      {
        title: "account setup",
        body: "Business Portfolio, ad account, payments, Page and Instagram connection and secure access, all set up under your ownership.",
      },
      {
        title: "tracking setup",
        body: "Meta Pixel and conversion tracking, configured and verified before launch.",
      },
      {
        title: "website and landing page audit",
        body: "A written review of your site and landing pages, delivered as a complete audit report with a priority fix list.",
      },
      {
        title: "lead handling and follow-up guidance",
        body: "Guidance on how inquiries are answered, followed up and converted, delivered as a complete lead handling document.",
      },
      {
        title: "ad creative",
        body: "Conversion-led copy and creative for every Meta placement, built from your videos, images and product images, or from AI-generated visuals as agreed at onboarding. In line with the Zafaye Shariah Compliance Policy.",
      },
      {
        title: "account monitoring",
        body: "Continuous oversight of account health, with written recommendations after every review.",
      },
      {
        title: "budget management",
        body: "Disciplined budget management across every tier.",
      },
    ],
    choose: "Each tier is a recurring monthly service, matched to your monthly ad spend.",
  },
  social: {
    approachHeading: "what every tier includes",
    approachIntro:
      "We manage your social presence with a clear strategy, a planned calendar, branded content and a monthly read on what is working. You own your accounts, content and audience at all times.",
    approach: [
      {
        title: "page optimization",
        body: "Your profile, bio and page details optimized, so a new visitor understands who you are and how to reach you.",
      },
      {
        title: "content strategy",
        body: "A strategy built around your audience, your offer and what they engage with, set before the first post goes out.",
      },
      {
        title: "content calendar",
        body: "A monthly calendar planned and shared in advance, so you always know what is going out and when.",
      },
      {
        title: "branded content",
        body: "Posts and reels with on-brand captions, built from your photos, videos and product images, or from AI-generated visuals as agreed at onboarding. In line with the Zafaye Shariah Compliance Policy.",
      },
      {
        title: "monthly insights",
        body: "A monthly report in plain numbers on reach, engagement and growth, with recommendations for the month ahead.",
      },
      {
        title: "platform scope",
        body: "Platforms are scoped per client, not fixed to a tier. We recommend where your audience is and where your effort is best spent.",
      },
    ],
  },
  leadbridge: {
    approachHeading: "how we handle a lead",
    approachIntro:
      "Ads bring in inquiries. LeadBridge turns them into conversations and bookings. Every lead is handled the same way, whichever tier you choose.",
    approach: [
      {
        title: "listen first",
        body: "We ask questions and let the lead explain what they need before anything is pitched.",
      },
      {
        title: "understand, then solve",
        body: "We understand the need, diagnose the problem, then recommend a solution, in that order.",
      },
      {
        title: "help before selling",
        body: "Where it helps, we share something genuinely useful at no cost. We stay on the helping side of the conversation, never the pushy one.",
      },
      {
        title: "stay patient",
        body: "Someone who inquires today may buy in weeks. Follow-up is steady and respectful, and it stops when the sequence ends.",
      },
    ],
    processHeading: "the follow-up sequence",
    process: [
      "Same day. A gentle reminder.",
      "Day 1. A follow-up reminder.",
      "Day 3. A message that adds value.",
      "Day 5. What others in the same position are doing.",
      "Day 7. A real result or review.",
      "Day 9. A graceful close. We stop messaging and leave the door open.",
    ],
    choose:
      "Tiers are sized by leads handled per month, not by your ad spend. Pick the tier that covers your usual month.",
  },
  brand: {
    approachHeading: "how we build a brand",
    approachIntro:
      "A brand is a small set of decisions applied the same way everywhere. Every project follows the same approach, whichever tier you choose.",
    approach: [
      {
        title: "start with the business",
        body: "We learn what you sell, who buys it and who you compete with before anything is designed.",
      },
      {
        title: "designed to be used",
        body: "Every logo and palette is checked where it will actually appear: a profile photo, an ad, a business card and a website.",
      },
      {
        title: "simple and consistent",
        body: "A small, clear set of logo, colors and fonts that you can apply the same way every time.",
      },
      {
        title: "built for growth",
        body: "Files and guidelines ready for social media, ads, print and a website as your brand grows.",
      },
    ],
    processHeading: "the process",
    process: [
      "Discovery. A short questionnaire and brief.",
      "Direction. We agree the look and feel.",
      "Concepts. Logo concepts for you to review.",
      "Refinement. Your chosen concept is refined.",
      "Final files. Logo, palette, fonts and guide.",
      "Handover. Files delivered and explained.",
    ],
    choose:
      "Mark if you need a professional logo and the basics. Identity if you need your brand to look consistent across social media, ads and print. System if you are building a brand around paid advertising and want strategy and ad creative guidance included.",
  },
  shopify: {
    approachHeading: "how we build a store",
    approachIntro:
      "A store is a set of decisions made so customers can order easily. Every project follows the same approach, whichever tier you choose.",
    approach: [
      {
        title: "built for paid traffic",
        body: "Pages and checkout are built for people arriving from ads, with tracking in place from the first order.",
      },
      {
        title: "made for how pakistan buys",
        body: "Cash on delivery, local payment options and courier booking are set up as part of the store, not as an afterthought.",
      },
      {
        title: "your accounts, your store",
        body: "The store, domain, payment and courier accounts are opened under your own email. You own and control them.",
      },
      {
        title: "tested before launch",
        body: "We place test orders end to end before the store goes live.",
      },
    ],
    processHeading: "the process",
    process: [
      "Brief. Your products, brand and goals.",
      "Plan. Pages, collections and setup agreed.",
      "Build. Theme, pages and products.",
      "Connect. Payments, courier and Meta.",
      "Test. Test orders from cart to courier.",
      "Launch and handover. Store live, training given.",
    ],
    choose:
      "Shelf if you are starting with a small catalog. Showroom if you sell regularly and run Meta ads. Flagship if you have a large catalog and need custom design, more couriers and automated follow-up.",
  },
  website: {
    approachHeading: "how we build a website",
    approachIntro:
      "A website exists to turn visitors into inquiries. Every project follows the same approach, whichever tier you choose.",
    approach: [
      {
        title: "a purpose for every page",
        body: "Each page has one job and one next step for the visitor.",
      },
      {
        title: "fast on mobile",
        body: "Most visitors arrive on a phone, so the site is built and tested there first.",
      },
      {
        title: "your accounts, your site",
        body: "Domain, hosting and code or WordPress are set up under your own email. You own and control them.",
      },
      {
        title: "tracked from day one",
        body: "Tracking is in place at launch, so you can see what the site produces.",
      },
    ],
    processHeading: "the process",
    process: [
      "Brief. Your business, audience and goals.",
      "Structure. Pages and layout agreed.",
      "Design. Look and content for review.",
      "Build. Site built and connected.",
      "Test. Mobile, speed and forms checked.",
      "Launch and handover. Site live, files handed over.",
    ],
    choose:
      "Foundation if you need a clean site to show your business. Presence if you publish content and take inquiries. Authority if the site is central to your marketing and needs ad landing pages, booking or two languages.",
  },
};
