import { pageMeta } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import HowItWorks from "@/components/HowItWorks";
import IndependenceDisclosure from "@/components/IndependenceDisclosure";
import FinalCTA from "@/components/FinalCTA";

export const metadata = pageMeta(
  "How Paid Shopping Assistance Works",
  "What happens when you call MartSupport: explain your need, review scope and price, and decide whether to proceed.",
  "/how-it-works",
);

const onCall = [
  "We answer as MartSupport and explain that we are an independent shopping-assistance service, not a retailer's official support line.",
  "We ask what you need help researching.",
  "We explain the available service, its scope and the price.",
  "We begin paid work only after you agree.",
  "We deliver the agreed assistance and explain any limitations.",
];

export default function Page() {
  return (
    <>
      <PageHero
        title="Know what to expect before you call"
        intro="A short, transparent process. You are never charged without agreeing to the scope and price first."
        location="how-hero"
      />
      <HowItWorks heading="Four simple steps" />
      <section className="section">
        <div className="container-x max-w-3xl">
          <h2 className="text-3xl">What happens on the call</h2>
          <ol className="mt-6 list-decimal space-y-3 pl-6">
            {onCall.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ol>
          <h2 className="mt-12 text-3xl">What we never ask for</h2>
          <p className="mt-4">
            Retailer passwords, one-time passcodes, or payment card security codes. If anyone asks you for these, do
            not share them.
          </p>
          <div className="mt-8">
            <IndependenceDisclosure />
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
