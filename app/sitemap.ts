import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/siteConfig";
import { getRowSlugs, getTileIndex } from "../sanity/fetch";

const BASE = siteConfig.siteUrl;

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
  ];

  // CMS-driven routes. Wrapped so the static routes still emit if Sanity is down.
  let rowRoutes: MetadataRoute.Sitemap = [];
  let tileRoutes: MetadataRoute.Sitemap = [];
  try {
    const [rowSlugs, tiles] = await Promise.all([getRowSlugs(), getTileIndex()]);

    rowRoutes = rowSlugs.map((slug) => ({
      url: `${BASE}/row/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    tileRoutes = tiles.map((t) => {
      const updated = t.updatedAt ? new Date(t.updatedAt) : null;
      return {
        url: `${BASE}/title/${t.slug}`,
        lastModified: updated && !Number.isNaN(updated.getTime()) ? updated : now,
        changeFrequency: "monthly",
        priority: 0.9,
      };
    });
  } catch (err) {
    console.warn("[sitemap] CMS fetch failed, emitting static routes only:", err);
  }

  // Dedupe by URL.
  const seen = new Set<string>();
  return [...staticRoutes, ...rowRoutes, ...tileRoutes].filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
