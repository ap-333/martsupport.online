import { Phone } from "lucide-react";
import { site } from "@/config/site";

/** Fixed bottom call bar, mobile only. Page body reserves space via pb-24. */
export default function MobileCallBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 pt-3 shadow-[0_-4px_12px_rgba(11,31,58,0.08)] lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={site.phone.href}
        data-cta="call"
        data-cta-location="mobile-bar"
        className="btn-call w-full"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        {site.cta.primary}
      </a>
      <p className="mt-1.5 text-center text-[11px] text-slate-500">Paid service. Pricing explained before you proceed.</p>
    </div>
  );
}
