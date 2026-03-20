import type { Metadata } from "next";
import { Syne, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import { Providers } from "./providers";
import { PostHogPageview } from "./posthog-pageview";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Kent Albert Ozcelik — Product Manager | B2B SaaS & IoT",
  description:
    "9 years building products from zero to one. B2B SaaS, IoT, and full-stack product thinking. Based in Strasbourg, open to remote roles.",
  metadataBase: new URL("https://iamkent.com"),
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
    title: "Kent Albert Ozcelik — Product Manager",
    description:
      "9 years building products. B2B SaaS, IoT, builder. Ask my AI assistant anything about my career.",
    url: "https://iamkent.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${sourceSerif.variable}`}>
      <body className="relative overflow-x-hidden">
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
