import { site } from "@/config/site";
import PhoneCTA from "./PhoneCTA";
import HeroCarousel from "./HeroCarousel";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Decorative layers only: gradient, glows, dot grid, conversation motif, grain and a curved bottom edge. */
function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-700" />
      <div
        className="absolute -right-32 -top-40 h-[560px] w-[560px] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(255,194,32,0.30), rgba(255,194,32,0) 70%)" }}
      />
      <div
        className="absolute -bottom-48 -left-40 h-[520px] w-[520px] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(56,115,200,0.35), rgba(56,115,200,0) 70%)" }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1.2px, transparent 1.4px)",
          backgroundSize: "24px 24px",
          WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 85% 25%, #000, transparent 75%)",
          maskImage: "radial-gradient(ellipse 60% 70% at 85% 25%, #000, transparent 75%)",
        }}
      />
      <svg className="absolute right-[-3rem] top-6 hidden w-[34rem] lg:block" viewBox="0 0 520 420" fill="none">
        <g stroke="#FFC220" strokeWidth="2" strokeLinejoin="round" opacity="0.35">
          <path d="M70 40h250a30 30 0 0 1 30 30v110a30 30 0 0 1-30 30H170l-60 50v-50H70a30 30 0 0 1-30-30V70a30 30 0 0 1 30-30Z" />
        </g>
        <g stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" opacity="0.18">
          <path d="M250 190h200a30 30 0 0 1 30 30v90a30 30 0 0 1-30 30h-20v46l-56-46H250a30 30 0 0 1-30-30v-90a30 30 0 0 1 30-30Z" />
        </g>
        <g stroke="#FFC220" strokeWidth="1.5" opacity="0.22">
          <circle cx="380" cy="150" r="150" />
          <circle cx="380" cy="150" r="210" />
          <circle cx="380" cy="150" r="270" />
        </g>
      </svg>
      <div
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{ backgroundImage: GRAIN, backgroundSize: "160px 160px" }}
      />
      <svg
        className="absolute inset-x-0 bottom-[-1px] h-10 w-full text-surface sm:h-14"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0 56V28C240 0 480 0 720 20s480 24 720 0V56Z" />
      </svg>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-clip bg-navy text-white">
      <HeroBackdrop />
      <div className="container-x relative grid items-center gap-14 pb-24 pt-14 sm:pb-28 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow text-brand-yellow">{site.tagline}</p>
          <h1 className="mt-3 text-4xl !text-white sm:text-5xl">Shopping Questions? Talk to a Real Person.</h1>
          <p className="mt-5 max-w-xl text-lg text-slate-200">
            Comparing products, finding the right item, or deciding which option suits your needs can be confusing.
            Tell us what you&apos;re shopping for, and we&apos;ll help you work through your options.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <PhoneCTA location="hero" showNumber />
            <p className="text-sm font-semibold text-brand-yellow">{site.disclosures.paid}</p>
            <p className="text-xs text-slate-300">{site.disclosures.independent}</p>
          </div>
        </div>

        <HeroCarousel />
      </div>
    </section>
  );
}
