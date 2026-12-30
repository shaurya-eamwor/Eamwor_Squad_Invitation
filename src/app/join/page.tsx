import type { Metadata } from "next";
import { JoinForm } from "@/components/join-form";
export const metadata: Metadata = { title: "Claim a seat" };
export default function JoinPage() {
  return <main className="inner-page shell"><div className="page-hero"><div className="eyebrow"><span className="pulse-dot" /> INTAKE ACTIVE <span className="eyebrow-rule" /></div><h1>Secure your<br /><span className="text-muted">station.</span></h1><p>Tell us a little about yourself and what you’re excited to build. Beginner energy is welcome here.</p></div><div className="join-layout"><section className="join-aside"><span className="project-kind">BUILDER INTAKE / 01</span><h2>Good things<br />start with a<br /><span className="accent">first commit.</span></h2><p>We keep the crew intentionally small so everyone can contribute. Share what you’re curious about and we’ll take it from there.</p><div className="aside-status"><span className="pulse-dot" /> APPLICATIONS OPEN</div></section><section className="form-panel"><div className="form-heading"><span>YOUR BUILDER PROFILE</span><span>01 — 04</span></div><JoinForm /></section></div></main>;
}
