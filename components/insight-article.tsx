import Link from "next/link";
import { isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { serviceContactHref } from "@/lib/service-options";
import type {
  InsightArticle,
  InsightArticleSummary,
  InsightReferenceType,
} from "@/lib/insights";
import { insightCategories } from "@/lib/insight-taxonomy";
import { getInsightHeadings, GithubSlugger } from "@/lib/insight-markdown";
import { siteConfig } from "@/lib/site-config";
import type { ServicePageContent } from "@/lib/service-content";
import InsightCard from "@/components/insight-card";

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00.000Z`));
}

function getText(value: ReactNode): string {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map(getText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(value)) {
    return getText(value.props.children);
  }
  return "";
}

function getReferenceTypeLabel(type: InsightReferenceType): string {
  switch (type) {
    case "policy":
      return "English Wikipedia policy";
    case "guideline":
      return "English Wikipedia guideline";
    case "process":
      return "English Wikipedia process page";
    case "guidance":
      return "English Wikipedia guidance";
    case "terms":
      return "Wikimedia Foundation Terms of Use";
  }
}

function ArticleMarkdown({ content }: { content: string }) {
  const slugger = new GithubSlugger();
  const components: Components = {
    h2: ({ children, node: _node, ...props }) => (
      <h2 id={slugger.slug(getText(children))} {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, node: _node, ...props }) => (
      <h3 id={slugger.slug(getText(children))} {...props}>
        {children}
      </h3>
    ),
    a: ({ children, href, node: _node, ...props }) => {
      if (href?.startsWith("/") && !href.startsWith("//")) {
        return (
          <Link href={href} {...props}>
            {children}
          </Link>
        );
      }

      return (
        <a
          href={href}
          rel={href?.startsWith("https://") ? "noreferrer" : undefined}
          target={href?.startsWith("https://") ? "_blank" : undefined}
          {...props}
        >
          {children}
        </a>
      );
    },
  };

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}

function ArticleTableOfContents({
  headings,
}: {
  headings: ReturnType<typeof getInsightHeadings>;
}) {
  if (headings.length < 4) {
    return null;
  }

  return (
    <nav className="insight-toc" aria-label="Table of contents">
      <p className="eyebrow">In this article</p>
      <ol>
        {headings.map((heading) => (
          <li
            className={heading.depth === 3 ? "insight-toc-subheading" : undefined}
            key={heading.id}
          >
            <a href={`#${heading.id}`}>{heading.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function InsightArticlePage({
  article,
  relatedArticles,
  services,
}: {
  article: InsightArticle;
  relatedArticles: InsightArticleSummary[];
  services: ServicePageContent[];
}) {
  const canonical = `${siteConfig.siteUrl}/insights/${article.slug}/`;
  const headings = getInsightHeadings(article.content);
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: canonical,
    inLanguage: "en",
    articleSection: article.categories.map(
      (category) => insightCategories[category],
    ),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    ...(article.author
      ? {
          author: {
            "@type": "Person",
            name: article.author.name,
          },
        }
      : {}),
  };
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteConfig.siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${siteConfig.siteUrl}/insights/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonical,
      },
    ],
  };
  const primaryService = services[0];

  return (
    <main className="insight-article-page">
      <section className="insight-article-hero">
        <div className="container">
          <nav className="service-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/insights/">Insights</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{article.title}</span>
          </nav>
          <p className="eyebrow">
            {article.categories.map((category) => insightCategories[category]).join(" · ")}
          </p>
          <h1>{article.title}</h1>
          <p className="insight-article-intro">{article.description}</p>
          <div className="insight-article-meta">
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
                Last updated{" "}
                <time dateTime={article.updatedAt}>
                  {formatDate(article.updatedAt)}
                </time>
              </span>
            )}
            <span>{article.readingMinutes} min read</span>
            {article.author && <span>By {article.author.name}</span>}
          </div>
        </div>
      </section>

      <section className="section insight-article-content">
        <div className="container insight-article-layout">
          <ArticleTableOfContents headings={headings} />
          <article className="insight-prose">
            {article.reviewNote && (
              <aside className="insight-review-note">
                <strong>Editorial review required before publication.</strong>
                <p>{article.reviewNote}</p>
              </aside>
            )}
            <p className="insight-edition-note">
              Scope: this article describes English Wikipedia guidance and
              process. Other language editions can differ, and linked guidance
              may change.
            </p>
            <ArticleMarkdown content={article.content} />

            <section className="insight-references" aria-labelledby="insight-references-title">
              <h2 id="insight-references-title">Official guidance and references</h2>
              <p>
                These direct links identify the type of English Wikipedia or
                Wikimedia Foundation source; policies, guidelines, process
                pages and platform terms have different roles.
              </p>
              <ul>
                {article.references.map((reference) => (
                  <li key={reference.url}>
                    <a
                      href={reference.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {reference.label}
                    </a>
                    <span>{getReferenceTypeLabel(reference.type)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section className="section insight-related-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Further reading</p>
              <h2>Continue with related guidance.</h2>
            </div>
            <div className="insight-grid insight-related-grid">
              {relatedArticles.map((relatedArticle) => (
                <InsightCard article={relatedArticle} key={relatedArticle.slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      {services.length > 0 && (
        <section className="section insight-services-section">
          <div className="container">
            <div className="insight-services-heading">
              <p className="eyebrow">Related ENOCITE services</p>
              <h2>Practical help, if you need it.</h2>
            </div>
            <div className="insight-service-links">
              {services.map((service) => (
                <article className="insight-service-link" key={service.slug}>
                  <h3>
                    <Link href={`/services/${service.slug}/`}>
                      {service.title}
                    </Link>
                  </h3>
                  <p>{service.cardDescription}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {primaryService && (
        <section className="insight-article-cta">
          <div className="container insight-article-cta-inner">
            <div>
              <p className="eyebrow">A useful next step</p>
              <h2>Discuss the evidence and the work that fits your question.</h2>
              <p>
                An enquiry does not commit you to a project. The current form
                does not send or store information.
              </p>
            </div>
            <Link
              className="button button--copper"
              href={serviceContactHref(primaryService.slug)}
            >
              Discuss {primaryService.title}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleStructuredData,
            breadcrumbStructuredData,
          ]).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
