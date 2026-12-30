import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: { default: "EamWor Squad — Build smart systems together", template: "%s — EamWor Squad" },
  description: "A close-knit student crew building practical Python, data, and machine-learning projects together.",
  metadataBase: new URL(process.env.APP_URL || "https://eamworsolutions.netlify.app"),
  openGraph: { title: "EamWor Squad", description: "Student builders. Real systems.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<footer className="site-footer"><Link href="/" className="footer-wordmark">EAMWOR / SQUAD</Link><span>Run by students, for builders.</span><span>© {new Date().getFullYear()} EamWor Squad</span></footer></body></html>;
}

import Link from "next/link";
