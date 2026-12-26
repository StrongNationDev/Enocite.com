export const insightCategories = {
  notability: "Wikipedia Notability",
  "article-editing": "Article Editing",
  "article-creation": "Article Creation",
  "reliable-sources": "Reliable Sources",
  "draft-reviews": "Draft Reviews",
  "articles-for-deletion": "Articles for Deletion",
  "editorial-standards": "Editorial Standards",
  "research-documentation": "Research and Documentation",
} as const;

export type InsightCategory = keyof typeof insightCategories;
