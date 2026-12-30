import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { ParticleField } from "@/components/particle-field";
import "./visual-effects.css";

export const metadata: Metadata = {
  title: { default: "EamWor Squad — Build smart systems together", template: "%s — EamWor Squad" },
  description: "Explain the outcome, direct the AI, and review what ships. EamWor is a student crew building useful AI workflows and products.",
  metadataBase: new URL(process.env.APP_URL || "https://eamworsolutions.netlify.app"),
  openGraph: { title: "EamWor Squad", description: "AI directed by people. Built for real outcomes.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ParticleField /><SiteHeader />{children}<footer className="site-footer"><Link href="/" className="footer-wordmark">EAMWOR / SQUAD</Link><span>Human-directed AI builds.</span><span>© {new Date().getFullYear()} EamWor Squad</span></footer></body></html>;
}

import Link from "next/link";
