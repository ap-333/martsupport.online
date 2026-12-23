import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileCallBar from "@/components/MobileCallBar";
import JsonLd from "@/components/JsonLd";
import GoogleTag from "@/components/GoogleTag";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_US",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F3A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={inter.variable}>
      <body className="pb-24 lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-navy"
        >
          Skip to main content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${site.url}/#organization`,
                name: site.name,
                legalName: site.legalName,
                url: site.url,
                logo: `${site.url}/icon-512.png`,
                image: `${site.url}/og-image.png`,
                telephone: site.phone.href.replace("tel:", ""),
                description: site.description,
                areaServed: { "@type": "Country", name: "United States" },
                address: {
                  "@type": "PostalAddress",
                  streetAddress: site.address.street,
                  addressLocality: site.address.city,
                  addressRegion: site.address.region,
                  postalCode: site.address.postalCode,
                  addressCountry: site.address.country,
                },
              },
              {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                url: site.url,
                name: site.name,
                inLanguage: "en-US",
                publisher: { "@id": `${site.url}/#organization` },
              },
            ],
          }}
        />
        <GoogleTag />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileCallBar />
      </body>
    </html>
  );
}
