import Link from "next/link";
import { site } from "@/config/site";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-md text-sm">
            {site.name} provides independent, human-led shopping guidance: product research, comparisons and
            shopping lists to help you decide.
          </p>
          <p className="mt-4 text-sm">
            Call us:{" "}
            <a href={site.phone.href} data-cta="call" data-cta-location="footer" className="font-bold text-brand-yellow">
              {site.phone.display}
            </a>
          </p>
          <p className="mt-1 text-sm">
            <span className="sr-only">Address: </span>
            {site.legalName}, {site.address.display}
          </p>
          {site.email && (
            <p className="mt-1 text-sm">
              Email:{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-white underline">
                {site.email}
              </a>
            </p>
          )}
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {site.nav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-white hover:underline">
                  {i.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:text-white hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Legal</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {site.legalNav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-white hover:underline">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x space-y-2 py-6 text-xs text-slate-400">
          <p>{site.disclosures.paid}</p>
          <p>{site.disclosures.footer}</p>
          <p>
            {site.name} is a brand of {site.legalName}. &copy; {new Date().getFullYear()} {site.legalName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
