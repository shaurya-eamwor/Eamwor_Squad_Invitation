import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { business, tracks } from "@/lib/business";

export default function Home() {
  return <main>
    <section className="hero shell">
      <div className="hero-grid" aria-hidden="true" /><div className="hero-glow" aria-hidden="true" />
      <div className="hero-content">
        <div className="eyebrow"><span className="pulse-dot" /> IDEAS FOR LEARNING + EVERYDAY LIFE <span className="eyebrow-rule" /></div>
        <h1>Good ideas.<br /><span className="text-muted">Different minds.</span><br />AI in motion<span className="accent">.</span></h1>
        <p className="hero-copy">I’m exploring useful websites and apps with people who understand different parts of a problem. Bring your perspective, help shape the idea, and direct AI through the work.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/join">Share your perspective <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/projects">Explore my ideas <span aria-hidden="true">→</span></Link></div>
        <div className="hero-note"><span className="note-line" /> PERSONALIZED LEARNING <span className="note-sep">/</span> MONEY + PSYCHOLOGY</div>
      </div>
      <div className="hero-visual" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="core"><span>E</span><i /></div><span className="visual-label label-top">COLLABORATIVE / 001</span><span className="visual-label label-bottom">LEARNING — BUSINESS — PEOPLE</span><span className="coord coord-one">IDEAS / OPEN</span><span className="coord coord-two">BUILD: TOGETHER</span></div>
      <div className="hero-index"><span>01</span><span className="index-line" /><span>FIELD NOTES — 2026</span></div>
    </section>

    <section className="intro-section section-pad"><div className="shell intro-layout"><Reveal><div className="eyebrow">WHAT I WANT TO EXPLORE <span className="eyebrow-rule" /></div><h2>Start with a need.<br /><span className="text-muted">Build with care.</span></h2></Reveal><Reveal><div className="intro-copy"><p>One idea is personalized Maths and Science study support that helps learners understand concepts and solve problems at their own pace. Another is creating useful products that make money knowledge and psychology easier to understand. These are directions to explore together, not finished products.</p><Link className="text-link" href="/projects">See the ideas <span aria-hidden="true">→</span></Link></div></Reveal></div></section>

    <section className="tracks-section section-pad"><div className="shell"><Reveal className="section-heading"><div><div className="eyebrow">IDEAS + PERSPECTIVES <span className="eyebrow-rule" /></div><h2>Bring what you know.<br /><span className="text-muted">Help shape what’s next.</span></h2></div><span className="section-code">IN EXPLORATION / 03</span></Reveal><div className="track-grid">{tracks.map((track) => <Reveal key={track.id} className="track-card"><div className="track-top"><span>FIELD {track.id}</span><span className="track-arrow">↗</span></div><div><h3>{track.title}</h3><p>{track.detail}</p></div><div className="tag-row">{track.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></Reveal>)}</div></div></section>

    <section className="manifesto-section"><div className="shell manifesto"><span className="manifesto-kicker">A WAY TO WORK TOGETHER / 01—03</span><p>Understand the need.<br /><span>Direct the AI.</span><br />Review with care.</p><Link className="round-link" href="/about" aria-label="Learn how we can work together">↗</Link><span className="manifesto-line" /></div></section>

    <section className="process-section section-pad"><div className="shell"><Reveal className="section-heading"><div><div className="eyebrow">HOW WE CAN WORK TOGETHER <span className="eyebrow-rule" /></div><h2>Explain. Direct.<br /><span className="text-muted">Review together.</span></h2></div><p className="section-aside">Your perspective shapes the problem. AI can help with the heavy execution, while people manage priorities and review the important decisions.</p></Reveal><div className="process-grid">{[{ n: "01", title: "Understand the problem", body: "Listen to the people affected and define what would make a useful difference." }, { n: "02", title: "Bring the right perspectives", body: "Connect business and money knowledge, AI workflows, project management, and system design." }, { n: "03", title: "Direct and review the build", body: "Use AI to help execute the plan, then check the result carefully before sharing it." }].map((step) => <Reveal key={step.n} className="process-card"><span className="process-num">/{step.n}</span><h3>{step.title}</h3><p>{step.body}</p></Reveal>)}</div></div></section>

    <section className="cta-section"><div className="shell cta-card"><div className="eyebrow"><span className="pulse-dot" /> OPEN TO THOUGHTFUL COLLABORATION <span className="eyebrow-rule" /></div><h2>Have a useful<br />perspective<span className="accent">?</span></h2><p>If you understand business and money, AI workflows, project management, or system design, I’d be glad to hear what you think and what you’d like to build together.</p><div className="hero-actions"><a className="button button-primary" href={`mailto:${business.email}`}>Email Shaurya <span aria-hidden="true">↗</span></a><a className="button button-outline" href={business.youtubeUrl} target="_blank" rel="noreferrer">Join the YouTube channel <span aria-hidden="true">↗</span></a></div><span className="cta-mark" aria-hidden="true">E</span></div></section>
  </main>;
}
