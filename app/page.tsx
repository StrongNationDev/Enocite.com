import type { Metadata } from "next";
import Header from "@/components/site-header";
import Footer from "@/components/site-footer";
import {
  About,
  AssessmentProcess,
  EditorialIndependence,
  Faq,
  FinalCta,
  Hero,
  Introduction,
  InsightsPreview,
  ServicesOverview,
  Situations,
} from "@/components/home-sections";
import ConsultationForm from "@/components/consultation-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: siteConfig.metadataTitle,
  description: siteConfig.metadataDescription,
  alternates: siteConfig.siteUrl
    ? { canonical: `${siteConfig.siteUrl}/` }
    : undefined,
  openGraph: {
    title: siteConfig.metadataTitle,
    description: siteConfig.metadataDescription,
    siteName: siteConfig.brandName,
    type: "website",
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    description: siteConfig.description,
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Introduction />
        <Situations />
        <ServicesOverview />
        <AssessmentProcess />
        <About />
        <EditorialIndependence />
        <InsightsPreview />
        <Faq />
        <FinalCta />
        <ConsultationForm />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
