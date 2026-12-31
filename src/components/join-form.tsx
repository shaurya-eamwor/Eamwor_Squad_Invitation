"use client";

import { useState } from "react";

export function JoinForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not send your application.");
      setStatus("success");
      setMessage("Thank you for reaching out. Shaurya will read your note and get back to you.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }
  return <form className="intake-form" onSubmit={submit}>
    <label htmlFor="name">YOUR NAME</label><input id="name" name="name" autoComplete="name" required minLength={2} maxLength={80} placeholder="How should we address you?" />
    <label htmlFor="email">EMAIL ADDRESS</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
    <label htmlFor="perspective">WHICH PERSPECTIVE DO YOU BRING?</label><select id="perspective" name="perspective" required defaultValue=""><option value="" disabled>Choose the closest fit</option><option value="business_money">Business and money</option><option value="ai_workflows">AI workflows</option><option value="project_management">Project management</option><option value="system_design">System design</option><option value="other">Another perspective</option></select>
    <label htmlFor="experience">HOW FAMILIAR ARE YOU WITH AI WORKFLOWS?</label><select id="experience" name="experience" required defaultValue=""><option value="" disabled>Choose what feels closest</option><option value="learning">I’m still learning</option><option value="comfortable">I’ve used AI to help with projects</option><option value="coordinating">I’ve managed multi-step AI workflows</option></select>
    <label htmlFor="message">WHAT WOULD YOU LIKE TO EXPLORE TOGETHER?</label><textarea id="message" name="message" required minLength={10} maxLength={3000} rows={5} placeholder="Tell me what you know, what interests you, and how you might like to contribute..." />
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <button className="button button-primary submit-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending your note…" : "Send your introduction"}<span aria-hidden="true">↗</span></button>
    <p className={`form-status ${status}`} aria-live="polite">{message || "Your details will only be used to respond to your introduction."}</p>
  </form>;
}
