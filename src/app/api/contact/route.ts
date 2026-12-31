import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

export const runtime = "nodejs";
export const maxDuration = 15;

const introductionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email().max(254),
  subject: z.string().trim().min(4).max(120).regex(/^[^\\r\\n]+$/),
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
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send a valid message." }, { status: 400 });
  }
  const parsed = introductionSchema.safeParse(input);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true });

  const resendKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  if (!resendKey || !recipient) {
    return NextResponse.json({ error: "Email is not configured yet. Please try again later." }, { status: 503 });
  }

  const introduction = parsed.data;
  const safeName = htmlEscape(introduction.name);
  const safeEmail = htmlEscape(introduction.email);
  const safeSubject = htmlEscape(introduction.subject);
  const safeMessage = htmlEscape(introduction.message).replace(/\\r?\\n/g, "<br />");
  const resend = new Resend(resendKey);

  try {
    const result = await resend.emails.send({
      from: "EamWor <onboarding@resend.dev>",
      to: recipient,
      replyTo: introduction.email,
      subject: `EamWor message: ${introduction.subject}`,
      html: `<h2>New message for Shaurya Maan</h2><p><b>Name:</b> ${safeName}<br /><b>Email:</b> ${safeEmail}<br /><b>Subject:</b> ${safeSubject}<br /><b>Perspective:</b> ${introduction.perspective.replaceAll("_", " ")}<br /><b>AI workflow experience:</b> ${introduction.experience}</p><p><b>Message:</b></p><p>${safeMessage}</p>`,
      text: `New message for Shaurya Maan
Name: ${introduction.name}
Email: ${introduction.email}
Subject: ${introduction.subject}
Perspective: ${introduction.perspective.replaceAll("_", " ")}
AI workflow experience: ${introduction.experience}

Message:
${introduction.message}`,
    });
    if (result.error) {
      console.error("Resend rejected the contact email", { name: result.error.name, statusCode: result.error.statusCode });
      return NextResponse.json({ error: "We couldn’t deliver your message to Shaurya. Please try again." }, { status: 502 });
    }
  } catch (error) {
    console.error("Resend contact request failed", { name: error instanceof Error ? error.name : "UnknownError" });
    return NextResponse.json({ error: "We couldn’t send the email right now. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
