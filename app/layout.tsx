import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { brand, isLive } from "@/content/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font", display: "swap" });
const description = "1:1 training and nutrition coaching from competitive bodybuilder Carter Blaise. Built for the stage. Coached for you.";

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: `${brand.name} | 1:1 online coaching`, template: `%s | ${brand.name}` },
  description,
  openGraph: { type: "website", siteName: brand.name, description, images: [{ url: "/brand/share.png", width: 1200, height: 630, alt: brand.name }] },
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
