import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/content";
import { siteUrl as baseUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes = [
    "/",
    "/work",
    "/services",
    "/about",
    "/contact",
    ...caseStudies.map((c) => `/work/${c.slug}`),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "monthly" : "yearly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
