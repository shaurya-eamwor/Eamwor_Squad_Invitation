import { NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Client as QStash } from "@upstash/qstash";
import { Resend } from "resend";
import { z } from "zod";

export const runtime = "nodejs";
export const maxDuration = 15;

const applicationSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(254),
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
  try { input = await request.json(); } catch { return NextResponse.json({ error: "Please send a valid application." }, { status: 400 }); }
  const parsed = applicationSchema.safeParse(input);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  const application = parsed.data;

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
  const limiter = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, "10 m"), prefix: "eamwor:application" });
  try {
    const result = await limiter.limit(clientIp);
    if (!result.success) return NextResponse.json({ error: "Please wait a little before sending another application." }, { status: 429, headers: { "Retry-After": String(Math.ceil((result.reset - Date.now()) / 1000)) } });
  } catch {
    return NextResponse.json({ error: "Applications are temporarily unavailable. Please try again later." }, { status: 503 });
  }

  const resend = new Resend(resendKey);
  const safeName = htmlEscape(application.name);
  const safeEmail = htmlEscape(application.email);
  const safeMessage = htmlEscape(application.message).replace(/\r?\n/g, "<br />");
  const received = await resend.emails.send({
    from: sender,
    to: recipient,
    replyTo: application.email,
    subject: `EamWor builder application — ${application.name}`,
    html: `<h2>New builder application</h2><p><b>Name:</b> ${safeName}<br /><b>Email:</b> ${safeEmail}<br /><b>Experience:</b> ${application.experience}</p><p><b>What they want to build or learn:</b></p><p>${safeMessage}</p>`,
    text: `New builder application\nName: ${application.name}\nEmail: ${application.email}\nExperience: ${application.experience}\n\nWhat they want to build or learn:\n${application.message}`,
  });
  if (received.error) return NextResponse.json({ error: "We couldn’t deliver your application right now. Please try again." }, { status: 502 });

  try {
    const qstash = new QStash({ token: qstashToken });
    await qstash.publishJSON({
      url: `${appUrl.replace(/\/$/, "")}/api/respond`,
      delay: "60s",
      body: { name: application.name, email: application.email, message: application.message, experience: application.experience },
    });
  } catch {
    return NextResponse.json({ error: "We received your note, but couldn’t schedule the confirmation email. Please contact the crew directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
