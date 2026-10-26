import { ShieldCheck } from "lucide-react";
import { site } from "@/config/site";

export default function IndependenceDisclosure({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
        dark ? "border-white/20 bg-white/10 text-slate-100" : "border-slate-200 bg-white text-body"
      }`}
    >
      <ShieldCheck className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-brand-yellow" : "text-navy"}`} aria-hidden="true" />
      <p>
        <strong className={dark ? "text-white" : "text-navy"}>Independent business.</strong> {site.name} is not a
        retailer&apos;s customer service department and is not affiliated with or endorsed by Walmart or any other
        retailer. We do not access or manage private retailer accounts, orders, returns, refunds, memberships or
        payments.
      </p>
    </div>
  );
}
