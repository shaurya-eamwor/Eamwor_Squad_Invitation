import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "The people behind the ideas" };

const perspectives = [
  { n: "01", title: "Business + money", body: "Understand how businesses work and how people make everyday money decisions." },
  { n: "02", title: "AI workflows", body: "Know how to give AI the right context, direct multi-step work, and review its output." },
  { n: "03", title: "Project management", body: "Keep people aligned on priorities, next steps, and what needs a decision." },
  { n: "04", title: "System design", body: "Think through how a product’s parts connect and how it can grow responsibly." },
];

export default function AboutPage() {
  return <main className="inner-page shell"><div className="page-hero"><div className="eyebrow"><span className="pulse-dot" /> PEOPLE WITH DIFFERENT PERSPECTIVES <span className="eyebrow-rule" /></div><h1>Understand each part.<br /><span className="text-muted">Build a stronger whole.</span></h1><p>I want to bring together people who understand different sides of a business and a product, then work respectfully from the problem toward something useful.</p></div><Reveal className="statement-panel"><span className="panel-index">HOW I SEE THE WORK / 01</span><h2>People explain<br />and direct. <span className="accent">AI helps execute.</span></h2><p>People bring knowledge of the user, the business, and the system. AI can help with research, planning, drafts, and repeatable implementation. We still manage the work, ask good questions, and review important decisions together.</p></Reveal><section className="values-grid">{perspectives.map((item) => <Reveal className="value-card" key={item.n}><span>PERSPECTIVE / {item.n}</span><h3>{item.title}</h3><p>{item.body}</p></Reveal>)}</section><div className="page-cta"><h2>Know one part<br /><span className="text-muted">of the problem well?</span></h2><Link className="button button-primary" href="/join">Share your perspective <span aria-hidden="true">↗</span></Link></div></main>;
}
