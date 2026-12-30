import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const heading = Red_Hat_Display({ variable: "--font-heading", subsets: ["latin"] });
const text = Red_Hat_Text({ variable: "--font-text", subsets: ["latin"] });

const { seo } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: seo.title, template: `%s | ${siteConfig.name}` },
  description: seo.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
    title: seo.title,
    description: seo.description,
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  formatDetection: { telephone: false },
  verification: {
    google: seo.googleVerification || undefined,
    other: seo.bingVerification ? { "msvalidate.01": seo.bingVerification } : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#061119", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${text.variable} antialiased`}
    >
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-brand px-4 py-3 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
