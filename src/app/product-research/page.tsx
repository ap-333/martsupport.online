import { pageMeta } from "@/lib/metadata";
import ServiceLanding, { commonCannot } from "@/components/ServiceLanding";

export const metadata = pageMeta(
  "Product Comparison Help From a Real Person",
  "Too many similar products? Talk to a real person who can help you compare features, specifications and alternatives. Independent, paid service.",
  "/product-research",
);

export default function Page() {
  return (
    <ServiceLanding
      slug="product-research"
      image={{ src: "/images/category-electronics.jpg", alt: "Desk with a laptop, tablet and phone laid out for comparison" }}
      title="Too many similar products? Get help comparing them."
      intro="Spec sheets and near-identical listings make choosing hard. We talk through what you need and prepare a comparison of the options that fit."
      can={[
        "Compare features, specifications and intended use across products",
        "Explain what technical terms and model differences mean in plain English",
        "Highlight trade-offs between price tiers and alternatives",
        "List questions worth verifying with the seller before you buy",
      ]}
      cannot={commonCannot}
      bring={[
        "What the product will be used for, and by whom",
        "Your budget range",
        "Must-have features and anything you want to avoid",
        "Any products you are already considering",
      ]}
      deliverables={[
        "A product comparison with the key differences",
        "A clear note of which differences matter for your use",
        "Questions to verify before purchase",
      ]}
      faqs={[
        {
          q: "Will you tell me which product to buy?",
          a: "We help you understand the options and trade-offs so you can decide. The final choice and purchase are yours.",
        },
        {
          q: "Can you tell me if a product is in stock?",
          a: "No. Sellers control stock, pricing and promotions, so check availability directly with the seller.",
        },
        {
          q: "How much does a comparison cost?",
          a: "It depends on the scope. We explain the price on the phone before any paid work begins.",
        },
      ]}
    />
  );
}
