"use client";

import { useState } from "react";
import InsightCard from "@/components/insight-card";
import type { InsightArticleSummary } from "@/lib/insights";
import { insightCategories, type InsightCategory } from "@/lib/insight-taxonomy";

export default function InsightsBrowser({
  articles,
}: {
  articles: InsightArticleSummary[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<InsightCategory | "all">("all");
  const featuredArticle =
    articles.find((article) => article.featured) ?? articles[0];
  const availableCategories = [
    ...new Set(articles.flatMap((article) => article.categories)),
  ].map((id) => ({ id, label: insightCategories[id] }));
  const search = query.trim().toLocaleLowerCase();
  const hasActiveFilter = search.length > 0 || category !== "all";
  const matches = articles.filter((article) => {
    const matchesCategory =
      category === "all" || article.categories.includes(category);
    const matchesText =
      !search ||
      `${article.title} ${article.description} ${article.categories
        .map((item) => insightCategories[item])
        .join(" ")}`
        .toLocaleLowerCase()
        .includes(search);
    return matchesCategory && matchesText;
  });
  const displayedArticles =
    hasActiveFilter || !featuredArticle
      ? matches
      : matches.filter((article) => article.slug !== featuredArticle.slug);

  return (
    <div className="insights-browser">
      {!hasActiveFilter && featuredArticle && (
        <section className="insights-featured-section">
          <div className="insights-subheading">
            <p className="eyebrow">Featured article</p>
            <h2>A considered starting point.</h2>
          </div>
          <InsightCard article={featuredArticle} featured />
        </section>
      )}

      <section className="insights-latest-section" aria-labelledby="insights-list-title">
        <div className="insights-subheading">
          <p className="eyebrow">
            {hasActiveFilter ? "Your results" : "Explore the library"}
          </p>
          <h2 id="insights-list-title">
            {hasActiveFilter ? "Matching articles" : "Latest articles"}
          </h2>
        </div>

        <div className="insights-controls">
          <label className="insights-search">
            <span>Search articles</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Try “sources” or “draft”"
            />
          </label>
          <fieldset className="insights-topic-filter">
            <legend>Filter by topic</legend>
            <div className="insights-topic-buttons">
              <button
                type="button"
                aria-pressed={category === "all"}
                onClick={() => setCategory("all")}
              >
                All topics
              </button>
              {availableCategories.map(({ id, label }) => (
                <button
                  type="button"
                  aria-pressed={category === id}
                  key={id}
                  onClick={() => setCategory(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <p className="insights-result-count" aria-live="polite">
          {displayedArticles.length}{" "}
          {displayedArticles.length === 1 ? "article" : "articles"}
          {hasActiveFilter ? " match your filters." : " in the library."}
        </p>

        {displayedArticles.length > 0 ? (
          <div className="insight-grid insights-result-grid">
            {displayedArticles.map((article) => (
              <InsightCard article={article} key={article.slug} />
            ))}
          </div>
        ) : (
          <p className="insights-empty-state">
            No articles match those filters. Try another topic or search term.
          </p>
        )}
      </section>
    </div>
  );
}
