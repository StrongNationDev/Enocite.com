export const serviceOptions = [
  {
    value: "wikipedia-article-editing",
    label: "Wikipedia article editing",
  },
  {
    value: "wikipedia-article-creation",
    label: "Wikipedia article creation",
  },
  {
    value: "wikipedia-notability-assessment",
    label: "Notability assessment",
  },
  {
    value: "wikipedia-draft-review",
    label: "Declined draft review",
  },
  {
    value: "wikipedia-article-improvement",
    label: "Existing article improvement",
  },
  {
    value: "wikipedia-deletion-consultation",
    label: "Articles for Deletion consultation",
  },
  {
    value: "source-research",
    label: "Independent source research",
  },
  {
    value: "general-enquiry",
    label: "General consultation",
  },
] as const;

export type ServiceSlug = (typeof serviceOptions)[number]["value"];
export type ServiceOptionValue = ServiceSlug;

const serviceOptionValues = new Set<string>(
  serviceOptions.map((option) => option.value),
);

export function isServiceOption(
  value: string | null | undefined,
): value is ServiceOptionValue {
  return value !== undefined && value !== null && serviceOptionValues.has(value);
}

export function serviceContactHref(slug: ServiceSlug) {
  return `/contact/?service=${encodeURIComponent(slug)}#contact`;
}
