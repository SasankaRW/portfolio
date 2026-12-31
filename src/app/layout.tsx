import type { Metadata } from "next";
import "./globals.css";
import { flex, mono, plex, vt323, symbols } from "./fonts";
import { TopBar } from "@/components/shell/TopBar";
import { Footer } from "@/components/shell/Footer";

import { DEFAULT_OG_IMAGE, SITE_NAME, TITLE_TEMPLATE, getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_NAME,
    template: TITLE_TEMPLATE
  },
  description: "Sasanka Wakkumbura's personal portfolio showcasing work experience, projects, research, and design work.",
  keywords: ["portfolio", "developer", "software engineer", "Sasanka Wakkumbura", "web development"],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: SITE_NAME,
    description: "Sasanka Wakkumbura's personal portfolio showcasing work experience, projects, research, and design work.",
    url: getSiteUrl(),
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: "Sasanka Wakkumbura's personal portfolio.",
    images: [DEFAULT_OG_IMAGE],
  },
};

const siteUrl = getSiteUrl();
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "url": siteUrl,
      "name": "Sasanka Wakkumbura Portfolio",
      "description": "Personal portfolio of Sasanka Wakkumbura",
      "publisher": {
        "@id": `${siteUrl}/#person`
      }
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      "name": "Sasanka Wakkumbura",
      "url": siteUrl,
      "sameAs": [
        "https://github.com/SasankaRW",
        "https://linkedin.com/in/sasankaravindu"
      ],
      "jobTitle": "Software Engineer",
      "worksFor": {
        "@type": "Organization",
        "name": "DirectFN Sri Lanka"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-t="min" suppressHydrationWarning className={`${flex.variable} ${mono.variable} ${plex.variable} ${vt323.variable} ${symbols.variable}`}>
      <body className="lib">
        {/* Set the saved colour theme before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.t=t}catch(e){}" }} />
        <a href="#main-content" className="skip">Skip to content</a>
        <TopBar />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
