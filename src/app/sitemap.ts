import type { MetadataRoute } from "next";
import { ARTICLES } from "@/data/articles";
import { NAV_ITEMS, SITE_URL, localizePath } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-11-27T00:00:00.000Z");

  const staticEntries: MetadataRoute.Sitemap = NAV_ITEMS.flatMap((item) => {
    const thUrl = `${SITE_URL}${item.thPath}`;
    const enUrl = `${SITE_URL}${item.enPath}`;
    const priority = item.key === "home" ? 1.0 : item.key === "articles" || item.key === "projects" ? 0.9 : 0.8;

    return [
      {
        url: thUrl,
        lastModified: now,
        changeFrequency: item.key === "home" || item.key === "articles" ? "weekly" : "monthly",
        priority,
        alternates: {
          languages: {
            th: thUrl,
            en: enUrl,
          },
        },
      },
      {
        url: enUrl,
        lastModified: now,
        changeFrequency: item.key === "home" || item.key === "articles" ? "weekly" : "monthly",
        priority,
        alternates: {
          languages: {
            th: thUrl,
            en: enUrl,
          },
        },
      },
    ];
  });

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.flatMap((article) => {
    const thUrl = `${SITE_URL}${localizePath("th", `/articles/${article.slug}`)}`;
    const enUrl = `${SITE_URL}${localizePath("en", `/articles/${article.slug}`)}`;
    const lastMod = new Date(article.updatedAt);

    return [
      {
        url: thUrl,
        lastModified: lastMod,
        changeFrequency: "monthly",
        priority: article.isPillar ? 0.95 : 0.8,
        alternates: {
          languages: {
            th: thUrl,
            en: enUrl,
          },
        },
      },
      {
        url: enUrl,
        lastModified: lastMod,
        changeFrequency: "monthly",
        priority: article.isPillar ? 0.95 : 0.8,
        alternates: {
          languages: {
            th: thUrl,
            en: enUrl,
          },
        },
      },
    ];
  });

  return [...staticEntries, ...articleEntries];
}
