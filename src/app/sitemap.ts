import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return site.routes.map((path) => ({
    url: `${site.url}${path === "/" ? "/" : `${path}/`}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/privacy") || path === "/terms" || path === "/refund-policy" || path === "/advertising-policy" ? 0.3 : 0.7,
  }));
}

export const dynamic = "force-static";
