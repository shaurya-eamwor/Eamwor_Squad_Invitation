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
      setMessage("Your note is in. The EamWor crew will be in touch soon.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }
  return <form className="intake-form" onSubmit={submit}>
    <label htmlFor="name">YOUR NAME</label><input id="name" name="name" autoComplete="name" required minLength={2} maxLength={80} placeholder="How should we address you?" />
    <label htmlFor="email">EMAIL ADDRESS</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
    <label htmlFor="experience">HOW DO YOU LIKE TO DIRECT AI?</label><select id="experience" name="experience" required defaultValue=""><option value="" disabled>Choose your current comfort level</option><option value="learning">I’m new to AI-directed building</option><option value="comfortable">I can describe a workflow and refine results</option><option value="coordinating">I’ve managed multi-step agent workflows</option></select>
    <label htmlFor="message">WHAT OUTCOME DO YOU WANT TO CREATE?</label><textarea id="message" name="message" required minLength={10} maxLength={3000} rows={5} placeholder="Describe who it helps, what AI could handle, and what you would want to review..." />
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <button className="button button-primary submit-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending your note…" : "Send your application"}<span aria-hidden="true">↗</span></button>
    <p className={`form-status ${status}`} aria-live="polite">{message || "We’ll only use your details to respond to this application."}</p>
  </form>;
}
