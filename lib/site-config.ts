const configuredSiteUrl = process.env.SITE_URL?.replace(/\/+$/, "");

export const siteConfig = {
  brandName: "ENOCITE",
  descriptor: "WIKIPEDIA RESEARCH & EDITORIAL SERVICES",
  metadataTitle: "Wikipedia Research & Editorial Services",
  metadataDescription:
    "Independent Wikipedia notability assessments, source research, article drafting and editorial guidance. Get a clear view of the evidence before deciding what to do next.",
  description:
    "Independent Wikipedia notability assessments, source research, article drafting and editorial guidance for people and organisations navigating Wikipedia's standards.",
  siteUrl: configuredSiteUrl || undefined,
  contactEmail: process.env.CONTACT_EMAIL?.trim() || undefined,
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our approach", href: "#approach" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
