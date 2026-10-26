import type { Metadata } from "next";
import { site } from "@/config/site";

type Title = NonNullable<Metadata["title"]>;

const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: independent, paid shopping assistance` };

/** Per-page metadata. Repeats siteName/locale because a page-level openGraph replaces the layout's. */
export function pageMeta(title: Title, description: string, path: string): Metadata {
  const ogTitle = typeof title === "string" ? `${title} | ${site.name}` : "absolute" in title ? title.absolute : site.name;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: ["/twitter-image"] },
  };
}
