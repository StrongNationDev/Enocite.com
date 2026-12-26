import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/site-footer";
import Header from "@/components/site-header";
import { ServiceDetailPage } from "@/components/service-pages";
import { getServicePage, servicePages } from "@/lib/service-content";
import { siteConfig } from "@/lib/site-config";

type ServiceRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);

  if (!service) {
    notFound();
  }

  const canonical = `${siteConfig.siteUrl}/services/${service.slug}/`;
  const title = `${service.title} | ${siteConfig.brandName}`;
  const socialImage = new URL(
    siteConfig.socialPreviewImage,
    siteConfig.siteUrl,
  ).toString();

  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical },
    openGraph: {
      title,
      description: service.metaDescription,
      siteName: siteConfig.brandName,
      type: "website",
      url: canonical,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: `ENOCITE ${service.title.toLowerCase()} service`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: service.metaDescription,
      images: [socialImage],
    },
  };
}

export default async function ServiceRoute({ params }: ServiceRouteProps) {
  const { slug } = await params;
  const service = getServicePage(slug);

  if (!service) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: `${siteConfig.siteUrl}/services/${service.slug}/`,
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
  };

  return (
    <>
      <Header />
      <ServiceDetailPage service={service} />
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
