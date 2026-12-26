import GithubSlugger from "github-slugger";
import type { InsightHeading } from "@/lib/insights";

function plainHeadingText(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_~`]/g, "")
    .trim();
}

export function getInsightHeadings(markdown: string): InsightHeading[] {
  const slugger = new GithubSlugger();
  const headings: InsightHeading[] = [];
  const pattern = /^ {0,3}(#{2,3})\s+(.+?)\s*#*\s*$/gm;

  for (const match of markdown.matchAll(pattern)) {
    const depth = match[1].length as 2 | 3;
    const text = plainHeadingText(match[2]);
    headings.push({
      depth,
      text,
      id: slugger.slug(text),
    });
  }

  return headings;
}

export { GithubSlugger };
