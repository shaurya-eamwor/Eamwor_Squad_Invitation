import { Reveal } from "@/components/reveal";
import { tracks } from "@/lib/business";

export default function Home() {
  return <main>
    <section className="hero shell">
      <div className="hero-grid" aria-hidden="true" /><div className="hero-glow" aria-hidden="true" />
      <div className="hero-content">
        <div className="eyebrow"><span className="pulse-dot" /> SMALL CREW / BIG IDEAS <span className="eyebrow-rule" /></div>
        <h1>Build smart<br /><span className="text-muted">systems</span> together<span className="accent">.</span></h1>
        <p className="hero-copy">A tight circle of student builders turning Python, data, and machine learning into things that actually work.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/join">Find your build crew <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/projects">Explore our targets <span aria-hidden="true">→</span></Link></div>
        <div className="hero-note"><span className="note-line" /> OPEN INTAKE <span className="note-sep">/</span> 4–7 BUILDERS <span className="note-sep">/</span> BUILT TO LEARN</div>
      </div>
      <div className="hero-visual" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="core"><span>E</span><i /></div><span className="visual-label label-top">COLLABORATIVE / 001</span><span className="visual-label label-bottom">PYTHON — DATA — ML</span><span className="coord coord-one">42° / BUILD</span><span className="coord coord-two">SYSTEM: READY</span></div>
      <div className="hero-index"><span>01</span><span className="index-line" /><span>FIELD NOTES — 2026</span></div>
    </section>

    <section className="intro-section section-pad"><div className="shell intro-layout"><Reveal><div className="eyebrow">THE IDEA <span className="eyebrow-rule" /></div><h2>Less watching.<br /><span className="text-muted">More building.</span></h2></Reveal><Reveal><div className="intro-copy"><p>Learning code shouldn’t mean learning alone. EamWor brings a small group together to ship real projects, get better through thoughtful reviews, and make a portfolio one commit at a time.</p><Link className="text-link" href="/about">Meet the crew <span aria-hidden="true">→</span></Link></div></Reveal></div></section>

    <section className="tracks-section section-pad"><div className="shell"><Reveal className="section-heading"><div><div className="eyebrow">WHAT WE BUILD <span className="eyebrow-rule" /></div><h2>Curiosity, <span className="text-muted">in motion.</span></h2></div><span className="section-code">TRACKS / 03</span></Reveal><div className="track-grid">{tracks.map((track) => <Reveal key={track.id} className="track-card"><div className="track-top"><span>FIELD {track.id}</span><span className="track-arrow">↗</span></div><div><h3>{track.title}</h3><p>{track.detail}</p></div><div className="tag-row">{track.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></Reveal>)}</div></div></section>

    <section className="manifesto-section"><div className="shell manifesto"><span className="manifesto-kicker">THE EAMWOR WAY / 01—03</span><p>Real code.<br /><span>Open minds.</span><br />Better together.</p><Link className="round-link" href="/about" aria-label="Learn about the crew">↗</Link><span className="manifesto-line" /></div></section>

    <section className="process-section section-pad"><div className="shell"><Reveal className="section-heading"><div><div className="eyebrow">HOW WE WORK <span className="eyebrow-rule" /></div><h2>Make it real, <span className="text-muted">together.</span></h2></div><p className="section-aside">A simple rhythm that makes room for focused work and shared wins.</p></Reveal><div className="process-grid">{[{ n: "01", title: "Map the idea", body: "Get clear on the problem, sketch the system, and pick a useful first milestone." }, { n: "02", title: "Build in branches", body: "Split the work into focused pieces. Everyone owns a real part of the project." }, { n: "03", title: "Review & ship", body: "Share feedback, combine the work, and get the project running." }].map((step) => <Reveal key={step.n} className="process-card"><span className="process-num">/{step.n}</span><h3>{step.title}</h3><p>{step.body}</p></Reveal>)}</div></div></section>

    <section className="cta-section"><div className="shell cta-card"><div className="eyebrow"><span className="pulse-dot" /> INTAKE IS OPEN <span className="eyebrow-rule" /></div><h2>Got a builder<br />mindset<span className="accent">?</span></h2><p>Bring your curiosity. We’ll bring the project board.</p><Link className="button button-primary" href="/join">Claim a seat <span aria-hidden="true">↗</span></Link><span className="cta-mark" aria-hidden="true">E</span></div></section>
  </main>;
}

import Link from "next/link";
