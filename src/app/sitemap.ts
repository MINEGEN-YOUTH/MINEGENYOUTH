import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://minegenyouth.example.com";
  const routes = ["", "/about", "/operations", "/expertise", "/sustainability", "/outcomes", "/team", "/contact"];
  const now = new Date();

  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: now,
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.8,
  }));
}
