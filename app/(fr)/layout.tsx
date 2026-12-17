import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import { SITE, SITE_NAME, SITE_URL, alternates } from "@/lib/seo";

import "../globals.css";

const site = SITE.fr;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.title, template: "%s — Liquid Artwork" },
  description: site.description,
  applicationName: SITE_NAME,
  authors: [{ name: "Liquid Artwork" }],
  creator: "Liquid Artwork",
  publisher: "Liquid Artwork",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: alternates("fr", "/"),
  openGraph: {
    type: "website",
    locale: site.ogLocale,
    url: "/fr",
    siteName: SITE_NAME,
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/paula-cooper-background.jpg",
        width: 1600,
        height: 1000,
        alt: site.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/paula-cooper-background.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.png?v=la",
    shortcut: "/favicon.png?v=la",
    apple: "/icon.png?v=la",
  },
  category: "technology",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="fr">{children}</SiteLayout>;
}
