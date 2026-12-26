import type { Metadata } from "next";
import Footer from "@/components/site-footer";
import Header from "@/components/site-header";
import ConsultationForm from "@/components/consultation-form";
import { siteConfig } from "@/lib/site-config";

const title = "Contact ENOCITE About Wikipedia Research or Editing";
const description =
  "Tell ENOCITE whether you need Wikipedia article editing, drafting, source research, an assessment or policy-aware editorial support.";
const canonical = `${siteConfig.siteUrl}/contact/`;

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
        url: siteConfig.socialPreviewImage,
        width: 1200,
        height: 630,
        alt: "ENOCITE Wikipedia research and editorial services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.brandName}`,
    description,
    images: [siteConfig.socialPreviewImage],
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="contact-page-hero">
          <div className="container">
            <p className="eyebrow">Talk with an independent editorial team</p>
            <h1>Tell us what you need researched, drafted or edited.</h1>
            <p>
              ENOCITE undertakes substantive Wikipedia research and editorial
              work as well as assessments and policy guidance. Share a brief
              outline and we can clarify whether the requested work fits the
              evidence and an appropriate disclosure process.
            </p>
          </div>
        </section>
        <ConsultationForm />
      </main>
      <Footer />
    </>
  );
}
