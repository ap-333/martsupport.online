"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { site } from "@/config/site";
import { startingPrice } from "@/config/plans";

const DELAY_MS = 15_000;
const STORAGE_KEY = "ms-call-popup-dismissed";

function wasDismissed() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Call prompt shown once, 15 seconds after the page loads. Dismissible by button,
 * backdrop or Escape, and not shown again this browser session. It is an honest
 * prompt: no countdowns, no scarcity, and the paid-service notice is in the dialog.
 */
export default function CallPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<Element | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable: popup simply may show again on next visit */
    }
    if (returnFocus.current instanceof HTMLElement) returnFocus.current.focus();
  }, []);

  useEffect(() => {
    if (wasDismissed()) return;
    const timer = window.setTimeout(() => {
      returnFocus.current = document.activeElement;
      setOpen(true);
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/70 p-0 sm:items-center sm:p-6"
      onClick={close}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="call-popup-title"
        aria-describedby="call-popup-desc"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white shadow-2xl motion-safe:animate-[popup-in_0.28s_ease-out] sm:rounded-3xl"
        style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/15"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="rounded-t-3xl bg-navy px-6 pb-6 pt-8 sm:rounded-t-3xl">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-yellow text-navy">
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 id="call-popup-title" className="mt-4 text-2xl !text-white">
            Still deciding? Talk it through with a real person.
          </h2>
        </div>

        <div className="px-6 pt-5">
          <p id="call-popup-desc" className="text-body">
            Tell us what you&apos;re shopping for and we&apos;ll help you compare your options. Plans start at $
            {startingPrice}, and we confirm the price with you before any paid work begins.
          </p>

          <a
            href={site.phone.href}
            data-cta="call"
            data-cta-location="popup"
            onClick={close}
            className="btn-call mt-5 w-full"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {site.cta.primary}
          </a>
          <p className="mt-2 text-center text-sm font-bold text-navy">{site.phone.display}</p>

          <button
            type="button"
            onClick={close}
            className="mt-3 flex min-h-11 w-full items-center justify-center text-sm font-semibold text-slate-600 underline"
          >
            No thanks, keep browsing
          </button>

          <p className="mt-3 text-center text-xs text-slate-500">{site.disclosures.independentShort}</p>
        </div>
      </div>
    </div>
  );
}
