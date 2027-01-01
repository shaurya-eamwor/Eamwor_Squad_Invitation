import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

export const runtime = "nodejs";
export const maxDuration = 15;

const introductionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email().max(254),
  subject: z.string().trim().min(4).max(120).regex(/^[^\r\n]+$/),
  perspective: z.enum(["business_money", "ai_workflows", "project_management", "system_design", "other"]),
  experience: z.enum(["learning", "comfortable", "coordinating"]),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional(),
});

function htmlEscape(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

function label(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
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
  const safePerspective = htmlEscape(label(introduction.perspective));
  const safeExperience = htmlEscape(label(introduction.experience));
  const safeMessage = htmlEscape(introduction.message).replace(/\r?\n/g, "<br />");
  const resend = new Resend(resendKey);
  const html = '<!doctype html><html lang="en"><body style="margin:0;padding:0;background:#07110b;color:#17231b;font-family:Arial,Helvetica,sans-serif;">' +
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">A new person has reached out with a perspective to bring to EamWor.</div>' +
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#07110b;padding:32px 12px;"><tr><td align="center">' +
    '<table role="presentation" width="620" cellspacing="0" cellpadding="0" style="width:100%;max-width:620px;background:#f7f9f4;border:1px solid #c8e67a;">' +
    '<tr><td style="padding:28px 34px;background:#10251a;border-bottom:4px solid #c8f36a;"><table role="presentation" width="100%"><tr><td style="font-size:13px;letter-spacing:3px;font-weight:700;color:#f5f8f2;">EAMWOR</td><td align="right" style="font-size:11px;letter-spacing:1.5px;color:#d7ed9b;">A NEW YEAR CONNECTION</td></tr></table>' +
    '<div style="margin-top:27px;font-size:34px;line-height:1.15;font-weight:700;color:#fff;">A new person<br>has reached out.</div><p style="margin:14px 0 0;font-size:16px;line-height:1.6;color:#d5dfd4;">A thoughtful introduction and a fresh possibility for the year ahead.</p></td></tr>' +
    '<tr><td style="padding:28px 34px 8px;"><div style="display:inline-block;padding:8px 12px;background:#e8f3d0;color:#294512;font-size:11px;letter-spacing:1.3px;font-weight:700;">NEW INTRODUCTION</div><h2 style="margin:17px 0 7px;font-size:25px;line-height:1.25;color:#132218;">' + safeName + ' is interested in connecting</h2><p style="margin:0;font-size:15px;line-height:1.6;color:#536154;">Their note is ready for your personal review.</p></td></tr>' +
    '<tr><td style="padding:20px 34px 8px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;background:#fff;border:1px solid #dce5d5;">' +
    '<tr><td style="padding:13px 16px;border-bottom:1px solid #e6ece2;color:#758071;font-size:12px;width:34%;">NAME</td><td style="padding:13px 16px;border-bottom:1px solid #e6ece2;color:#17231b;font-size:15px;font-weight:700;">' + safeName + '</td></tr>' +
    '<tr><td style="padding:13px 16px;border-bottom:1px solid #e6ece2;color:#758071;font-size:12px;">EMAIL</td><td style="padding:13px 16px;border-bottom:1px solid #e6ece2;font-size:15px;"><a href="mailto:' + safeEmail + '" style="color:#416c1a;">' + safeEmail + '</a></td></tr>' +
    '<tr><td style="padding:13px 16px;border-bottom:1px solid #e6ece2;color:#758071;font-size:12px;">SUBJECT</td><td style="padding:13px 16px;border-bottom:1px solid #e6ece2;color:#17231b;font-size:15px;font-weight:700;">' + safeSubject + '</td></tr>' +
    '<tr><td style="padding:13px 16px;border-bottom:1px solid #e6ece2;color:#758071;font-size:12px;">PERSPECTIVE</td><td style="padding:13px 16px;border-bottom:1px solid #e6ece2;color:#17231b;font-size:15px;">' + safePerspective + '</td></tr>' +
    '<tr><td style="padding:13px 16px;color:#758071;font-size:12px;">AI WORKFLOW EXPERIENCE</td><td style="padding:13px 16px;color:#17231b;font-size:15px;">' + safeExperience + '</td></tr></table></td></tr>' +
    '<tr><td style="padding:20px 34px 30px;"><div style="margin-bottom:9px;color:#758071;font-size:11px;letter-spacing:1.5px;font-weight:700;">THEIR MESSAGE</div><div style="padding:19px 21px;background:#eaf1e2;border-left:4px solid #a7ce51;color:#253226;font-size:16px;line-height:1.75;">' + safeMessage + '</div><p style="margin:23px 0 0;color:#566254;font-size:14px;line-height:1.65;">A new connection to begin the year with. Reply to this email to write back directly.</p></td></tr>' +
    '<tr><td style="padding:17px 34px;background:#10251a;color:#b7c5b3;font-size:12px;line-height:1.6;">EamWor · A thoughtful start to what we can build together.</td></tr></table></td></tr></table></body></html>';
  const text = '🎉 A new EamWor connection for the year ahead\n\nA new person has reached out and is interested in connecting.\n\nName: ' + introduction.name + '\nEmail: ' + introduction.email + '\nSubject: ' + introduction.subject + '\nPerspective: ' + label(introduction.perspective) + '\nAI workflow experience: ' + label(introduction.experience) + '\n\nTheir message:\n' + introduction.message + '\n\nA fresh possibility for the year ahead. Reply to this email to write back directly.';

  try {
    const result = await resend.emails.send({
      from: "EamWor <onboarding@resend.dev>",
      to: recipient,
      replyTo: introduction.email,
      subject: "🎉 New EamWor connection: " + introduction.subject,
      html,
      text,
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
