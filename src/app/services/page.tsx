import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import ServiceCategoryCards from "@/components/ServiceCategoryCards";
import PricingDisclosure from "@/components/PricingDisclosure";
import IndependenceDisclosure from "@/components/IndependenceDisclosure";
import FinalCTA from "@/components/FinalCTA";
import { commonCannot } from "@/components/ServiceLanding";

export const metadata = pageMeta(
  "Shopping Assistance Services: Research and Comparison",
  "Human-led shopping guidance: product research, comparisons, product finding and project shopping lists. Independent, paid service.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Shopping advice from a real person"
        intro="Choose the kind of help you need. Every service is delivered by a human assistant, scoped and priced before paid work begins."
        location="services-hero"
      />
      <ServiceCategoryCards heading="Our shopping services" />

      <section className="section">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <div className="card">
            <h2 className="text-xl">Go deeper</h2>
            <ul className="mt-4 space-y-2 font-semibold text-navy underline">
              <li><Link href="/product-research">Product research and comparison</Link></li>
              <li><Link href="/product-finder">Product finder</Link></li>
              <li><Link href="/shopping-guidance">Project shopping guidance</Link></li>
            </ul>
          </div>
          <div className="card">
            <h2 className="text-xl">What we don&apos;t do</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
              {commonCannot.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container-x mt-8">
          <IndependenceDisclosure />
        </div>
      </section>

      <PricingDisclosure />
      <FinalCTA />
    </>
  );
}
