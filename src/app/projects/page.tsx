import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
export const metadata: Metadata = { title: "Build targets" };
const projects = [
  { id: "A", title: "Intelligent automation hub", kind: "AUTOMATION / PYTHON", body: "Build a set of dependable scripts and agents that collect, clean, and organize information into useful outputs." },
  { id: "B", title: "Microservice API kit", kind: "BACKEND / API DESIGN", body: "Design modular services with clear endpoints, thoughtful validation, and clean data connections." },
  { id: "C", title: "Predictive analysis matrix", kind: "DATA / MODELING", body: "Explore structured datasets, build useful baselines, and present patterns with understandable visualizations." },
  { id: "D", title: "Neural signal modules", kind: "MACHINE LEARNING", body: "Learn the fundamentals of classification and computer vision through focused, testable experiments." },
];
export default function ProjectsPage() {
  return <main className="inner-page shell"><div className="page-hero"><div className="eyebrow"><span className="pulse-dot" /> CODE BLUEPRINTS <span className="eyebrow-rule" /></div><h1>Ideas with<br /><span className="text-muted">a path to shipped.</span></h1><p>Project targets to sharpen our skills, grow our portfolios, and solve a real piece of the problem.</p></div><section className="project-list">{projects.map((project) => <Reveal className="project-row" key={project.id}><span className="project-id">/{project.id}</span><div className="project-copy"><span className="project-kind">{project.kind}</span><h2>{project.title}</h2><p>{project.body}</p></div><span className="project-cross" aria-hidden="true">↗</span></Reveal>)}</section><div className="page-cta"><h2>Have a project<br /><span className="text-muted">idea for the crew?</span></h2><Link className="button button-primary" href="/join">Bring it to the table <span aria-hidden="true">↗</span></Link></div></main>;
}
