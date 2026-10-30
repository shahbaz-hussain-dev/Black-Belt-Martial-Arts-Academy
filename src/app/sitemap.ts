import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";

const ROUTES = ["", "/programs", "/schedule", "/faq", "/about", "/contact", "/enroll"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${siteConfig.siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
