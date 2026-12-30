import { Reveal } from "@/components/reveal";
import { tracks } from "@/lib/business";

export default function Home() {
  return <main>
    <section className="hero shell">
      <div className="hero-grid" aria-hidden="true" /><div className="hero-glow" aria-hidden="true" />
      <div className="hero-content">
        <div className="eyebrow"><span className="pulse-dot" /> AI EXECUTION / HUMAN DIRECTION <span className="eyebrow-rule" /></div>
        <h1>You set<br /><span className="text-muted">the direction.</span><br />AI builds<span className="accent">.</span></h1>
        <p className="hero-copy">Explain the outcome. Manage the brief. Direct the AI. EamWor helps you turn clear intent into useful systems while AI carries the scaffolding and repeatable execution.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/join">Direct your first build <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/projects">Explore AI build targets <span aria-hidden="true">→</span></Link></div>
        <div className="hero-note"><span className="note-line" /> OPEN INTAKE <span className="note-sep">/</span> HUMAN-LED <span className="note-sep">/</span> AI-ASSISTED</div>
      </div>
      <div className="hero-visual" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="core"><span>E</span><i /></div><span className="visual-label label-top">COLLABORATIVE / 001</span><span className="visual-label label-bottom">PYTHON — DATA — ML</span><span className="coord coord-one">42° / BUILD</span><span className="coord coord-two">SYSTEM: READY</span></div>
      <div className="hero-index"><span>01</span><span className="index-line" /><span>FIELD NOTES — 2026</span></div>
    </section>

    <section className="intro-section section-pad"><div className="shell intro-layout"><Reveal><div className="eyebrow">THE IDEA <span className="eyebrow-rule" /></div><h2>Your intent.<br /><span className="text-muted">AI in motion.</span></h2></Reveal><Reveal><div className="intro-copy"><p>You stay in charge of what matters: describe the need, choose priorities, steer each step, and decide what is ready. AI can draft plans, scaffold systems, connect components, and handle repeatable implementation. The crew helps you direct it well and review the result.</p><Link className="text-link" href="/about">See how we work <span aria-hidden="true">→</span></Link></div></Reveal></div></section>

    <section className="tracks-section section-pad"><div className="shell"><Reveal className="section-heading"><div><div className="eyebrow">AI-LED BUILD TRACKS <span className="eyebrow-rule" /></div><h2>Direct the work.<br /><span className="text-muted">Own the outcome.</span></h2></div><span className="section-code">TRACKS / 03</span></Reveal><div className="track-grid">{tracks.map((track) => <Reveal key={track.id} className="track-card"><div className="track-top"><span>FIELD {track.id}</span><span className="track-arrow">↗</span></div><div><h3>{track.title}</h3><p>{track.detail}</p></div><div className="tag-row">{track.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></Reveal>)}</div></div></section>

    <section className="manifesto-section"><div className="shell manifesto"><span className="manifesto-kicker">THE EAMWOR WAY / 01—03</span><p>Explain the need.<br /><span>Direct the AI.</span><br />Own the outcome.</p><Link className="round-link" href="/about" aria-label="Learn about the crew">↗</Link><span className="manifesto-line" /></div></section>

    <section className="process-section section-pad"><div className="shell"><Reveal className="section-heading"><div><div className="eyebrow">HOW WE WORK <span className="eyebrow-rule" /></div><h2>From intent to <span className="text-muted">impact.</span></h2></div><p className="section-aside">AI takes on the execution loop. People keep the brief, judgment, and final say.</p></Reveal><div className="process-grid">{[{ n: "01", title: "Explain the outcome", body: "Describe the user, the need, and what a useful result should look like." }, { n: "02", title: "Manage and direct", body: "Break the work into steps, give the AI context, and steer its next move." }, { n: "03", title: "Review & ship", body: "Check behavior, refine the output, and decide what is ready to share." }].map((step) => <Reveal key={step.n} className="process-card"><span className="process-num">/{step.n}</span><h3>{step.title}</h3><p>{step.body}</p></Reveal>)}</div></div></section>

    <section className="cta-section"><div className="shell cta-card"><div className="eyebrow"><span className="pulse-dot" /> INTAKE IS OPEN <span className="eyebrow-rule" /></div><h2>Bring the idea.<br />Direct what <span className="accent">builds.</span></h2><p>Your job is to explain the need, manage the work, and guide the AI toward a result you trust.</p><Link className="button button-primary" href="/join">Claim a seat <span aria-hidden="true">↗</span></Link><span className="cta-mark" aria-hidden="true">E</span></div></section>
  </main>;
}

import Link from "next/link";
