import { pageMeta } from "@/lib/metadata";
import ServiceLanding, { commonCannot } from "@/components/ServiceLanding";

export const metadata = pageMeta(
  "Product Finder: Help Finding the Right Item",
  "Can't identify or find the right item? Talk to a real person who can research products, parts and alternatives. Independent, paid service.",
  "/product-finder",
);

export default function Page() {
  return (
    <ServiceLanding
      slug="product-finder"
      image={{ src: "/images/category-product-finding.jpg", alt: "Notebook and pen on a wooden table, ready for a shopping list", position: "object-left" }}
      title="Can't find the right item? We'll help you track it down."
      intro="Whether you don't know what it's called or can't tell which version you need, we research possible matches and narrow them to a shortlist."
      can={[
        "Identify what an item is called and what to search for",
        "Research possible products and replacement parts",
        "Narrow options by budget, features and stated compatibility needs",
        "Prepare a shortlist with relevant differences",
      ]}
      cannot={commonCannot}
      bring={[
        "A description or photo of the item or part, if you have one",
        "Model numbers or measurements from what you're replacing",
        "Your budget and any brand preferences",
        "Where and how you plan to use it",
      ]}
      deliverables={[
        "A researched shortlist of possible products",
        "The relevant differences between them",
        "Details to confirm with the seller before purchase",
      ]}
      faqs={[
        {
          q: "Can you guarantee a part will fit?",
          a: "No. We research likely matches from available information, and you should confirm fit with the seller or manufacturer before buying.",
        },
        {
          q: "Do you buy it for me?",
          a: "No. You purchase directly from the seller you choose.",
        },
        {
          q: "What if you can't find it?",
          a: "We'll explain what we found and what we couldn't, and the scope and price are agreed before work starts so there are no surprises.",
        },
      ]}
    />
  );
}
