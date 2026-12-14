import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { preloaderSeenScript } from "@/lib/preloader";
import "./globals.css";

const grotesk = Hanken_Grotesk({ variable: "--font", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Georgia Jones, photographer",
    template: "%s, Georgia Jones",
  },
  description:
    "Georgia Jones is a Paris and London based photographer working for Balenciaga, Issey Miyake, Vivienne Westwood, Dazed, The Cut and Tank.",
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
    <html lang="en" className={grotesk.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderSeenScript }} />
        <noscript>
          <style>{".preloader{display:none}"}</style>
        </noscript>
      </head>
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
