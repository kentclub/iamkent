import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import { Providers } from "./providers";
import { PostHogPageview } from "./posthog-pageview";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});

const TITLE = "Kent Ozcelik. Product manager who builds.";
const DESCRIPTION =
  "Product manager with 10 years shipping products: IoT hardware, B2B SaaS, and 8 apps built, launched and grown solo. Looking for a first product hire role.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://www.iamkent.com"),
  alternates: {
    canonical: "https://www.iamkent.com",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.iamkent.com",
    type: "website",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kent Albert Ozcelik",
  url: "https://www.iamkent.com",
  jobTitle: "Product Manager",
  sameAs: ["https://www.linkedin.com/in/kent-albert-ozcelik/"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="relative overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>
          <Suspense>
            <PostHogPageview />
          </Suspense>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
