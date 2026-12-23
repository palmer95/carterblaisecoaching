import type { MetadataRoute } from "next";
import { brand } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/coaching", "/results", "/about", "/apply"].map((p) => ({ url: brand.url + p }));
}
