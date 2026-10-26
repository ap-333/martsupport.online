import { pageMeta } from "@/lib/metadata";
import ServiceLanding, { commonCannot } from "@/components/ServiceLanding";

export const metadata = pageMeta(
  "Home Improvement Shopping List Help",
  "Planning a project? Talk to a real person who can help you build a shopping list of tools, materials and accessories. Independent, paid service.",
  "/shopping-guidance",
);

export default function Page() {
  return (
    <ServiceLanding
      slug="shopping-guidance"
      image={{ src: "/images/category-home-improvement.jpg", alt: "Claw hammer resting on wooden boards" }}
      title="Planning a project? Get a shopping list you can trust."
      intro="Home projects involve many parts. We help you research the tools, materials and accessories you may need and organize them into a list."
      can={[
        "Research tools, materials, accessories and parts for a project",
        "Organize a proposed shopping list with product specifications",
        "Explain differences between materials and tool options",
        "Flag details to confirm before you buy",
      ]}
      cannot={[
        ...commonCannot,
        "Provide engineering, electrical, plumbing or safety certification advice",
      ]}
      bring={[
        "A description of the project and its size",
        "Measurements or specifications you already have",
        "Your budget and timeline",
        "Tools you already own",
      ]}
      deliverables={[
        "A proposed shopping list",
        "Product specifications to confirm before purchase",
        "Notes on options and trade-offs",
      ]}
      faqs={[
        {
          q: "Is this a substitute for a contractor?",
          a: "No. We help with product research and shopping lists, not professional trade advice. Consult a licensed professional for safety-critical work.",
        },
        {
          q: "Can you tell me how much material I need?",
          a: "We can help you think through quantities based on the details you provide, but you should verify measurements and amounts before purchasing.",
        },
        {
          q: "How is the price decided?",
          a: "By the scope of the project research. We explain it before paid work begins.",
        },
      ]}
    />
  );
}
