import { lastUpdated } from "@/config/site";
import PageHero from "./PageHero";

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} intro={`Last updated: ${lastUpdated}`} cta={false} eyebrow="Legal" />
      <section className="section">
        <div className="container-x">
          <div className="prose-legal card max-w-3xl">{children}</div>
        </div>
      </section>
    </>
  );
}
