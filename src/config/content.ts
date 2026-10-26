export type IconName =
  | "scale"
  | "home"
  | "cpu"
  | "hammer"
  | "search"
  | "layers"
  | "puzzle"
  | "message"
  | "users"
  | "clipboard"
  | "phone"
  | "tag";

export type Category = {
  title: string;
  icon: IconName;
  text: string;
  deliverable: string;
  href: string;
  image: { src: string; alt: string; position?: string };
};

export const categories: Category[] = [
  {
    title: "Everyday essentials",
    icon: "home",
    text: "Research household goods, personal-care products, kitchen supplies and everyday purchases.",
    deliverable: "A tailored list of relevant options based on your stated needs.",
    href: "/product-research",
    image: { src: "/images/category-home-essentials.jpg", alt: "Open kitchen shelf with glass storage jars, bowls and a woven mat", position: "object-[50%_72%]" },
  },
  {
    title: "Electronics & appliances",
    icon: "cpu",
    text: "Compare features, specifications, intended use and available product alternatives.",
    deliverable: "A product comparison with key differences and questions to verify.",
    href: "/product-research",
    image: { src: "/images/category-electronics.jpg", alt: "Desk with a laptop, tablet and phone laid out for comparison", position: "object-center" },
  },
  {
    title: "Home improvement",
    icon: "hammer",
    text: "Research tools, materials, accessories and parts needed for a project.",
    deliverable: "A proposed shopping list and specifications to confirm before purchase.",
    href: "/shopping-guidance",
    image: { src: "/images/category-home-improvement.jpg", alt: "Claw hammer resting on wooden boards", position: "object-center" },
  },
  {
    title: "Product finding & comparison",
    icon: "search",
    text: "Narrow down options based on budget, features, compatibility requirements and preferences.",
    deliverable: "A researched shortlist of possible products and relevant differences.",
    href: "/product-finder",
    image: { src: "/images/category-product-finding.jpg", alt: "Notebook and pen on a wooden table, ready for a shopping list", position: "object-left" },
  },
];

export const painPoints = [
  {
    icon: "layers" as IconName,
    title: "Too many similar products",
    text: "Dozens of near-identical listings make it hard to know what actually matters.",
  },
  {
    icon: "search" as IconName,
    title: "Hard to find the right item",
    text: "You know what you need, but not what it is called or where to start.",
  },
  {
    icon: "puzzle" as IconName,
    title: "Confusing specifications",
    text: "Model numbers, sizes and feature lists that don't explain what they mean for you.",
  },
  {
    icon: "users" as IconName,
    title: "You'd rather talk it through",
    text: "Sometimes a conversation with a real person is simply easier than another hour of scrolling.",
  },
];

export const steps = [
  {
    title: "Call us",
    text: "Reach a real person at the number on this site.",
  },
  {
    title: "Explain your need",
    text: "Tell us what you're shopping for, your budget and anything that matters to you.",
  },
  {
    title: "Review scope and price",
    text: "We explain what we can do and the price. Nothing paid starts until you agree.",
  },
  {
    title: "Receive agreed assistance",
    text: "We deliver the agreed research and explain any limitations.",
  },
];

export type FAQ = { q: string; a: string };

export const faqs: FAQ[] = [
  {
    q: "Is MartSupport affiliated with Walmart?",
    a: "No. MartSupport is an independent shopping-assistance business and is not affiliated with or endorsed by Walmart or any other retailer.",
  },
  {
    q: "Is the service free?",
    a: "No. Personalized assistance is a paid service. We explain the applicable scope and price before paid work begins.",
  },
  {
    q: "What can you help me with?",
    a: "Product research, comparing available options, finding specific items, researching compatible parts, and preparing shopping lists.",
  },
  {
    q: "Can you access my retailer account?",
    a: "No. We do not access or manage private retailer accounts, passwords, orders, memberships, refunds or payment information.",
  },
  {
    q: "Do you buy products on my behalf?",
    a: "The standard service provides independent guidance. Customers purchase directly from their chosen sellers unless a separate, legitimate arrangement is explicitly agreed.",
  },
  {
    q: "Can you guarantee the lowest price?",
    a: "No. We can compare available information, but sellers control their prices, stock, promotions, shipping and purchase terms.",
  },
  {
    q: "How much does it cost?",
    a: "We offer three one-time service plans: Quick Compare, Smart Shortlist and Project Shopping Plan. See the Pricing page for current fees. We confirm the plan and price with you on the call, before any paid work begins.",
  },
  {
    q: "What happens when I call?",
    a: "You can explain your shopping needs, ask about the service, and review the scope and price. You decide whether to proceed with paid assistance.",
  },
];

export const homeFaqs = faqs.filter((f) =>
  [
    "Is the service free?",
    "Is MartSupport affiliated with Walmart?",
    "What can you help me with?",
    "Do you buy products on my behalf?",
    "What happens when I call?",
  ].includes(f.q),
);

export type HeroSlide = {
  image: { src: string; alt: string; position: string };
  question: string;
  reply: string;
  chips: { icon: IconName; label: string }[];
};

/** Hero carousel: each slide pairs a photo with a sample conversation that fits what the photo shows. */
export const heroSlides: HeroSlide[] = [
  {
    image: {
      src: "/images/hero-phone-call.jpg",
      alt: "Smiling woman talking on the phone at home",
      position: "object-[60%_30%]",
    },
    question: "I need a vacuum for two cats and a small apartment. Where do I even start?",
    reply: "Let's talk through suction, bin size and upkeep, then compare a few options.",
    chips: [
      { icon: "scale", label: "Compare" },
      { icon: "search", label: "Shortlist" },
    ],
  },
  {
    image: {
      src: "/images/guidance-on-the-phone.jpg",
      alt: "Smiling man on a phone call with a laptop open in front of him",
      position: "object-[55%_30%]",
    },
    question: "Which laptop is best for light video editing? There's so much to choose from.",
    reply: "Let's go through processor, memory and screen, then narrow it to a few worth checking.",
    chips: [
      { icon: "cpu", label: "Specs" },
      { icon: "scale", label: "Compare" },
    ],
  },
  {
    image: {
      src: "/images/category-home-improvement.jpg",
      alt: "Claw hammer resting on wooden boards",
      position: "object-[40%_50%]",
    },
    question: "I'm redoing a bathroom floor. What tools and materials will I need?",
    reply: "We'll build a project list, with the specs to confirm before you buy anything.",
    chips: [
      { icon: "clipboard", label: "Project list" },
      { icon: "hammer", label: "Spec check" },
    ],
  },
  {
    image: {
      src: "/images/category-home-essentials.jpg",
      alt: "Open kitchen shelf with glass storage jars, bowls and a woven mat",
      position: "object-[50%_72%]",
    },
    question: "I'm setting up my first kitchen. What storage and dishes actually make sense?",
    reply: "Let's list the essentials by size and budget, then look at a few options for each.",
    chips: [
      { icon: "home", label: "Essentials" },
      { icon: "tag", label: "Budget" },
    ],
  },
];
