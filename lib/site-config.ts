const configuredSiteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, "");

export const siteConfig = {
  brandName: "ENOCITE",
  descriptor: "WIKIPEDIA RESEARCH & EDITORIAL SERVICES",
  metadataTitle: "Wikipedia Research & Editorial Services",
  metadataDescription:
    "Independent Wikipedia notability assessments, source research, article drafting and editorial guidance. Get a clear view of the evidence before deciding what to do next.",
  socialPreviewImage: "/images/brand/enocite-social-preview.png",
  description:
    "Independent Wikipedia notability assessments, source research, article drafting and editorial guidance for people and organisations navigating Wikipedia's standards.",
  siteUrl: configuredSiteUrl || "https://enocite.com",
  contactEmail: process.env.CONTACT_EMAIL?.trim() || undefined,
  googleSiteVerification:
    process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  bingSiteVerification:
    process.env.BING_SITE_VERIFICATION?.trim() || undefined,
  isPreviewDeployment: process.env.VERCEL_ENV === "preview",
};

export const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/services/" },
  { label: "Our approach", href: "/our-approach/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;
