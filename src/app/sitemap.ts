import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://helabellahevents.com";
  const staticRoutes = ["", "/services", "/portfolio", "/about", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const portfolioRoutes = siteConfig.portfolio.map((item) => ({
    url: `${baseUrl}/portfolio/${item.slug}`,
    lastModified: new Date("2026-12-01"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...portfolioRoutes];
}
