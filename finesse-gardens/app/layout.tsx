import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyCall } from "@/components/StickyCall";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Finesse Gardens Ltd | Gardeners in the Wellington Region",
    template: "%s | Finesse Gardens Ltd",
  },
  description:
    "Finesse Gardens Ltd offers gardening, landscaping, tree services, and waste removal across the Hutt Valley, Kāpiti Coast, Porirua, and Wellington.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NZ",
    siteName: site.name,
    title: "Finesse Gardens Ltd | Gardeners in the Wellington Region",
    description:
      "Gardening, landscaping, tree services, and waste removal across the Wellington region.",
    url: "/",
    images: [{ url: "/images/og-fern-path.jpg", width: 1200, height: 630, alt: "Fern path and stepping stones in a Wellington garden" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Finesse Gardens Ltd | Gardeners in the Wellington Region",
    description: "Gardening, landscaping, tree services, and waste removal across the Wellington region.",
    images: ["/images/og-fern-path.jpg"],
  },
  icons: { icon: "/brand/logo-colour-alt.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NZ">
      <body>
        <JsonLd />
        <a href="#content" className="btn btn-ghost" style={{ position: "absolute", left: 12, top: -80 }}>
          Skip to content
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        <StickyCall />
      </body>
    </html>
  );
}
