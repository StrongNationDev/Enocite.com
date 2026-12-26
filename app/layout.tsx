import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { AnalyticsProvider } from "@/components/analytics-provider";

const sans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const serif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

const socialPreviewUrl = new URL(
  siteConfig.socialPreviewImage,
  siteConfig.siteUrl,
).toString();
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.metadataTitle,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.metadataDescription,
  applicationName: siteConfig.brandName,
  alternates: { canonical: `${siteConfig.siteUrl}/` },
  robots: {
    index: !siteConfig.isPreviewDeployment,
    follow: !siteConfig.isPreviewDeployment,
  },
  ...(siteConfig.googleSiteVerification || siteConfig.bingSiteVerification
    ? {
        verification: {
          ...(siteConfig.googleSiteVerification
            ? { google: siteConfig.googleSiteVerification }
            : {}),
          ...(siteConfig.bingSiteVerification
            ? { other: { "msvalidate.01": siteConfig.bingSiteVerification } }
            : {}),
        },
      }
    : {}),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      {
        url: "/images/brand/enocite-symbol.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    apple: "/images/brand/enocite-symbol.png",
  },
  openGraph: {
    title: siteConfig.metadataTitle,
    description: siteConfig.metadataDescription,
    siteName: siteConfig.brandName,
    type: "website",
    url: `${siteConfig.siteUrl}/`,
    images: [
      {
        url: socialPreviewUrl,
        width: 1200,
        height: 630,
        alt: "ENOCITE — Wikipedia research and editorial services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.metadataTitle,
    description: siteConfig.metadataDescription,
    images: [socialPreviewUrl],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ec",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <AnalyticsProvider isPreviewDeployment={siteConfig.isPreviewDeployment}>
          {children}
        </AnalyticsProvider>
      </body>
    </html>
  );
}
