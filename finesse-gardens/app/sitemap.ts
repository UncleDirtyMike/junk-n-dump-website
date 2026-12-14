import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const paths = [
    "",
    "/services",
    "/services/gardening",
    "/services/landscaping",
    "/services/tree-services",
    "/services/waste-removal",
    "/gallery",
    "/areas",
    "/reviews",
    "/about",
    "/contact",
  ];
  return paths.map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
