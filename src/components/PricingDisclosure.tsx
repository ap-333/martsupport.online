import Link from "next/link";
import PhoneCTA from "./PhoneCTA";

export default function PricingDisclosure() {
  return (
    <section className="section bg-navy text-white">
      <div className="container-x max-w-3xl text-center">
        <h2 className="text-3xl !text-white sm:text-4xl">Clear Service. Clear Pricing.</h2>
        <p className="mt-4 text-slate-200">
          MartSupport provides independent, paid shopping guidance. The price depends on the assistance requested and
          the agreed scope of work. Call to discuss your needs and review the applicable price before deciding whether
          to proceed. No paid work begins until you agree.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <PhoneCTA location="pricing" label="Call to Discuss Scope and Price" />
          <Link href="/pricing" className="text-sm font-semibold text-brand-yellow underline">
            Read how pricing works
          </Link>
        </div>
      </div>
    </section>
  );
}
