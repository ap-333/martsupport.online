import Image from "next/image";
import { site } from "@/config/site";
import PhoneCTA from "./PhoneCTA";

type Props = {
  eyebrow?: string;
  title: string;
  intro: string;
  cta?: boolean;
  location?: string;
  image?: { src: string; alt: string; position?: string };
};

export default function PageHero({ eyebrow = site.tagline, title, intro, cta = true, location = "page-hero", image }: Props) {
  return (
    <section className="bg-navy text-white">
      <div
        className={`container-x py-12 sm:py-16 ${image ? "grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]" : ""}`}
      >
        <div>
          <p className="eyebrow text-brand-yellow">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-3xl !text-white sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">{intro}</p>
          {cta && (
            <div className="mt-7 flex flex-col items-start gap-2">
              <PhoneCTA location={location} />
              <p className="text-sm font-semibold text-brand-yellow">{site.disclosures.paid}</p>
            </div>
          )}
        </div>
        {image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl ring-1 ring-white/15">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 480px, 92vw"
              className={`object-cover ${image.position ?? "object-center"}`}
            />
          </div>
        )}
      </div>
    </section>
  );
}
