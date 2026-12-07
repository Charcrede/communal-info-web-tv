import type { MetadataRoute } from "next";
import { absoluteUrl, indexable } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return indexable ? {
    rules: { userAgent: "*", allow: "/" },
    sitemap: [absoluteUrl("/sitemap.xml"), absoluteUrl("/news-sitemap.xml")],
  } : { rules: { userAgent: "*", disallow: "/" } };
}
