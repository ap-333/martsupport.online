import Image from "next/image";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/config/site";
import PageHero from "@/components/PageHero";
import IndependenceDisclosure from "@/components/IndependenceDisclosure";
import FinalCTA from "@/components/FinalCTA";

export const metadata = pageMeta(
  "About Our Independent Shopping Service",
  "MartSupport is an independent, human-led shopping-assistance service. Learn who we are and what we do and don't do.",
  "/about",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="An independent service built around real conversations"
        intro="We believe choosing a product is easier when you can talk it through with a person."
        location="about-hero"
      />
      <section className="section">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div className="max-w-3xl space-y-4">
          <p>
            {site.name} is an independent business, a brand of {site.legalName}, offering paid, human-led shopping
            assistance in the United States. We help people research products, compare options and prepare shopping
            lists.
          </p>
          <p>
            We are not a retailer, and we are not any retailer&apos;s customer service department. You buy directly from
            the sellers you choose; we help you understand your options first.
          </p>
          <h2 className="pt-4 text-2xl">What we are not</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Not affiliated with or endorsed by Walmart or any other retailer</li>
            <li>Not able to manage orders, returns, refunds, memberships or accounts</li>
            <li>Not a source of price guarantees or stock confirmation</li>
          </ul>
          <div className="pt-4">
            <IndependenceDisclosure />
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 lg:sticky lg:top-24">
          <Image
            src="/images/hero-phone-call.jpg"
            alt="Smiling woman talking on the phone at home"
            fill
            sizes="(min-width: 1024px) 440px, 92vw"
            className="object-cover object-[60%_30%]"
          />
        </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
