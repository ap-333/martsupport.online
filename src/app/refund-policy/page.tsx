import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/config/site";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta(
  "Refund and Cancellation Policy",
  "How cancellations and refunds work for MartSupport's paid shopping-assistance plans, and what we cannot refund.",
  "/refund-policy",
);

export default function Page() {
  return (
    <LegalPage title="Refund and Cancellation Policy">
      <p>
        This policy applies to service fees paid to {site.legalName} for {site.name} shopping-assistance plans. It does
        not apply to anything you buy from a retailer or seller.
      </p>

      <h2>1. What this policy does not cover</h2>
      <p>
        We are an independent service and are not affiliated with any retailer. We do not process orders, returns,
        refunds or exchanges for any seller, and we cannot change or cancel your orders. Refunds and returns for
        products you buy are governed by the seller&apos;s own policy, so please contact the seller directly.
      </p>

      <h2>2. Before you pay</h2>
      <p>
        We explain the plan, scope and price before paid work begins, and we start only after you agree. You may decline
        at any time before agreeing, at no charge. Our fees are one-time, and we do not set up recurring charges or
        subscriptions without your clear, separate agreement.
      </p>

      <h2>3. Cancelling a plan</h2>
      <ul>
        <li>If you cancel before we have started work, you are entitled to a full refund of the fee.</li>
        <li>If work has already started, contact us as soon as possible. We will review the work completed and the terms agreed with you, and refund any portion not yet performed where appropriate.</li>
      </ul>

      <h2>4. When we will refund</h2>
      <ul>
        <li>You were charged in error or more than once for the same plan.</li>
        <li>You were charged for work you did not agree to.</li>
        <li>We did not deliver the assistance described in the plan we agreed with you.</li>
      </ul>

      <h2>5. Limits</h2>
      <p>
        Because sellers control prices, stock and promotions, a change in a seller&apos;s price or availability after we
        deliver our guidance is not, by itself, a reason for a refund. Our fee covers research and guidance, not the
        outcome of any purchase.
      </p>

      <h2>6. How to request a refund</h2>
      <p>
        Call us at <a href={site.phone.href}>{site.phone.display}</a> or use the details on our{" "}
        <Link href="/contact">contact page</Link>, and tell us the plan and the date of the charge. We will review your
        request promptly and let you know the outcome. Approved refunds are returned to the original payment method,
        and your bank or card issuer may take additional time to post them.
      </p>

      <h2>7. Payment disputes</h2>
      <p>
        If you see a charge you do not recognize, please contact us first so we can look into it quickly. You also keep
        any rights you have with your card issuer or bank.
      </p>
    </LegalPage>
  );
}
