import Link from "next/link";
import type { InsightArticleSummary } from "@/lib/insights";
import { insightCategories } from "@/lib/insight-taxonomy";

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00.000Z`));
}

export default function InsightCard({
  article,
  featured = false,
}: {
  article: InsightArticleSummary;
  featured?: boolean;
}) {
  return (
    <article
      className={`insight-card insight-card--linked${featured ? " insight-card--featured" : ""}`}
    >
      <p className="insight-card-label">
        {featured ? "Featured article" : "ENOCITE insight"}
      </p>
      <h3>
        <Link href={`/insights/${article.slug}/`}>{article.title}</Link>
      </h3>
      <p className="insight-card-description">{article.description}</p>
      <div className="insight-card-meta">
        {article.status === "draft" ? (
          <span>Editorial draft · unpublished</span>
        ) : (
          article.publishedAt && (
            <span>
              Published{" "}
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
            </span>
          )
        )}
        {article.updatedAt && (
          <span>
            Updated{" "}
            <time dateTime={article.updatedAt}>
              {formatDate(article.updatedAt)}
            </time>
          </span>
        )}
        <span>{article.readingMinutes} min read</span>
      </div>
      <ul className="insight-category-list" aria-label="Topics">
        {article.categories.map((category) => (
          <li key={category}>{insightCategories[category]}</li>
        ))}
      </ul>
      <Link
        className="text-link insight-card-link"
        href={`/insights/${article.slug}/`}
      >
        Read this article <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
