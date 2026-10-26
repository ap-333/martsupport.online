import { Mail, MapPin, Phone } from "lucide-react";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/config/site";
import PageHero from "@/components/PageHero";
import PhoneCTA from "@/components/PhoneCTA";
import IndependenceDisclosure from "@/components/IndependenceDisclosure";

export const metadata = pageMeta(
  "Contact Us by Phone",
  "Call MartSupport to talk to a real person about your shopping needs. Independent, paid service.",
  "/contact",
);

export default function Page() {
  return (
    <>
      <PageHero title="Contact MartSupport" intro="The fastest way to reach us is by phone." cta={false} />
      <section className="section">
        <div className="container-x grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="card">
            <Phone className="h-6 w-6 text-navy" aria-hidden="true" />
            <h2 className="mt-3 text-xl">Call us</h2>
            <p className="mt-2">
              <a href={site.phone.href} data-cta="call" data-cta-location="contact-number" className="text-2xl font-extrabold text-navy">
                {site.phone.display}
              </a>
            </p>
            <div className="mt-5">
              <PhoneCTA location="contact" />
            </div>
            <p className="mt-3 text-sm font-semibold">{site.disclosures.paid}</p>
          </div>
          <div className="card">
            <MapPin className="h-6 w-6 text-navy" aria-hidden="true" />
            <h2 className="mt-3 text-xl">Business address</h2>
            <address className="mt-2 not-italic">
              {site.legalName}
              <br />
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </address>
          </div>
          {site.email && (
            <div className="card">
              <Mail className="h-6 w-6 text-navy" aria-hidden="true" />
              <h2 className="mt-3 text-xl">Email</h2>
              <p className="mt-2">
                <a href={`mailto:${site.email}`} className="font-bold text-navy underline">
                  {site.email}
                </a>
              </p>
              <p className="mt-2 text-sm">Please don&apos;t email passwords, card numbers or one-time codes.</p>
            </div>
          )}
        </div>
        <div className="container-x mt-8 max-w-4xl">
          <IndependenceDisclosure />
        </div>
      </section>
    </>
  );
}
