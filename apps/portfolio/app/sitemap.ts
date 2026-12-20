import type { MetadataRoute } from "next";
import { sitemapOrigin, staticRoutes } from "@/content/site";
import { work } from "@/content/work";
import { audiences } from "@/content/decisions";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes,...Object.keys(audiences).map(key=>"/"+key),...work.map(w=>"/work/"+w.slug)]
    .map(path=>({url:new URL(path,sitemapOrigin).toString()}));
}
