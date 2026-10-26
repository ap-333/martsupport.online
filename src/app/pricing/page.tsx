import { pageMeta } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import IndependenceDisclosure from "@/components/IndependenceDisclosure";
import FinalCTA from "@/components/FinalCTA";
import PricingPlans from "@/components/PricingPlans";
import { startingPrice } from "@/config/plans";

export const metadata = pageMeta(
  "Pricing and Service Plans",
  `Three one-time shopping assistance plans from $${startingPrice}. See what each includes. Pricing is confirmed with you before any paid work begins.`,
  "/pricing",
);

const promises = [
  "The scope and price are explained before paid work begins",
  "No paid work starts until you agree",
  "No hidden recurring charges or unexplained fees",
  "No unverified savings claims, countdowns or false scarcity",
];

export default function Page() {
  return (
    <>
      <PageHero
        title="Clear service. Clear pricing."
        intro="Personalized assistance is a paid service. Here is how pricing works."
        location="pricing-hero"
      />
      <PricingPlans />
      <section className="section">
        <div className="container-x max-w-3xl">
          <p className="text-lg">
            MartSupport provides independent, paid shopping guidance. The price depends on the assistance requested and
            the agreed scope of work. Call to discuss your needs, understand the available options, and review the
            applicable price before deciding whether to proceed.
          </p>
          <h2 className="mt-10 text-2xl">Our commitments</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            {promises.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <h2 className="mt-10 text-2xl">What the price covers</h2>
          <p className="mt-4">
            Our fee covers research and guidance time. It does not include the cost of any product, which you purchase
            directly from your chosen seller. We cannot guarantee the lowest price, as sellers control prices, stock,
            promotions and shipping.
          </p>
          <div className="mt-8">
            <IndependenceDisclosure />
          </div>
        </div>
      </section>
      <FinalCTA heading="Call to discuss scope and price." />
    </>
  );
}
