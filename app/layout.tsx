import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: { icon: "https://ecube.club/wp-content/uploads/2018/12/fevicon.png" },
  openGraph: { type: "website", url: site.url, siteName: "eCube", title: site.title, description: site.description, images: [site.logo], locale: "en_US" },
  twitter: { card: "summary_large_image", site: "@eCube_Software", creator: "@eCube_Software", title: site.title, description: site.description, images: [site.logo] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F26B21" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
