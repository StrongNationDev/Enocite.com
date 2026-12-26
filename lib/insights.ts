import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { servicePages } from "@/lib/service-content";
import type { ServiceSlug } from "@/lib/service-options";
import {
  insightCategories,
  type InsightCategory,
} from "@/lib/insight-taxonomy";

export type InsightStatus = "draft" | "published";
export type InsightReferenceType =
  | "policy"
  | "guideline"
  | "process"
  | "guidance"
  | "terms";

export type InsightReference = {
  label: string;
  url: string;
  type: InsightReferenceType;
};

export type InsightHeading = {
  depth: 2 | 3;
  id: string;
  text: string;
};

export type InsightArticle = {
  slug: string;
  title: string;
  description: string;
  status: InsightStatus;
  featured: boolean;
  order: number;
  categories: InsightCategory[];
  services: ServiceSlug[];
  related: string[];
  references: InsightReference[];
  reviewNote?: string;
  content: string;
  readingMinutes: number;
  publishedAt?: string;
  updatedAt?: string;
  author?: {
    name: string;
    verified: true;
  };
};

export type PublishedInsightArticle = InsightArticle & {
  status: "published";
  publishedAt: string;
};

export type InsightArticleSummary = Pick<
  InsightArticle,
  | "slug"
  | "title"
  | "description"
  | "status"
  | "featured"
  | "categories"
  | "readingMinutes"
  | "publishedAt"
  | "updatedAt"
>;

const contentDirectory = path.join(process.cwd(), "content", "insights");
const categoryIds = new Set<string>(Object.keys(insightCategories));
const referenceTypes = new Set<InsightReferenceType>([
  "policy",
  "guideline",
  "process",
  "guidance",
  "terms",
]);

function isServiceSlug(value: string): value is ServiceSlug {
  return servicePages.some((service) => service.slug === value);
}

function assertRecord(
  value: unknown,
  field: string,
): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error(`Insight frontmatter field "${field}" must be an object.`);
  }
  return value as Record<string, unknown>;
}

function requiredString(data: Record<string, unknown>, field: string): string {
  const value = data[field];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Insight frontmatter field "${field}" is required.`);
  }
  return value.trim();
}

function requiredBoolean(
  data: Record<string, unknown>,
  field: string,
): boolean {
  const value = data[field];
  if (typeof value !== "boolean") {
    throw new Error(`Insight frontmatter field "${field}" must be a boolean.`);
  }
  return value;
}

function requiredStringArray(
  data: Record<string, unknown>,
  field: string,
): string[] {
  const value = data[field];
  if (
    !Array.isArray(value) ||
    value.some((item) => typeof item !== "string" || item.trim() === "")
  ) {
    throw new Error(`Insight frontmatter field "${field}" must be a list of strings.`);
  }
  return value.map((item: string) => item.trim());
}

function optionalDate(
  data: Record<string, unknown>,
  field: string,
): string | undefined {
  const value = data[field];
  if (value === undefined) {
    return undefined;
  }
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    Number.isNaN(Date.parse(`${value}T00:00:00.000Z`)) ||
    new Date(`${value}T00:00:00.000Z`).toISOString().slice(0, 10) !== value
  ) {
    throw new Error(
      `Insight frontmatter field "${field}" must be a valid YYYY-MM-DD date.`,
    );
  }
  return value;
}

function parseReferences(value: unknown, fileName: string): InsightReference[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${fileName} must include at least one official reference.`);
  }

  return value.map((entry, index) => {
    const reference = assertRecord(entry, `references[${index}]`);
    const label = requiredString(reference, "label");
    const url = requiredString(reference, "url");
    const type = requiredString(reference, "type") as InsightReferenceType;
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      throw new Error(`${fileName} reference "${label}" must use an absolute URL.`);
    }

    if (
      parsedUrl.protocol !== "https:" ||
      !["en.wikipedia.org", "foundation.wikimedia.org"].includes(
        parsedUrl.hostname,
      )
    ) {
      throw new Error(
        `${fileName} reference "${label}" must link to official Wikipedia or Wikimedia Foundation guidance.`,
      );
    }
    if (!referenceTypes.has(type)) {
      throw new Error(`${fileName} reference "${label}" has an unknown type.`);
    }

    return { label, url, type };
  });
}

