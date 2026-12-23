import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_MESSAGE_LENGTH = 5000;
const MAX_REQUEST_BODY_BYTES = 16 * 1024;
const allowedProjectTypes = new Set([
  "Web application",
  "Mobile application",
  "AI & automation",
  "E-commerce",
  "Cloud & DevOps",
  "UI/UX design",
  "Other",
]);

function text(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readPayload(request: NextRequest): Promise<
  { payload: Record<string, unknown> } | { error: "invalid" | "too_large" }
> {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BODY_BYTES) {
    return { error: "too_large" };
  }

  const reader = request.body?.getReader();
  if (!reader) return { error: "invalid" };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_REQUEST_BODY_BYTES) {
        try {
          await reader.cancel();
        } catch (error) {
          console.error("Could not stop oversized contact request body:", error);
        }
        return { error: "too_large" };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  try {
    const body = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const payload: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
    return isRecord(payload) ? { payload } : { error: "invalid" };
  } catch {
    return { error: "invalid" };
  }
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "tech-info@tejovik.com";

  if (!apiKey || !from) {
    return NextResponse.json(
      { ok: false, error: "Email delivery is not configured yet. Please email tech-info@tejovik.com directly." },
      { status: 503 }
    );
  }

  const body = await readPayload(request);
  if ("error" in body) {
    if (body.error === "too_large") {
      return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
    }
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const { payload } = body;

  // Quietly accept honeypot submissions without sending email.
  if (text(payload.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = text(payload.name, 100);
  const email = text(payload.email, 254);
  const company = text(payload.company, 120);
  const projectType = text(payload.projectType, 80);
  const budget = text(payload.budget, 80);
  const message = text(payload.message, MAX_MESSAGE_LENGTH);

  if (name.length < 2 || /[\u0000-\u001f\u007f]/.test(name) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return NextResponse.json({ ok: false, error: "Please provide a valid name, email and project description." }, { status: 400 });
  }

  if (projectType && !allowedProjectTypes.has(projectType)) {
    return NextResponse.json({ ok: false, error: "Please select a valid project type." }, { status: 400 });
  }

  const safe = [name, email, company, projectType, budget, message].map(escapeHtml);
  const [safeName, safeEmail, safeCompany, safeProjectType, safeBudget, safeMessage] = safe;
  const receivedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  const safeReceivedAt = escapeHtml(receivedAt);
  const detailRow = (label: string, value: string) => `
    <tr>
      <td style="padding:13px 16px;border-bottom:1px solid #e8edf5;color:#64748b;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;width:36%;vertical-align:top;">${label}</td>
      <td style="padding:13px 16px;border-bottom:1px solid #e8edf5;color:#17233b;font-size:14px;line-height:1.6;font-weight:600;vertical-align:top;">${value || "Not provided"}</td>
    </tr>`;

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><title>New project enquiry | TejoVik</title></head>
<body style="margin:0;padding:0;background:#f3f6fb;font-family:Arial,Helvetica,sans-serif;color:#17233b;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">A new project enquiry has arrived through the TejoVik website.</div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f3f6fb;padding:36px 12px;">
    <tr><td align="center">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e5eaf2;border-radius:18px;overflow:hidden;">
        <tr><td style="background:#0b1730;padding:25px 32px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
            <td style="color:#ffffff;font-size:25px;line-height:1.1;font-weight:800;letter-spacing:-.7px;">TejoVik<span style="color:#3b82f6;">.</span><div style="padding-top:6px;color:#aab8d0;font-size:11px;font-weight:500;letter-spacing:1.4px;text-transform:uppercase;">Technology Solutions</div></td>
            <td align="right" style="color:#b9c8e2;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Website enquiry</td>
          </tr></table>
        </td></tr>
        <tr><td style="padding:34px 32px 18px;">
          <div style="display:inline-block;padding:7px 11px;border-radius:20px;background:#edf4ff;color:#2457bd;font-size:11px;font-weight:700;letter-spacing:.7px;text-transform:uppercase;">New project opportunity</div>
          <h1 style="margin:17px 0 9px;color:#101d35;font-size:25px;line-height:1.25;letter-spacing:-.5px;">You have a new enquiry.</h1>
          <p style="margin:0;color:#64748b;font-size:14px;line-height:1.7;">A prospective client has shared their project requirements through your website. Their details are below.</p>
        </td></tr>
        <tr><td style="padding:14px 32px 8px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border:1px solid #e5eaf2;border-radius:12px;overflow:hidden;">
            ${detailRow("Contact name", safeName)}
            ${detailRow("Email address", `<a href="mailto:${safeEmail}" style="color:#2457bd;text-decoration:none;">${safeEmail}</a>`)}
            ${detailRow("Company", safeCompany)}
            ${detailRow("Project type", safeProjectType)}
            ${detailRow("Estimated budget", safeBudget)}
            ${detailRow("Received", safeReceivedAt)}
          </table>
        </td></tr>
        <tr><td style="padding:22px 32px 8px;">
          <div style="margin-bottom:10px;color:#64748b;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Project brief</div>
          <div style="padding:19px 20px;background:#f7f9fc;border-left:3px solid #2563eb;border-radius:8px;color:#263650;font-size:14px;line-height:1.8;white-space:normal;">${safeMessage.replace(/\n/g, "<br>")}</div>
        </td></tr>
        <tr><td style="padding:25px 32px 32px;">
          <a href="mailto:${safeEmail}" style="display:inline-block;padding:13px 19px;border-radius:8px;background:#2457db;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;">Reply to ${safeName}</a>
          <p style="margin:15px 0 0;color:#8491a5;font-size:12px;line-height:1.6;">The visitor's email address is also configured as the reply-to address for this message.</p>
        </td></tr>
        <tr><td style="padding:20px 32px;background:#f8fafc;border-top:1px solid #e8edf5;">
          <p style="margin:0;color:#64748b;font-size:12px;line-height:1.7;">TejoVik Technology Solutions<br><a href="https://tejovik.com" style="color:#2457bd;text-decoration:none;">tejovik.com</a> &nbsp;·&nbsp; CBD Belapur, Navi Mumbai, Maharashtra</p>
          <p style="margin:9px 0 0;color:#9aa5b5;font-size:10px;line-height:1.5;">This is an automated notification generated by the TejoVik website contact form.</p>
        </td></tr>
      </table>
      <p style="margin:17px 0 0;color:#9aa5b5;font-size:11px;">© ${new Date().getFullYear()} TejoVik. All rights reserved.</p>
    </td></tr>
  </table>
</body></html>`;

  const plainText = [
    "NEW PROJECT ENQUIRY — TEJOVIK",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Project type: ${projectType || "Not specified"}`,
    `Estimated budget: ${budget || "Not specified"}`,
    `Received: ${receivedAt}`,
    "",
    "PROJECT BRIEF",
    message,
    "",
    "Reply directly to this email to contact the enquirer.",
    "TejoVik Technology Solutions | https://tejovik.com",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New TejoVik project enquiry — ${name}`,
        html,
        text: plainText,
      }),
    });

    if (!response.ok) {
      const providerError = await response.text();
      console.error("Resend email delivery failed:", response.status, providerError);
      return NextResponse.json({ ok: false, error: "We could not send your enquiry right now. Please try again or email us directly." }, { status: 502 });
    }

    return NextResponse.json({ ok: true, message: "Your enquiry has been sent. Thank you for contacting TejoVik." });
  } catch (error) {
    console.error("Contact email request failed:", error);
    return NextResponse.json({ ok: false, error: "Email service is temporarily unavailable. Please try again or email us directly." }, { status: 502 });
  }
}
