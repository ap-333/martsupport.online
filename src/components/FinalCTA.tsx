import { site } from "@/config/site";
import PhoneCTA from "./PhoneCTA";
import IndependenceDisclosure from "./IndependenceDisclosure";

export default function FinalCTA({ heading = "Let's Make Your Next Shopping Decision Easier." }: { heading?: string }) {
  return (
    <section className="section bg-navy text-white">
      <div className="container-x max-w-3xl text-center">
        <h2 className="text-3xl !text-white sm:text-4xl">{heading}</h2>
        <div className="mt-8 flex flex-col items-center gap-3">
          <PhoneCTA location="final" />
          <a
            href={site.phone.href}
            data-cta="call"
            data-cta-location="final-number"
            className="text-2xl font-extrabold text-brand-yellow"
          >
            {site.phone.display}
          </a>
          <p className="text-sm font-semibold text-slate-200">{site.disclosures.paid}</p>
        </div>
        <div className="mt-8 text-left">
          <IndependenceDisclosure dark />
        </div>
      </div>
    </section>
  );
}
