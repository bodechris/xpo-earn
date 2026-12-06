import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://earn.biznesxpo.com";
  return ["/", "/privacy", "/cookies", "/terms"].map((path) => ({
    url: new URL(path, base).href,
  }));
}
