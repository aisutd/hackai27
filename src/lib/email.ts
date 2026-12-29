import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export interface SendApplicationConfirmationArgs {
  applicationId: string;
  to: string; // Personal email
  firstName: string | null;
  lastName: string | null;
  programTitle: string;
  submissionWave?: string | null;
  dashboardUrl?: string;
}

export async function sendApplicationConfirmationEmail({
  applicationId,
  to,
  firstName,
  lastName,
  programTitle,
  submissionWave,
  dashboardUrl = "https://portal.aisutd.org/dashboard",
}: SendApplicationConfirmationArgs) {
  if (!resend) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL ?? process.env.DISPLAY_FROM_EMAIL;
  if (!fromEmail) {
    throw new Error("RESEND_FROM_EMAIL (or DISPLAY_FROM_EMAIL) is not configured.");
  }

  const replyTo = process.env.RESEND_REPLY_TO ?? process.env.REPLY_EMAIL;
  const logoUrl =
    process.env.EMAIL_LOGO_URL ?? "https://portal.aisutd.org/ais_logo_white.png";

  const fullName = [firstName?.trim(), lastName?.trim()].filter(Boolean).join(" ");
  const greetingName = escapeHtml(fullName || "there");
  const safeProgram = escapeHtml(programTitle);
  const safeWave = submissionWave ? escapeHtml(submissionWave) : "STANDARD";
  const safeAppId = escapeHtml(applicationId);
  const safeDashboardUrl = escapeHtml(dashboardUrl);

  const { data, error } = await resend.emails.send(
    {
      from: `AIS UTD · ${programTitle} <${fromEmail}>`,
      to: [to],
      ...(replyTo ? { replyTo } : {}),
      subject: `Application Received: ${programTitle} — AIS UTD`,
      text: [
        `AIS UTD — Artificial Intelligence Society at UT Dallas`,
        ``,
        `Hi ${fullName || "there"},`,
        `Your application for ${programTitle} has been submitted.`,
        `Application ID: ${applicationId}`,
        `Wave: ${submissionWave ?? "STANDARD"}`,
        `Status: SUBMITTED`,
        `Dashboard: ${dashboardUrl}`,
      ].join("\n"),
      html: `
      <div style="background-color:#07060b;padding:32px 16px;font-family:'Arial Black',Arial,sans-serif;">
        <div style="max-width:600px;margin:0 auto;background-color:#dacdff;border:4px solid #0b0812;box-shadow:10px 10px 0 #0b0812;padding:28px;color:#0b0812;">
          <!-- AIS branding bar -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;background-color:#0e0b1c;border:3px solid #0b0812;">
            <tr>
              <td style="padding:12px 16px;vertical-align:middle;">
                <img src="${escapeHtml(logoUrl)}" alt="AIS UTD" height="28" style="display:inline-block;height:28px;width:auto;vertical-align:middle;margin-right:10px;" />
                <span style="color:#f8f1dc;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;vertical-align:middle;">AIS UTD · Artificial Intelligence Society</span>
              </td>
              <td align="right" style="padding:12px 16px;vertical-align:middle;">
                <span style="display:inline-block;background-color:#f5cf1f;color:#0b0812;border:2px solid #0b0812;padding:4px 8px;font-size:11px;font-weight:900;">SUBMITTED</span>
              </td>
            </tr>
          </table>

          <!-- Comic issue sticker + headline -->
          <div style="margin-bottom:12px;">
            <span style="display:inline-block;background-color:#9e2716;color:#ffffff;border:3px solid #0b0812;box-shadow:3px 3px 0 #0b0812;padding:5px 10px;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;">ISSUE RECEIPT</span>
          </div>

          <h1 style="margin:0 0 12px 0;font-size:32px;line-height:1.05;color:#0b0812;text-transform:uppercase;">Application Locked In!</h1>

          <p style="margin:0 0 12px 0;font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#0b0812;">
            Hi <strong>${greetingName}</strong>, we received your submission for <strong>${safeProgram}</strong>.
          </p>

          <!-- Receipt panel -->
          <div style="background-color:#f8f1dc;border:3px solid #0b0812;box-shadow:5px 5px 0 #0b0812;padding:16px;margin:20px 0;font-family:Arial,sans-serif;font-size:14px;color:#0b0812;">
            <p style="margin:0 0 6px 0;"><strong>Event / Program:</strong> ${safeProgram}</p>
            <p style="margin:0 0 6px 0;"><strong>Submission Wave:</strong> ${safeWave}</p>
            <p style="margin:0 0 6px 0;"><strong>Status:</strong> SUBMITTED</p>
            <p style="margin:0;font-family:monospace;font-size:12px;color:#0e0b1c;"><strong>Application ID:</strong> ${safeAppId}</p>
          </div>

          <!-- Primary POW CTA -->
          <div style="text-align:center;margin:24px 0;">
            <a href="${safeDashboardUrl}" style="display:inline-block;background-color:#f5cf1f;color:#0b0812;border:4px solid #0b0812;box-shadow:5px 5px 0 #9e2716;padding:13px 24px;font-size:16px;font-weight:900;text-decoration:none;text-transform:uppercase;">Open Portal Dashboard</a>
          </div>

          <hr style="border:none;border-top:3px solid #0b0812;margin:24px 0;" />

          <h2 style="margin:0 0 8px 0;font-size:16px;text-transform:uppercase;color:#0b0812;">What Happens Next</h2>
          <p style="margin:0 0 18px 0;font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#0e0b1c;">
            Our team reviews applications after each wave closes. Watch your personal email and dashboard for decision and RSVP updates.
          </p>

          <!-- Footer links -->
          <div style="text-align:center;font-family:Arial,sans-serif;font-size:13px;color:#0b0812;">
            <a href="https://aisutd.org" style="color:#1f6fff;font-weight:700;text-decoration:underline;margin:0 8px;">AIS UTD</a>
            <span style="color:#0b0812;">•</span>
            <a href="https://discord.gg/JFEkPHjzEK" style="color:#1f6fff;font-weight:700;text-decoration:underline;margin:0 8px;">Discord</a>
            <span style="color:#0b0812;">•</span>
            <a href="https://instagram.com/utdais" style="color:#1f6fff;font-weight:700;text-decoration:underline;margin:0 8px;">Instagram</a>
          </div>
        </div>
      </div>
      `,
    },
    {
      idempotencyKey: `application-submitted/${applicationId}`,
    },
  );

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }

  return data;
}