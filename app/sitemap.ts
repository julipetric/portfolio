import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", site.url).href, changeFrequency: "monthly", priority: 1 },
    ...site.work.cases.map((c) => ({
      url: new URL(`/work/${c.slug}`, site.url).href,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
