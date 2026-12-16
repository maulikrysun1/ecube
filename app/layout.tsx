import type { Metadata, Viewport } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";

const inter = Inter({subsets: ["latin"],variable: "--font-inter",});
const display = Roboto({subsets: ["latin"],variable: "--font-display",});

export const metadata: Metadata = {
  title: "eCube | Club Management, Made Simpler",
  description: "Bring memberships, bookings, billing and daily club operations together with eCube’s club management platform.",
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: { type: "website", siteName: "eCube", title: "eCube | Club Management, Made Simpler", description: "Bring memberships, bookings, billing and daily club operations together with eCube’s club management platform.", locale: "en_US" },
  twitter: { card: "summary", title: "eCube | Club Management, Made Simpler", description: "Bring memberships, bookings, billing and daily club operations together with eCube’s club management platform." },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F5F4ED" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
     <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
