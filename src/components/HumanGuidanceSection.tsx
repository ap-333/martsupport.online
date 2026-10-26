import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import PhoneCTA from "./PhoneCTA";

const points = [
  "Describe your requirements in your own words",
  "Ask questions and get plain-English answers",
  "Discuss relevant options with a human assistant",
  "Leave knowing what to check before you buy",
];

export default function HumanGuidanceSection() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 lg:order-2">
          <Image
            src="/images/guidance-on-the-phone.jpg"
            alt="Smiling man on a phone call with a laptop open in front of him"
            fill
            sizes="(min-width: 1024px) 540px, 92vw"
            className="object-cover object-[55%_30%]"
          />
        </div>
        <div className="lg:order-1">
          <h2 className="text-3xl sm:text-4xl">A Real Conversation About What You Need.</h2>
          <p className="mt-4">
            Search results and spec sheets can only go so far. With MartSupport, you talk to a person who listens to what
            matters to you, helps you make sense of the differences, and points out what to double-check with the seller.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                <span className="font-medium text-navy">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <PhoneCTA location="human-guidance" />
          </div>
        </div>
      </div>
    </section>
  );
}
