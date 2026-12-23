import { CheckCircle2, XCircle } from "lucide-react";
import type { FAQ } from "@/config/content";
import PageHero from "./PageHero";
import PricingDisclosure from "./PricingDisclosure";
import FAQAccordion from "./FAQAccordion";
import FinalCTA from "./FinalCTA";
import JsonLd from "./JsonLd";
import { site } from "@/config/site";

export type ServiceLandingProps = {
  slug: string;
  title: string; // customer problem as headline
  intro: string;
  can: string[];
  cannot: string[];
  bring: string[];
  deliverables: string[];
  faqs: FAQ[];
  image?: { src: string; alt: string; position?: string };
};

function List({ items, kind }: { items: string[]; kind: "yes" | "no" | "plain" }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3 text-sm">
          {kind === "yes" && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />}
          {kind === "no" && <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />}
          {kind === "plain" && <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" aria-hidden="true" />}
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

/** Shared structure for every service landing page (problem → can/cannot → prep → deliverables → price → CTA → FAQ → disclaimer). */
export default function ServiceLanding(p: ServiceLandingProps) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: p.title,
              description: p.intro,
              url: `${site.url}/${p.slug}/`,
              provider: { "@id": `${site.url}/#organization` },
              areaServed: { "@type": "Country", name: "United States" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: p.title, item: `${site.url}/${p.slug}/` },
              ],
            },
          ],
        }}
      />
      <PageHero title={p.title} intro={p.intro} location={`landing-${p.slug}`} image={p.image} />

      <section className="section">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <div className="card">
            <h2 className="text-xl">What we can do</h2>
            <List items={p.can} kind="yes" />
          </div>
          <div className="card">
            <h2 className="text-xl">What we can&apos;t do</h2>
            <List items={p.cannot} kind="no" />
          </div>
          <div className="card">
            <h2 className="text-xl">Have this ready when you call</h2>
            <List items={p.bring} kind="plain" />
          </div>
          <div className="card">
            <h2 className="text-xl">What you&apos;ll receive</h2>
            <List items={p.deliverables} kind="yes" />
          </div>
        </div>
      </section>

      <PricingDisclosure />

      <section className="section">
        <div className="container-x max-w-3xl">
          <h2 className="text-3xl">Common questions</h2>
          <div className="mt-8">
            <FAQAccordion items={p.faqs} />
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

export const commonCannot = [
  "Confirm stock or availability at any seller",
  "Guarantee compatibility, fit or the lowest price",
  "Access your retailer accounts, orders, returns, refunds or memberships",
  "Process payments to retailers or purchase on your behalf",
];
