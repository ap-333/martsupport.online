import { CheckCircle2 } from "lucide-react";
import { plans, planNotes } from "@/config/plans";
import { site } from "@/config/site";

export default function PricingPlans({ heading = "Choose the level of help you need" }: { heading?: string }) {
  return (
    <section className="section bg-white" aria-labelledby="plans-heading">
      <div className="container-x">
        <h2 id="plans-heading" className="max-w-2xl text-3xl sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-3 max-w-2xl">
          Three simple service plans. Call to talk through your needs, and we&apos;ll recommend the right one before
          you decide.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.id}
              className={`card relative flex flex-col ${
                p.popular ? "border-2 border-navy shadow-md" : ""
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold text-navy">
                  Most popular
                </span>
              )}
              <h3 className="text-xl">{p.name}</h3>
              <p className="mt-1 text-sm">{p.summary}</p>
              <p className="mt-5 flex items-baseline gap-1 text-navy">
                <span className="text-4xl font-extrabold">${p.price}</span>
                <span className="text-sm font-medium text-slate-500">one-time</span>
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Best for</p>
              <p className="text-sm">{p.bestFor}</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <a
                  href={site.phone.href}
                  data-cta="call"
                  data-cta-location={`plan-${p.id}`}
                  className="btn-call w-full"
                >
                  Call About {p.name}
                </a>
              </div>
            </article>
          ))}
        </div>

        <ul className="mt-8 space-y-1.5 text-sm">
          {planNotes.map((n) => (
            <li key={n} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" aria-hidden="true" />
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
