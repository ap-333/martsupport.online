import { pageMeta } from "@/lib/metadata";
import { homeFaqs } from "@/config/content";
import { site } from "@/config/site";
import LazyCallPopup from "@/components/LazyCallPopup";
import HeroSection from "@/components/HeroSection";
import PainPointCards from "@/components/PainPointCards";
import ServiceCategoryCards from "@/components/ServiceCategoryCards";
import HumanGuidanceSection from "@/components/HumanGuidanceSection";
import HowItWorks from "@/components/HowItWorks";
import PricingPlans from "@/components/PricingPlans";
import PricingDisclosure from "@/components/PricingDisclosure";
import IndependenceDisclosure from "@/components/IndependenceDisclosure";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import Link from "next/link";

export const metadata = pageMeta(
  { absolute: `${site.name} | Independent Shopping Assistance by Phone` },
  "Talk to a real person about product research, comparisons and shopping decisions. Independent, paid shopping assistance in the U.S.",
  "/",
);

export default function HomePage() {
  return (
    <>
      <LazyCallPopup />
      <HeroSection />
      <PainPointCards />
      <ServiceCategoryCards />
      <HumanGuidanceSection />
      <HowItWorks />
      <PricingPlans heading="Simple Service Plans" />
      <PricingDisclosure />

      <section className="section">
        <div className="container-x max-w-3xl">
          <h2 className="text-3xl sm:text-4xl">Independent. And upfront about it.</h2>
          <p className="mt-4">
            {site.name} is an independent service. You purchase directly from the retailer you choose, and we do not
            manage private retailer accounts or handle official support requests.
          </p>
          <div className="mt-6">
            <IndependenceDisclosure />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x max-w-3xl">
          <h2 className="text-3xl sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-8">
            <FAQAccordion items={homeFaqs} />
          </div>
          <p className="mt-6">
            <Link href="/faq" className="font-bold text-navy underline">
              See all questions
            </Link>
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
