import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: siteConfig.siteUrl ? new URL(siteConfig.siteUrl) : undefined,
  title: {
    default: siteConfig.metadataTitle,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.metadataDescription,
  applicationName: siteConfig.brandName,
  openGraph: {
    title: siteConfig.metadataTitle,
    description: siteConfig.metadataDescription,
    siteName: siteConfig.brandName,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteConfig.metadataTitle,
    description: siteConfig.metadataDescription,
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
