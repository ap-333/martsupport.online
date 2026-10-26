import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/config/site";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta(
  "Advertising Policy",
  "How MartSupport advertises: who we are, what we do and do not offer, how we use retailer names, and how we handle pricing and calls.",
  "/advertising-policy",
);

export default function Page() {
  return (
    <LegalPage title="Advertising Policy">
      <p>
        {site.legalName}, operating as {site.name}, advertises its independent shopping-assistance service online. This
        policy describes the standards we hold our advertising to, so that you know what to expect before you click or
        call.
      </p>

      <h2>1. We are an independent business</h2>
      <p>
        {site.name} is an independent, paid service. We are not a retailer and not any retailer&apos;s official
        customer service or support line, and we are not affiliated with, endorsed by or sponsored by Walmart or any
        other retailer. Our advertisements, website and phone greeting identify us as {site.name}.
      </p>

      <h2>2. What our advertising will and will not say</h2>
      <p>Our ads and landing pages are intended to describe only what we actually provide:</p>
      <ul>
        <li>Human-led help researching products, comparing options, finding specific items and preparing shopping lists.</li>
        <li>A paid service, with the scope and price explained before any paid work begins.</li>
      </ul>
      <p>Our ads will not claim or imply that we can:</p>
      <ul>
        <li>Provide a retailer&apos;s official customer support, or speak or act on a retailer&apos;s behalf.</li>
        <li>Change, track, cancel or resolve orders, returns, refunds, memberships or accounts with a retailer.</li>
        <li>Access, recover or manage retailer accounts, passwords or payment information.</li>
        <li>Guarantee the lowest price, stock, discounts or compatibility.</li>
      </ul>

      <h2>3. Use of retailer names and trademarks</h2>
      <p>
        We may refer to a retailer by name only to describe where products are sold or to clarify that we are not
        affiliated with it. We do not use retailer logos, brand colors, uniforms, product pages or packaging in our
        advertising, and we do not use a retailer&apos;s name in a way that suggests we are, or are connected to, that
        retailer. All trademarks belong to their respective owners.
      </p>

      <h2>4. Price transparency</h2>
      <p>
        We do not advertise free services we do not offer, invented discounts or unverified savings claims, and we do
        not use false urgency such as fake countdowns or scarcity. Our current plans and fees are listed on the{" "}
        <Link href="/pricing">Pricing</Link> page. Fees are one-time, exclude product costs, and are confirmed with you
        before paid work starts.
      </p>

      <h2>5. Consistency between ads, website and calls</h2>
      <p>
        The message in an ad should match the landing page it leads to and the conversation you have when you call.
        When you call, we introduce ourselves as {site.name}, explain that we are an independent paid service, and
        review the scope and price with you before you decide whether to proceed.
      </p>

      <h2>6. Reviews and testimonials</h2>
      <p>
        We do not publish fabricated reviews, testimonials, ratings, customer counts or credentials. If we publish any
        in future, they will be genuine and verifiable.
      </p>

      <h2>7. Advertising platform policies and measurement</h2>
      <p>
        We aim to comply with the advertising policies of the platforms we use, including their rules on
        misrepresentation, trademarks, pricing and personalized advertising. We use Google&apos;s advertising measurement tag
        to learn which ads lead to calls; see our <Link href="/privacy-policy">Privacy Policy</Link> for how
        information is handled and how to opt out.
      </p>

      <h2>8. Report a concern</h2>
      <p>
        If you believe one of our advertisements is misleading, or you reached us believing we were a retailer&apos;s
        official support, please tell us. Call <a href={site.phone.href}>{site.phone.display}</a> or use the{" "}
        <Link href="/contact">contact page</Link>, and we will review the ad and correct it where needed. If you are
        looking for a retailer&apos;s official support, please contact that retailer directly through its own website
        or app.
      </p>
    </LegalPage>
  );
}
