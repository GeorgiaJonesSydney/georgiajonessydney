import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { preloaderSeenScript } from "@/lib/preloader";
import { studio } from "@/lib/studio";
import "./globals.css";

const grotesk = Hanken_Grotesk({ variable: "--font", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: `${studio.name}, photographer`,
    template: `%s, ${studio.name}`,
  },
  description: studio.description,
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
