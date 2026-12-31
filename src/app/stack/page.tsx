import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "The perspectives we need" };

const perspectives = [
  { name: "Business + money", type: "SUBJECT KNOWLEDGE", body: "Help us understand how people and businesses deal with money, and which questions a product should answer carefully." },
  { name: "AI workflows", type: "AI DIRECTION", body: "Shape how AI can research, help learners practice, support people, and carry out bounded tasks with human review." },
  { name: "Project management", type: "COORDINATION", body: "Turn a broad idea into manageable steps, make priorities clear, and keep communication thoughtful." },
  { name: "System design", type: "PRODUCT STRUCTURE", body: "Think about how the app or website should work as a whole and what it needs to grow over time." },
];

export default function StackPage() {
  return <main className="inner-page shell"><div className="page-hero"><div className="eyebrow"><span className="pulse-dot" /> COMPLEMENTARY EXPERIENCE <span className="eyebrow-rule" /></div><h1>Many perspectives.<br /><span className="text-muted">One thoughtful build.</span></h1><p>I’m interested in people who know a particular part of the problem well and can explain what a useful product should do.</p></div><div className="tools-grid">{perspectives.map((item, index) => <Reveal className="tool-card" key={item.name}><span className="tool-index">0{index + 1} / {item.type}</span><h2>{item.name}</h2><p>{item.body}</p><span className="tool-check">YOUR PERSPECTIVE ↗</span></Reveal>)}</div><Reveal className="workflow-panel"><div><span className="project-kind">A SHARED WAY OF WORKING</span><h2>Understand.<br /><span className="text-muted">Direct. Review.</span></h2><p>We explain the need, agree on priorities, use AI to help with execution, and check the result together before sharing it.</p></div><pre aria-label="A collaborative building process"><code>{"01  Understand the person + problem\n02  Bring the subject knowledge\n03  Direct AI through the work\n04  Review and improve together"}</code></pre></Reveal><div className="page-cta"><h2>Your knowledge<br /><span className="text-muted">could shape an idea.</span></h2><Link className="button button-primary" href="/join">Get in touch <span aria-hidden="true">↗</span></Link></div></main>;
}
