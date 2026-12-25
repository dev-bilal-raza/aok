import type { Metadata } from "next";
import "@fontsource-variable/figtree";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { isDemoEnabled } from "@/lib/config";
import { SITE_NAME, getSiteUrl } from "@/lib/site";

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description: "In-person freelancing and digital skills courses on Tariq Road, Karachi.",
    openGraph: { siteName: SITE_NAME, type: "website", locale: "en_PK" },
    twitter: { card: "summary_large_image" },
    ...(isDemoEnabled() && { robots: { index: false, follow: false } }),
  };
}

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <a className="skip-link" href="#content">Skip to content</a>
        <Header />
        <div id="content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
