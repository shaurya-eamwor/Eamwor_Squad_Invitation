import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { ParticleField } from "@/components/particle-field";
import { business } from "@/lib/business";
import "./visual-effects.css";

export const metadata: Metadata = {
  title: { default: "EamWor — Ideas for learning and everyday life", template: "%s — EamWor" },
  description: "Exploring personalized Maths and Science learning and useful products around money and psychology with people who bring different strengths.",
  metadataBase: new URL(process.env.APP_URL || "https://eamworsolutions.netlify.app"),
  openGraph: { title: "EamWor", description: "Good ideas. Different minds. AI directed with care.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ParticleField /><SiteHeader />{children}<footer className="site-footer"><Link href="/" className="footer-wordmark">EAMWOR / SQUAD</Link><span>People + AI, directed with care.</span><div className="footer-contact"><a href={`mailto:${business.email}`}>Email Shaurya ↗</a><a href={business.youtubeUrl} target="_blank" rel="noreferrer">YouTube ↗</a></div><span>© {new Date().getFullYear()} EamWor</span></footer></body></html>;
}

import Link from "next/link";
