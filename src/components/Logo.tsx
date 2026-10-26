import Link from "next/link";
import { site } from "@/config/site";
import LogoMark from "./LogoMark";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[21px] font-bold tracking-[-0.02em] ${light ? "text-white" : "text-navy"}`}
        >
          Mart<span className="font-medium">Support</span>
        </span>
        <span
          className={`mt-1.5 hidden text-[9px] font-semibold uppercase tracking-[0.18em] sm:block ${
            light ? "text-brand-yellow" : "text-slate-500"
          }`}
        >
          Independent shopping assistance
        </span>
      </span>
    </Link>
  );
}
