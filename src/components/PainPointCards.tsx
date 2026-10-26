import { painPoints } from "@/config/content";
import Icon from "./Icon";

export default function PainPointCards() {
  return (
    <section className="section">
      <div className="container-x">
        <h2 className="max-w-2xl text-3xl sm:text-4xl">Shopping Shouldn&apos;t Be So Complicated.</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((p) => (
            <div key={p.title} className="card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-yellow text-navy">
                <Icon name={p.icon} />
              </span>
              <h3 className="mt-4 text-lg">{p.title}</h3>
              <p className="mt-2 text-sm">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
