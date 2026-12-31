import { NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Client as QStash } from "@upstash/qstash";
import { Resend } from "resend";
import { z } from "zod";

export const runtime = "nodejs";
export const maxDuration = 15;

const introductionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(254),
  subject: z.string().trim().min(4).max(120).regex(/^[^\r\n]+$/),
  perspective: z.enum(["business_money", "ai_workflows", "project_management", "system_design", "other"]),
  experience: z.enum(["learning", "comfortable", "coordinating"]),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional(),
});

function htmlEscape(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}
export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 12_000) return NextResponse.json({ error: "That message is too large." }, { status: 413 });

  let input: unknown;
  try { input = await request.json(); } catch { return NextResponse.json({ error: "Please send a valid introduction." }, { status: 400 }); }
  const parsed = introductionSchema.safeParse(input);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  const introduction = parsed.data;

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const qstashToken = process.env.QSTASH_TOKEN;
  const appUrl = process.env.APP_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;
  if (!redisUrl || !redisToken || !qstashToken || !appUrl || !resendKey || !recipient || !sender) {
    return NextResponse.json({ error: "Applications are temporarily unavailable. Please try again later." }, { status: 503 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientIp = request.headers.get("x-real-ip") || forwardedFor || "unknown";
  const redis = new Redis({ url: redisUrl, token: redisToken });
  const limiter = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, "10 m"), prefix: "eamwor:introduction" });
  try {
    const result = await limiter.limit(clientIp);
    if (!result.success) return NextResponse.json({ error: "Please wait a little before sending another introduction." }, { status: 429, headers: { "Retry-After": String(Math.ceil((result.reset - Date.now()) / 1000)) } });
  } catch {
    return NextResponse.json({ error: "Applications are temporarily unavailable. Please try again later." }, { status: 503 });
  }

  const resend = new Resend(resendKey);
  const safeName = htmlEscape(introduction.name);
  const safeEmail = htmlEscape(introduction.email);
  const safeSubject = htmlEscape(introduction.subject);
  const safeMessage = htmlEscape(introduction.message).replace(/\r?\n/g, "<br />");
  const received = await resend.emails.send({
    from: sender,
    to: recipient,
    replyTo: introduction.email,
    subject: `EamWor message: ${introduction.subject}`,
    html: `<h2>New message for Shaurya Maan</h2><p><b>Name:</b> ${safeName}<br /><b>Email:</b> ${safeEmail}<br /><b>Subject:</b> ${safeSubject}<br /><b>Perspective:</b> ${introduction.perspective.replaceAll("_", " ")}<br /><b>AI workflow experience:</b> ${introduction.experience}</p><p><b>Message:</b></p><p>${safeMessage}</p>`,
    text: `New message for Shaurya Maan\nName: ${introduction.name}\nEmail: ${introduction.email}\nSubject: ${introduction.subject}\nPerspective: ${introduction.perspective.replaceAll("_", " ")}\nAI workflow experience: ${introduction.experience}\n\nMessage:\n${introduction.message}`,
  });
  if (received.error) return NextResponse.json({ error: "We couldn’t deliver your introduction right now. Please try again." }, { status: 502 });

  try {
    const qstash = new QStash({ token: qstashToken });
    await qstash.publishJSON({
      url: `${appUrl.replace(/\/$/, "")}/api/respond`,
      delay: "60s",
      body: { name: introduction.name, email: introduction.email, subject: introduction.subject, message: introduction.message, perspective: introduction.perspective, experience: introduction.experience },
    });
  } catch {
    return NextResponse.json({ error: "We received your note, but couldn’t schedule the confirmation email. Please email Shaurya directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
