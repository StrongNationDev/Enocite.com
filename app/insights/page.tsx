import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/site-footer";
import Header from "@/components/site-header";
import InsightsBrowser from "@/components/insights-browser";
import { getInsightArticleSummaries } from "@/lib/insights";
import { siteConfig } from "@/lib/site-config";

const title = "Wikipedia Insights, Research and Editing Guides";
const description =
  "Practical ENOCITE explainers on Wikipedia notability, reliable sources, draft reviews, conflicts of interest and editorial processes.";
const canonical = `${siteConfig.siteUrl}/insights/`;
const socialImage = new URL(
  siteConfig.socialPreviewImage,
  siteConfig.siteUrl,
).toString();

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title: `${title} | ${siteConfig.brandName}`,
    description,
    siteName: siteConfig.brandName,
    type: "website",
    url: canonical,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "ENOCITE insights on Wikipedia research and editorial standards",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.brandName}`,
    description,
    images: [socialImage],
  },
};

export default function InsightsPage() {
  const articles = getInsightArticleSummaries();

  return (
    <>
      <Header />
      <main className="insights-page">
        <section className="insights-hero">
          <div className="container">
            <nav className="service-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Insights</span>
            </nav>
            <p className="eyebrow">Research, policy and editorial practice</p>
            <h1>Clear explanations for complex Wikipedia questions.</h1>
            <p className="insights-page-intro">
              Explore practical guides to notability, source evaluation, draft
              feedback, conflict-of-interest safeguards and community processes.
              Each article identifies its English Wikipedia scope and links to
              the official guidance it discusses.
            </p>
            <p className="insights-draft-notice">
              Articles marked “Editorial draft” are unpublished working drafts.
              They have no publication or update date and remain out of search
              indexes until editorial review is complete.
            </p>
          </div>
        </section>
        <section className="section insights-library-section">
          <div className="container">
            <InsightsBrowser articles={articles} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
