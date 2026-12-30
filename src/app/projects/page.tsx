import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
export const metadata: Metadata = { title: "Build targets" };
const projects = [
  { id: "A", title: "AI workflow director", kind: "AGENTS / ORCHESTRATION", body: "Describe a multi-step process, give an agent context and tools, and keep a clear review point before important actions." },
  { id: "B", title: "Personal knowledge copilot", kind: "AI PRODUCT / RETRIEVAL", body: "Shape a helpful assistant around a real information need, then check its answers against trusted source material." },
  { id: "C", title: "Decision support console", kind: "DATA / HUMAN JUDGMENT", body: "Direct AI to organize complex information into traceable options that help a person make the final call." },
  { id: "D", title: "Natural language to action", kind: "INTERFACE / AUTOMATION", body: "Let someone explain a task in plain language while an AI workflow plans steps, reports progress, and asks before consequential actions." },
];
export default function ProjectsPage() {
  return <main className="inner-page shell"><div className="page-hero"><div className="eyebrow"><span className="pulse-dot" /> AI BUILD BLUEPRINTS <span className="eyebrow-rule" /></div><h1>People set the aim.<br /><span className="text-muted">AI moves the build.</span></h1><p>Useful systems where people define the outcome, guide the AI, and verify the result before it ships.</p></div><section className="project-list">{projects.map((project) => <Reveal className="project-row" key={project.id}><span className="project-id">/{project.id}</span><div className="project-copy"><span className="project-kind">{project.kind}</span><h2>{project.title}</h2><p>{project.body}</p></div><span className="project-cross" aria-hidden="true">↗</span></Reveal>)}</section><div className="page-cta"><h2>What would you<br /><span className="text-muted">direct AI to build?</span></h2><Link className="button button-primary" href="/join">Bring your brief <span aria-hidden="true">↗</span></Link></div></main>;
}
