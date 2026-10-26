import Script from "next/script";
import { site } from "@/config/site";

/** Google tag (gtag.js). Production only, so local development doesn't pollute Google Ads data. */
export default function GoogleTag() {
  if (process.env.NODE_ENV !== "production" || !site.googleTagId) return null;
  const id = site.googleTagId;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}
