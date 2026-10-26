import { pageMeta } from "@/lib/metadata";
import { faqs } from "@/config/content";
import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import JsonLd from "@/components/JsonLd";

export const metadata = pageMeta(
  "Shopping Assistance FAQ",
  "Answers about MartSupport pricing, independence, what we can help with, and what happens when you call.",
  "/faq",
);

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <PageHero title="Frequently asked questions" intro="Straight answers before you call." location="faq-hero" />
      <section className="section">
        <div className="container-x max-w-3xl">
          <FAQAccordion items={faqs} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
