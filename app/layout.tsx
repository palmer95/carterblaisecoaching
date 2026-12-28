import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { brand, isLive } from "@/content/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font", display: "swap" });
// Images load from wherever the site is hosted, so link previews work before the domain is connected.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

// Shared defaults only. Each page sets its own title, description and address with pageMeta().
export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : brand.url),
  twitter: { card: "summary_large_image" },
  robots: isLive ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#0e1240", viewportFit: "cover" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
