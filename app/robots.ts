import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Unlisted internal billing tool — never crawl or follow.
      disallow: ["/billing"],
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
