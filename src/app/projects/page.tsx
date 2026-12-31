import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Ideas in exploration" };

const projects = [
  {
    id: "01",
    title: "Personalized Maths + Science learning",
    kind: "EDUCATION / ADAPTIVE STUDY",
    body: "An idea for an app that helps learners understand Maths and Science with explanations and practice shaped around their needs. The aim is to make steady, personal study support more accessible and help students work through problems with confidence, including for families looking for an alternative or supplement to tuition.",
  },
  {
    id: "02",
    title: "Money knowledge + psychology",
    kind: "BUSINESS / HUMAN UNDERSTANDING",
    body: "An idea for websites and apps that help people understand money and the psychology behind choices in a clear, practical way. The goal is to grow these into useful businesses with people who know the subject and care about making it understandable.",
  },
];

export default function ProjectsPage() {
  return <main className="inner-page shell"><div className="page-hero"><div className="eyebrow"><span className="pulse-dot" /> IDEAS IN EXPLORATION <span className="eyebrow-rule" /></div><h1>Start with a need.<br /><span className="text-muted">Shape it together.</span></h1><p>These are directions I want to explore with people who understand the subject. They are early ideas, not launched products or promises of results.</p></div><section className="project-list">{projects.map((project) => <Reveal className="project-row" key={project.id}><span className="project-id">/{project.id}</span><div className="project-copy"><span className="project-kind">{project.kind}</span><h2>{project.title}</h2><p>{project.body}</p></div><span className="project-cross" aria-hidden="true">↗</span></Reveal>)}</section><Reveal className="statement-panel"><span className="panel-index">PEOPLE + AI / 01</span><h2>Bring your knowledge.<br /><span className="accent">AI helps us move.</span></h2><p>I’m looking to hear from people with different strengths: business and money, AI workflows, project management, and system design. Explain the problem you understand, help direct the work, and review the result with care.</p></Reveal><div className="page-cta"><h2>Have a perspective<br /><span className="text-muted">to share?</span></h2><Link className="button button-primary" href="/join">Tell me about it <span aria-hidden="true">↗</span></Link></div></main>;
}
