import type { MetadataRoute } from "next";
import { brand, isLive } from "@/content/site";
export default function robots(): MetadataRoute.Robots {
  return isLive
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${brand.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
