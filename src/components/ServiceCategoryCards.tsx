import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/config/content";
import { site } from "@/config/site";
import Icon from "./Icon";

export default function ServiceCategoryCards({ heading = "What We Can Help You Research" }: { heading?: string }) {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <h2 className="max-w-2xl text-3xl sm:text-4xl">{heading}</h2>
        <p className="mt-3 max-w-2xl">
          Practical research and comparison help across everyday shopping categories. You buy directly from the seller
          you choose.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <article key={c.title} className="card flex flex-col overflow-hidden !p-0">
              <div className="relative aspect-[4/3] w-full bg-slate-100">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
                  className={`object-cover ${c.image.position ?? "object-center"}`}
                />
                <span className="absolute -bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-brand-yellow shadow-md ring-4 ring-white">
                  <Icon name={c.icon} />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-9">
              <h3 className="text-lg">{c.title}</h3>
              <p className="mt-2 text-sm">{c.text}</p>
              <p className="mt-3 text-sm">
                <strong className="text-navy">Deliverable:</strong> {c.deliverable}
              </p>
              <div className="mt-auto pt-5">
                <Link href={c.href} className="inline-flex items-center gap-1 text-sm font-bold text-navy hover:underline">
                  Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={site.phone.href}
                  data-cta="call"
                  data-cta-location={`service-card-${c.title}`}
                  className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-brand-yellow px-4 text-sm font-bold text-navy hover:bg-brand-yellow-dark"
                >
                  {site.cta.primary}
                </a>
              </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
