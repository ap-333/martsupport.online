"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/config/site";
import Logo from "./Logo";
import PhoneCTA from "./PhoneCTA";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap text-sm font-semibold text-navy hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <PhoneCTA location="header" label={site.cta.header} className="hidden !min-h-10 !py-2 !text-sm whitespace-nowrap lg:inline-flex" />
          <a
            href={site.phone.href}
            data-cta="call"
            data-cta-location="header-mobile"
            aria-label={site.cta.primary}
            className="inline-flex h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-yellow px-3 text-sm font-bold text-navy sm:px-5 lg:hidden"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">{site.cta.header}</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-slate-200 bg-white lg:hidden">
          <ul className="container-x py-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-semibold text-navy"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
