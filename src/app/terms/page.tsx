import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/config/site";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta(
  "Terms of Service",
  "The scope, limitations and terms for MartSupport's independent, paid shopping-assistance service, including what we do and do not do.",
  "/terms",
);

export default function Page() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your use of {site.domain} and the shopping-assistance
        services offered by {site.legalName} under the {site.name} brand (&quot;we&quot;, &quot;us&quot;). By using
        the website or engaging our services you agree to these Terms. If you do not agree, please do not use them.
      </p>

      <h2>1. Who we are, and who we are not</h2>
      <p>
        {site.name} is an independent business. We are not a retailer, not any retailer&apos;s customer service
        department, and not affiliated with, endorsed by or sponsored by Walmart or any other retailer. Retailer and
        brand names mentioned on this site belong to their owners and are used only to identify them.
      </p>

      <h2>2. The service</h2>
      <p>
        We provide paid, human-led shopping guidance: product research, comparisons, product finding and shopping
        lists, delivered according to the plan and scope we agree with you. The scope and price are explained before
        paid work begins, and we start only after you agree. See our <Link href="/pricing">Pricing</Link> page for the
        current plans.
      </p>

      <h2>3. What we do not do</h2>
      <ul>
        <li>We do not access or manage retailer accounts, passwords, orders, returns, refunds, memberships or payments.</li>
        <li>We do not provide a retailer&apos;s official customer support, and we cannot change, cancel or track your orders with any seller.</li>
        <li>We do not guarantee the lowest price, stock, delivery times, compatibility or fit.</li>
        <li>We do not purchase products on your behalf. You buy directly from the seller you choose, unless a separate arrangement is explicitly agreed in writing.</li>
        <li>We do not provide professional, legal, financial, medical, electrical, plumbing or safety advice.</li>
      </ul>

      <h2>4. Your responsibilities</h2>
      <ul>
        <li>Give us accurate and complete information about what you need.</li>
        <li>Verify product details, availability, price, compatibility and return terms with the seller before you buy.</li>
        <li>Do not share retailer passwords, one-time passcodes or other login credentials with us.</li>
        <li>Use the service lawfully and respectfully.</li>
      </ul>

      <h2>5. Fees and payment</h2>
      <p>
        Fees are one-time service fees for research and guidance, confirmed with you before work begins. They do not
        include the cost of any product, which you pay to the seller. We do not enroll you in subscriptions or
        recurring charges without your clear, separate agreement. Cancellations and refunds are described in our{" "}
        <Link href="/refund-policy">Refund and Cancellation Policy</Link>.
      </p>

      <h2>6. Third-party sellers and information</h2>
      <p>
        Our guidance is based on information available to us at the time, which comes from sellers, manufacturers and
        other sources we do not control. Sellers set their own prices, stock, promotions, shipping and return terms,
        which can change at any time. Your purchase is a contract between you and the seller and is subject to the
        seller&apos;s terms.
      </p>

      <h2>7. Communications</h2>
      <p>
        When you call us or ask us to call you back, you agree that we may contact you at that number about your
        request. We will not use your number for unrelated marketing without your consent. See our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link> for how we handle personal information, including call
        recording notices.
      </p>

      <h2>8. Acceptable use of the website</h2>
      <p>
        You may not misuse the website, attempt to disrupt or gain unauthorized access to it, scrape it at scale,
        impersonate us or any other person, or use it to mislead others about our relationship with any retailer.
      </p>

      <h2>9. Intellectual property</h2>
      <p>
        The website, text, design and the {site.name} name and logo belong to {site.legalName} or its licensors. You
        may view and use the website for personal, non-commercial purposes. Deliverables we prepare for you may be used
        by you for your own shopping decisions. Third-party names and marks belong to their owners.
      </p>

      <h2>10. Disclaimers</h2>
      <p>
        The website and our guidance are provided &quot;as is&quot; and &quot;as available&quot;. To the fullest
        extent permitted by law, we disclaim all warranties, express or implied, including merchantability, fitness for
        a particular purpose and non-infringement. Our guidance is informational and is not a guarantee of any outcome.
      </p>

      <h2>11. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {site.legalName} will not be liable for indirect, incidental, special,
        consequential or punitive damages, or for losses arising from purchases you make from sellers or from seller
        information that is inaccurate or changes. Our total liability for any claim relating to the service is limited
        to the fees you paid us for the service that gave rise to the claim. Some jurisdictions do not allow certain
        limitations, so parts of this section may not apply to you.
      </p>

      <h2>12. Governing law and disputes</h2>
      <p>
        These Terms are governed by the laws of the United States and of the state in which {site.legalName} is
        organized, without regard to conflict-of-law rules. Before starting a formal dispute, please contact us so we
        can try to resolve it informally.
      </p>

      <h2>13. Changes</h2>
      <p>
        We may update these Terms from time to time. The updated version will be posted here with a new &quot;Last
        updated&quot; date, and continued use of the service after that date means you accept the changes.
      </p>

      <h2>14. Contact</h2>
      <p>
        {site.legalName}, {site.address.display}. Questions about these Terms? Call{" "}
        <a href={site.phone.href}>{site.phone.display}</a> or visit our{" "}
        <Link href="/contact">contact page</Link>. See also our <Link href="/advertising-policy">Advertising Policy</Link>.
      </p>
    </LegalPage>
  );
}
