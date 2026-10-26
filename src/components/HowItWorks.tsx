import { steps } from "@/config/content";

export default function HowItWorks({ heading = "How It Works" }: { heading?: string }) {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <h2 className="text-3xl sm:text-4xl">{heading}</h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-lg font-extrabold text-navy">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg">{s.title}</h3>
              <p className="mt-2 text-sm">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
