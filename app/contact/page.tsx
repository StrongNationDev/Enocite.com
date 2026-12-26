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
        width: 600,
        height: 573,
        alt: "ENOCITE official logo",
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
            <div className="contact-direct-options" aria-label="Direct contact">
              <a href={`mailto:${siteConfig.contactEmail}`}>
                <span>Email ENOCITE</span>
                <strong>{siteConfig.contactEmail}</strong>
              </a>
              {siteConfig.whatsappContacts.map((contact) => (
                <a
                  href={contact.href}
                  key={contact.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>{contact.label}</span>
                  <strong>{contact.displayNumber}</strong>
                </a>
              ))}
            </div>
          </div>
        </section>
        <ConsultationForm />
      </main>
      <Footer />
    </>
  );
}
