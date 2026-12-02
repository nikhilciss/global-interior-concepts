import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { categories, designs, vendors } from "@/data/seed";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/explore",
    "/categories",
    "/designers",
    "/about",
    "/how-it-works",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms-and-conditions",
    "/help",
    ...categories.map((c) => `/category/${c.id}`),
    ...designs.map((d) => `/design/${d.slug}`),
    ...vendors.map((v) => `/designer/${v.slug}`),
  ].map((p) => ({
    url: `${siteUrl}${p}/`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
