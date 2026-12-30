import type { Metadata } from "next";
import { JoinForm } from "@/components/join-form";
export const metadata: Metadata = { title: "Claim a seat" };
export default function JoinPage() {
  return <main className="inner-page shell"><div className="page-hero"><div className="eyebrow"><span className="pulse-dot" /> INTAKE ACTIVE <span className="eyebrow-rule" /></div><h1>Bring the brief.<br /><span className="text-muted">Direct the build.</span></h1><p>Tell us what outcome you want and how you’d like AI to help. You don’t need to write code from scratch to take the lead.</p></div><div className="join-layout"><section className="join-aside"><span className="project-kind">AI BUILDER INTAKE / 01</span><h2>You bring<br />the intent.<br /><span className="accent">AI moves.</span></h2><p>We’ll help you turn a clear idea into a plan, direct AI through the work, and review what comes back. Your judgment and direction stay at the center.</p><div className="aside-status"><span className="pulse-dot" /> APPLICATIONS OPEN</div></section><section className="form-panel"><div className="form-heading"><span>YOUR BUILDING PROFILE</span><span>01 — 04</span></div><JoinForm /></section></div></main>;
}
