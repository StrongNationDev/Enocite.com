import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/site-footer";
import Header from "@/components/site-header";
import InsightArticlePage from "@/components/insight-article";
import {
  getInsightArticle,
  getInsightArticles,
} from "@/lib/insights";
import { getServicePage } from "@/lib/service-content";
import { siteConfig } from "@/lib/site-config";

type InsightRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getInsightArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: InsightRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightArticle(slug);
  if (!article) {
    notFound();
  }

  const canonical = `${siteConfig.siteUrl}/insights/${article.slug}/`;
  const socialImage = new URL(
    siteConfig.socialPreviewImage,
    siteConfig.siteUrl,
  ).toString();
  const socialTitle = `${article.title} | ${siteConfig.brandName}`;

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical },
    robots: {
      index: article.status === "published" && !siteConfig.isPreviewDeployment,
      follow: !siteConfig.isPreviewDeployment,
    },
    openGraph: {
      title: socialTitle,
      description: article.description,
      siteName: siteConfig.brandName,
      type: "article",
      url: canonical,
      ...(article.publishedAt
        ? {
            publishedTime: new Date(
              `${article.publishedAt}T00:00:00.000Z`,
            ).toISOString(),
          }
        : {}),
      ...(article.updatedAt
        ? {
            modifiedTime: new Date(
              `${article.updatedAt}T00:00:00.000Z`,
            ).toISOString(),
          }
        : {}),
      ...(article.author ? { authors: [article.author.name] } : {}),
      images: [
        {
          url: socialImage,
          width: 600,
          height: 573,
          alt: "ENOCITE official logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: article.description,
      images: [socialImage],
    },
  };
}

export default async function InsightArticleRoute({
  params,
}: InsightRouteProps) {
  const { slug } = await params;
  const articles = getInsightArticles();
  const article = articles.find((item) => item.slug === slug);
  if (!article) {
    notFound();
  }

  const relatedArticles = article.related
    .map((relatedSlug) => articles.find((item) => item.slug === relatedSlug))
    .filter((related): related is NonNullable<typeof related> => Boolean(related))
    .map(
      ({
        slug: relatedSlug,
        title,
        description,
        status,
        featured,
        categories,
        readingMinutes,
        publishedAt,
        updatedAt,
      }) => ({
        slug: relatedSlug,
        title,
        description,
        status,
        featured,
        categories,
        readingMinutes,
        ...(publishedAt ? { publishedAt } : {}),
        ...(updatedAt ? { updatedAt } : {}),
      }),
    );
  const services = article.services
    .map((serviceSlug) => getServicePage(serviceSlug))
    .filter((service): service is NonNullable<typeof service> =>
      Boolean(service),
    );

  return (
    <>
      <Header />
      <InsightArticlePage
        article={article}
        relatedArticles={relatedArticles}
        services={services}
      />
      <Footer />
    </>
  );
}
