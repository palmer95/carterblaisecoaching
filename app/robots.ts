import type { MetadataRoute } from "next";
import { brand, isLive } from "@/content/site";
/**
 * The draft is kept out of search by the "noindex" on every page (see layout.tsx and
 * next.config.ts). Blocking crawlers here as well would stop them from reading it.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, ...(isLive && { sitemap: `${brand.url}/sitemap.xml` }) };
}
