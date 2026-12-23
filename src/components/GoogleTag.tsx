import Script from "next/script";
import { site } from "@/config/site";

/**
 * Google tag plus click-to-call conversion tracking. Every tel: link reports each
 * conversion in site.callConversions; the link itself still dials as normal.
 * Production only, so local development doesn't pollute Google Ads data.
 */
export default function GoogleTag() {
  if (process.env.NODE_ENV !== "production" || !site.gtmId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${site.gtmId}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
function gtag_report_conversion() {
  ${JSON.stringify(site.callConversions)}.forEach(function (sendTo) {
    gtag('event', 'conversion', { send_to: sendTo });
  });
}
document.addEventListener('click', function (event) {
  if (event.target.closest && event.target.closest('a[href^="tel:"]')) gtag_report_conversion();
});`}
      </Script>
    </>
  );
}
