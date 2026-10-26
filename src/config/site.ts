/**
 * Central site configuration. The phone number, CTA labels, navigation and
 * disclosures live here only — never hard-code them in components.
 */
export const site = {
  name: "MartSupport",
  legalName: "UNI SPEED LINK LLC", // Parent company; MartSupport is its brand.
  domain: "martsupport.online",
  url: "https://martsupport.online",
  tagline: "Independent Shopping Assistance",
  description:
    "MartSupport is an independent, paid shopping-assistance service. Talk to a real person about product research, comparisons and everyday shopping decisions.",

  phone: {
    display: "+1 (888) 317-4337",
    href: "tel:+18883174337",
  },

  address: {
    street: "24681 Crisler St",
    city: "Taylor",
    region: "MI",
    postalCode: "48180-3347",
    country: "US",
    display: "24681 Crisler St, Taylor, MI 48180-3347",
  },

  // Google Ads / Google tag ID. Loaded in production builds only (see components/GoogleTag.tsx).
  googleTagId: "AW-18505743415",

  // Optional verified contact email. Leave empty until a real mailbox exists.
  email: "",

  cta: {
    primary: "Call for Shopping Assistance",
    header: "Call for Assistance",
  },

  disclosures: {
    paid: "Personalized assistance is a paid service. Ask about pricing before proceeding.",
    independent:
      "Independent service. Not affiliated with or endorsed by Walmart or any other retailer.",
    footer:
      "Disclaimer: MartSupport is an independent shopping-assistance service. We are not a retailer and are not affiliated with, endorsed by or sponsored by Walmart or any other retailer. Retailer names and marks belong to their owners and are used only to identify them.",
    independentShort:
      "Independent business. Not affiliated with or endorsed by any retailer.",
  },

  nav: [
    { label: "Services", href: "/services" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
  ],

  legalNav: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund & Cancellation Policy", href: "/refund-policy" },
    { label: "Advertising Policy", href: "/advertising-policy" },
  ],

  // Pages included in sitemap.xml.
  routes: [
    "/",
    "/services",
    "/product-research",
    "/product-finder",
    "/shopping-guidance",
    "/how-it-works",
    "/pricing",
    "/about",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/advertising-policy",
  ],
} as const;

export const lastUpdated = "October 27, 2026";
