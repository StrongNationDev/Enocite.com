import type { MetadataRoute } from "next";
import { informationPages } from "@/lib/information-content";
import { getPublishedInsightArticles } from "@/lib/insights";
import { servicePages } from "@/lib/service-content";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.siteUrl) {
    return [];
  }

  return [
    { url: `${siteConfig.siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    {
      url: `${siteConfig.siteUrl}/services/`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...servicePages.map(({ slug }) => ({
      url: `${siteConfig.siteUrl}/services/${slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...Object.values(informationPages).map(({ slug }) => ({
      url: `${siteConfig.siteUrl}/${slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    {
      url: `${siteConfig.siteUrl}/client-feedback/`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.siteUrl}/insights/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...getPublishedInsightArticles().map((article) => ({
      url: `${siteConfig.siteUrl}/insights/${article.slug}/`,
      lastModified: new Date(
        `${article.updatedAt ?? article.publishedAt}T00:00:00.000Z`,
      ),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${siteConfig.siteUrl}/contact/`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
