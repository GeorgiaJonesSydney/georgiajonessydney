import type { Metadata, Viewport } from "next";
import { Tinos } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { StructuredData } from "@/components/StructuredData";
import { preloaderSeenScript } from "@/lib/preloader";
import { siteUrl } from "@/lib/site";
import { siteGraph } from "@/lib/structuredData";
import { studio } from "@/lib/studio";
import "./globals.css";

const times = Tinos({ variable: "--font", subsets: ["latin"], weight: "700" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: studio.name,
  description: studio.description,
  applicationName: studio.name,
  authors: [{ name: studio.name, url: siteUrl }],
  creator: studio.name,
  formatDetection: { telephone: false },
  robots: { "max-image-preview": "large", "max-snippet": -1 },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFEFC",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={times.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderSeenScript }} />
        <noscript>
          <style>{".preloader{display:none}"}</style>
        </noscript>
      </head>
      <body>
        <StructuredData data={siteGraph} />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
