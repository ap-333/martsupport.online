import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/config/site";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta(
  "Privacy Policy",
  "How MartSupport collects, uses, shares and protects your information, and how you can exercise your U.S. state privacy rights.",
  "/privacy-policy",
);

export default function Page() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This Privacy Policy explains how {site.legalName} (&quot;we&quot;, &quot;us&quot;), which operates the{" "}
        {site.name} brand and the website {site.domain}, collects, uses, shares and protects personal information. It
        applies to visitors of this website and to people who contact us by phone. We collect only the information we
        need to provide and improve the service.
      </p>

      <h2>1. Information we collect</h2>
      <p>Information you give us, for example when you call us or request assistance:</p>
      <ul>
        <li>Contact details, such as your name and phone number.</li>
        <li>Details about what you want help researching, such as product types, budget, features and preferences.</li>
        <li>Billing information if you agree to a paid plan. Payment card details are collected and processed by our payment processor.</li>
        <li>Anything else you choose to tell us when you communicate with us.</li>
      </ul>
      <p>Information collected automatically when you visit this website:</p>
      <ul>
        <li>Device and browser information, approximate location derived from your IP address, and the pages you view.</li>
        <li>Interactions such as clicks on our phone-call buttons. A click records that a call link was selected; it does not mean a call was connected.</li>
      </ul>

      <h2>2. Information we do not want</h2>
      <p>
        We will never ask for your retailer account passwords, one-time passcodes, or login credentials, and we do not
        need access to your retailer accounts. Please do not share these with anyone claiming to represent us. Do not
        send payment card numbers or government identification numbers by email or text message.
      </p>

      <h2>3. How we use information</h2>
      <ul>
        <li>To provide the shopping assistance you request and to communicate with you about it.</li>
        <li>To explain pricing, take payment for plans you agree to, and keep business and tax records.</li>
        <li>To operate, secure and improve this website and our service.</li>
        <li>To measure whether our website and advertising are working, in aggregate.</li>
        <li>To comply with legal obligations and to prevent fraud and abuse.</li>
      </ul>

      <h2>4. How we share information</h2>
      <p>We do not sell your personal information for money. We share information only with:</p>
      <ul>
        <li>Service providers that help us operate, such as telephone, payment processing, hosting and analytics providers, who may use it only to perform services for us.</li>
        <li>Professional advisers, regulators or authorities where required by law or to protect rights and safety.</li>
        <li>A successor, if our business is merged, sold or reorganized, subject to this policy.</li>
      </ul>
      <p>
        We do not share your information with retailers or sellers to purchase anything on your behalf, because we do
        not make purchases for you.
      </p>

      <h2>5. Cookies, analytics and advertising measurement</h2>
      <p>
        We may use cookies and similar technologies to keep the site working, understand how visitors use it, and
        measure the results of our advertising, such as whether a visit led to a tap on one of our call buttons. We use the Google tag, which
        sends information such as your IP address, device and browser details, and the pages you visit to Google so we
        can measure the performance of our Google Ads campaigns. Google handles that information under its own privacy
        policy, and you can manage ad personalization at{" "}
        <a href="https://adssettings.google.com" rel="noopener noreferrer">adssettings.google.com</a>. Where required by law we ask for
        consent before using non-essential technologies. You can control cookies in your browser settings. We honor
        the Global Privacy Control signal as an opt-out request where applicable law requires it. Because there is no
        common standard for &quot;Do Not Track&quot; browser signals, we do not respond to them separately.
      </p>

      <h2>6. Telephone calls</h2>
      <p>
        If we record or monitor a call for quality or training purposes, we will tell you at the start of the call. If
        you do not want a call recorded, tell us and we will end the recording or the call. We use your phone number
        to respond to your request, including calling you back if you ask us to. We do not use it for unrelated
        telemarketing without your consent.
      </p>

      <h2>7. How long we keep information</h2>
      <p>
        We keep personal information only as long as needed for the purposes in this policy, to meet legal, tax and
        accounting requirements, and to resolve disputes. When it is no longer needed we delete or de-identify it.
      </p>

      <h2>8. Security</h2>
      <p>
        We use reasonable administrative, technical and physical safeguards to protect personal information. No method
        of transmission or storage is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>9. Your privacy rights</h2>
      <p>
        Depending on where you live (for example California and other U.S. states with privacy laws), you may have the
        right to:
      </p>
      <ul>
        <li>Know what personal information we collect, use and disclose, and request a copy.</li>
        <li>Request correction of inaccurate personal information.</li>
        <li>Request deletion of your personal information, subject to legal exceptions.</li>
        <li>Opt out of the sale or sharing of personal information and of targeted advertising. We do not sell personal information for money.</li>
        <li>Not be discriminated against for exercising your rights.</li>
      </ul>
      <p>
        To make a request, call us at{" "}
        <a href={site.phone.href}>{site.phone.display}</a> or use the details on our{" "}
        <Link href="/contact">contact page</Link>. We may need to verify your identity before acting on a request. You
        may use an authorized agent, and we may ask for proof of their authority. If we decline a request you may
        appeal by contacting us again, and you may also contact your state attorney general.
      </p>

      <h2>10. Children</h2>
      <p>
        Our website and service are intended for adults and are not directed to children under 13. We do not knowingly
        collect personal information from children. If you believe a child has given us information, contact us and we
        will delete it.
      </p>

      <h2>11. Third-party websites</h2>
      <p>
        Our site may link to third-party websites, including retailers. We do not control them and are not responsible
        for their privacy practices. Please read their policies.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. We will post the updated version here with a new &quot;Last
        updated&quot; date. Material changes will be highlighted where required by law.
      </p>

      <h2>13. Contact us</h2>
      <p>
        {site.legalName}, operating as {site.name}, {site.address.display}. Phone:{" "}
        <a href={site.phone.href}>{site.phone.display}</a>. See the <Link href="/contact">contact page</Link> for other
        ways to reach us.
      </p>
    </LegalPage>
  );
}
