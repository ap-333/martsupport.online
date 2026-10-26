import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/config/content";

/** Native <details> accordion: keyboard and screen-reader accessible without JS. */
export default function FAQAccordion({ items }: { items: FAQ[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="group rounded-xl border border-slate-200 bg-white">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold text-navy [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown
              className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="px-5 pb-5 text-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