function parseArticle(fileName: string): InsightArticle {
  const filePath = path.join(contentDirectory, fileName);
  const parsed = matter(readFileSync(filePath, "utf8"));
  const data = parsed.data as Record<string, unknown>;
  const slug = requiredString(data, "slug");
  const fileSlug = fileName.replace(/\.md$/, "");

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug !== fileSlug) {
    throw new Error(
      `${fileName} must have a matching, lowercase, hyphenated slug.`,
    );
  }

  const status = requiredString(data, "status");
  if (status !== "draft" && status !== "published") {
    throw new Error(`${fileName} status must be "draft" or "published".`);
  }

  const categories = requiredStringArray(data, "categories").map((category) => {
    if (!categoryIds.has(category)) {
      throw new Error(`${fileName} uses unknown insight category "${category}".`);
    }
    return category as InsightCategory;
  });
  const services = requiredStringArray(data, "services").map((service) => {
    if (!isServiceSlug(service)) {
      throw new Error(`${fileName} uses unknown service "${service}".`);
    }
    return service;
  });
  const order = data.order;
  if (typeof order !== "number" || !Number.isInteger(order) || order < 0) {
    throw new Error(`${fileName} order must be a non-negative integer.`);
  }

  const publishedAt = optionalDate(data, "publishedAt");
  const updatedAt = optionalDate(data, "updatedAt");
  const reviewNote =
    typeof data.reviewNote === "string" && data.reviewNote.trim() !== ""
      ? data.reviewNote.trim()
      : undefined;
  if (status === "published" && !publishedAt) {
    throw new Error(`${fileName} needs a publication date before publishing.`);
  }
  if (status === "draft" && (publishedAt || updatedAt)) {
    throw new Error(`${fileName} drafts must not declare publication dates.`);
  }
  if (status === "draft" && !reviewNote) {
    throw new Error(`${fileName} drafts need an editorial review note.`);
  }
  if (status === "published" && reviewNote) {
    throw new Error(
      `${fileName} must clear its draft review note before publication.`,
    );
  }
  if (updatedAt && publishedAt && updatedAt < publishedAt) {
    throw new Error(`${fileName} cannot be updated before it was published.`);
  }

  let author: InsightArticle["author"];
  if (data.author !== undefined) {
    const authorData = assertRecord(data.author, "author");
    if (authorData.verified !== true) {
      throw new Error(
        `${fileName} may include author information only when verified is true.`,
      );
    }
    author = {
      name: requiredString(authorData, "name"),
      verified: true,
    };
  }

  const content = parsed.content.trim();
  if (!content) {
    throw new Error(`${fileName} must include article content.`);
  }

  const words = content
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*`_~]/g, " ")
    .trim()
    .split(/\s+/).length;

  return {
    slug,
    title: requiredString(data, "title"),
    description: requiredString(data, "description"),
    status,
    featured: requiredBoolean(data, "featured"),
    order,
    categories,
    services,
    related: requiredStringArray(data, "related"),
    references: parseReferences(data.references, fileName),
    content,
    readingMinutes: Math.max(1, Math.ceil(words / 200)),
    ...(publishedAt ? { publishedAt } : {}),
    ...(updatedAt ? { updatedAt } : {}),
    ...(reviewNote ? { reviewNote } : {}),
    ...(author ? { author } : {}),
  };
}

export function getInsightArticles(): InsightArticle[] {
  const fileNames = readdirSync(contentDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .sort();
  if (fileNames.length === 0) {
    throw new Error(`No Markdown insight articles found in ${contentDirectory}.`);
  }
  const articles = fileNames.map(parseArticle);
  const slugs = new Set(articles.map((article) => article.slug));
  if (slugs.size !== articles.length) {
    throw new Error("Insight article slugs must be unique.");
  }

  for (const article of articles) {
    for (const relatedSlug of article.related) {
      if (!slugs.has(relatedSlug) || relatedSlug === article.slug) {
        throw new Error(
          `${article.slug} references invalid related article "${relatedSlug}".`,
        );
      }
    }
  }

  return articles.sort(
    (first, second) =>
      (second.publishedAt ?? "").localeCompare(first.publishedAt ?? "") ||
      first.order - second.order,
  );
}

export function getInsightArticle(slug: string): InsightArticle | undefined {
  return getInsightArticles().find((article) => article.slug === slug);
}

export function getInsightArticleSummaries(): InsightArticleSummary[] {
  return getInsightArticles().map(
    ({
      slug,
      title,
      description,
      status,
      featured,
      categories,
      readingMinutes,
      publishedAt,
      updatedAt,
    }) => ({
      slug,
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
}

export function getPublishedInsightArticles(): PublishedInsightArticle[] {
  return getInsightArticles().filter(
    (article): article is PublishedInsightArticle =>
      article.status === "published",
  );
}
