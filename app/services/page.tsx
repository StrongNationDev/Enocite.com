import type { Metadata } from "next";
import Footer from "@/components/site-footer";
import Header from "@/components/site-header";
import { ServicesDirectory } from "@/components/service-pages";
import { siteConfig } from "@/lib/site-config";

const title = "Wikipedia Research, Drafting & Editing Services";
const description =
  "Explore ENOCITE's Wikipedia article editing, article creation, notability assessment, draft review, article improvement, deletion consultation and source research services.";
const canonical = `${siteConfig.siteUrl}/services/`;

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

export default function ServicesPage() {
  return (
    <>
      <Header />
      <ServicesDirectory />
      <Footer />
    </>
  );
}
