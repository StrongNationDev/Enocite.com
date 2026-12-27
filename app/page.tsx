import Header from "@/components/site-header";
import Footer from "@/components/site-footer";
import {
  About,
  AssessmentProcess,
  ClientFeedbackPreview,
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

export default function Home() {
  const organizationId = `${siteConfig.siteUrl}/#organization`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.brandName,
        description: siteConfig.description,
        url: siteConfig.siteUrl,
        logo: new URL(
          "/images/brand/original-enocite-logo.svg",
          siteConfig.siteUrl,
        ).toString(),
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        name: siteConfig.brandName,
        url: siteConfig.siteUrl,
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
    ],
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
        <ClientFeedbackPreview />
        <InsightsPreview />
        <Faq />
        <FinalCta />
        <ConsultationForm />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
