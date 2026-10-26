"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MessageCircle, Pause, Play } from "lucide-react";
import { heroSlides } from "@/config/content";
import Icon from "./Icon";

const INTERVAL_MS = 7000;
const COUNT = heroSlides.length;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || hovering) return;
    const t = window.setTimeout(() => setIndex((n) => (n + 1) % COUNT), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [index, playing, hovering]);

  const go = (n: number) => setIndex((n + COUNT) % COUNT);
  const slide = heroSlides[index];
  const btn =
    "inline-flex h-11 w-11 items-center justify-center rounded-full text-white ring-1 ring-white/30 transition hover:bg-white/15";

  return (
    <div
      className="relative mx-auto w-full max-w-xl lg:max-w-none"
      role="group"
      aria-roledescription="carousel"
      aria-label="Examples of shopping questions we help with"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div className="relative pb-8">
        <div
          className="absolute inset-0 bottom-8 translate-x-3 -translate-y-3 rounded-3xl border-2 border-brand-yellow/70"
          aria-hidden="true"
        />
        <div
          className="relative aspect-[16/10] overflow-hidden rounded-3xl ring-1 ring-white/15 lg:aspect-[4/3.4]"
          aria-live={playing ? "off" : "polite"}
        >
          {heroSlides.map((s, i) => (
            <div
              key={s.image.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${COUNT}`}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
            >
              <Image
                src={s.image.src}
                alt={s.image.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 480px, 92vw"
                className={`object-cover ${s.image.position}`}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-navy/10" aria-hidden="true" />
        </div>

        {/* Conversation overlay for the active slide; re-keyed so the entrance animation replays. */}
        <div key={index} aria-hidden="true">
          <div
            className="absolute -left-2 top-5 w-[68%] max-w-[16rem] motion-safe:animate-[popup-in_0.6s_ease-out_both] sm:-left-6 sm:top-8"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="motion-safe:animate-[float_7s_ease-in-out_infinite]">
              <div className="flex items-start gap-2.5 rounded-2xl rounded-tl-sm bg-white p-3 shadow-xl ring-1 ring-black/5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-brand-yellow">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <p className="text-[13px] font-medium leading-snug text-navy">{slide.question}</p>
              </div>
            </div>
          </div>

          <div
            className="absolute -right-1 top-[42%] motion-safe:animate-[popup-in_0.6s_ease-out_both] sm:-right-5"
            style={{ animationDelay: "0.9s" }}
          >
            <div className="motion-safe:animate-[float_6s_ease-in-out_infinite_1s]">
              <div className="flex items-center gap-1.5 rounded-full bg-navy/85 px-3.5 py-2.5 shadow-lg ring-1 ring-brand-yellow/60 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow motion-safe:animate-[dot_1.2s_ease-in-out_infinite]" />
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow motion-safe:animate-[dot_1.2s_ease-in-out_0.2s_infinite]" />
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow motion-safe:animate-[dot_1.2s_ease-in-out_0.4s_infinite]" />
              </div>
            </div>
          </div>

          <div
            className="absolute -bottom-1 right-2 w-[78%] max-w-[18rem] motion-safe:animate-[popup-in_0.6s_ease-out_both] sm:right-5"
            style={{ animationDelay: "1.5s" }}
          >
            <div className="motion-safe:animate-[float_8s_ease-in-out_infinite_0.5s]">
              <p className="rounded-2xl rounded-tr-sm bg-brand-yellow p-3.5 text-[13px] font-semibold leading-snug text-navy shadow-xl">
                {slide.reply}
                <span className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-navy/70">
                  <MessageCircle className="h-3 w-3" /> A real person, not a script
                </span>
              </p>
            </div>
          </div>

          <div className="absolute -bottom-1 left-3 hidden gap-2 sm:flex">
            {slide.chips.map((c) => (
              <span
                key={c.label}
                className="inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/20 backdrop-blur"
              >
                <Icon name={c.icon} className="h-3.5 w-3.5 text-brand-yellow" /> {c.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center" role="group" aria-label="Choose slide">
          {heroSlides.map((s, i) => (
            <button
              key={s.image.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show example ${i + 1} of ${COUNT}`}
              aria-current={i === index}
              className="group flex h-8 w-7 items-center justify-center"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-brand-yellow" : "w-2 bg-white/40 group-hover:bg-white/70"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setPlaying((p) => !p)} className={btn} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
            {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => go(index - 1)} className={btn} aria-label="Previous example">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(index + 1)} className={btn} aria-label="Next example">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
