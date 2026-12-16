import type { Metadata } from "next";
import { IBM_Plex_Mono, Press_Start_2P, VT323 } from "next/font/google";
import "./legacy.css";
import "./globals.css";
import { flex, mono, vt323 as vtLocal, symbols } from "./fonts";
import { TopBar } from "@/components/shell/TopBar";
import { Footer } from "@/components/shell/Footer";

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start-2p",
  display: "swap",
});
import { DEFAULT_OG_IMAGE, getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "SAS.GRID.SYS",
    template: "%s | SAS.GRID.SYS"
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
    title: "SAS.GRID.SYS",
    description: "Sasanka Wakkumbura's personal portfolio showcasing work experience, projects, research, and design work.",
    url: getSiteUrl(),
    siteName: "SAS.GRID.SYS",
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAS.GRID.SYS",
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
    <html lang="en" className={`${ibmPlexMono.variable} ${vt323.variable} ${pressStart2P.variable} ${flex.variable} ${mono.variable} ${vtLocal.variable} ${symbols.variable}`}>
      <body className="lib">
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
