/**
 * Service plans. PRICES ARE PLACEHOLDERS — set them from real research time and
 * staffing cost before launch. All plans are one-time fees (no subscriptions).
 */
export type Plan = {
  id: string;
  name: string;
  price: number; // USD, one-time
  summary: string;
  bestFor: string;
  features: string[];
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "quick-compare",
    name: "Quick Compare",
    price: 29,
    summary: "A clear side-by-side of products you already have in mind.",
    bestFor: "Choosing between 2–3 specific products",
    features: [
      "Comparison of up to 3 products you name",
      "Key differences explained in plain English",
      "Questions to verify with the seller",
    ],
  },
  {
    id: "smart-shortlist",
    name: "Smart Shortlist",
    price: 59,
    summary: "We research the options for you and narrow them down.",
    bestFor: "Not sure which products to consider",
    features: [
      "Researched shortlist of 3–5 options",
      "Fit to your budget, features and preferences",
      "Comparison of the differences that matter",
      "One follow-up call to talk it through",
    ],
    popular: true,
  },
  {
    id: "project-plan",
    name: "Project Shopping Plan",
    price: 119,
    summary: "A complete, organized shopping list for a bigger project.",
    bestFor: "Home improvement and multi-item purchases",
    features: [
      "Full proposed shopping list for your project",
      "Product options and specifications for each item",
      "Details to confirm before you buy",
      "One follow-up call to talk it through",
    ],
  },
];

export const planNotes = [
  "One-time service fees, not subscriptions. No recurring charges.",
  "Fees cover our research and guidance only, not the cost of any product.",
  "We confirm the plan and price with you on the call. No paid work starts until you agree.",
];

export const startingPrice = Math.min(...plans.map((p) => p.price));
