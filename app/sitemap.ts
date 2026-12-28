import type { MetadataRoute } from "next";
import { canonical, listed } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return listed.map((path) => ({ url: canonical(path) }));
}
