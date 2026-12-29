// import { Resend } from "resend";
// import { render, toPlainText } from "react-email";
// import {
//   ApplicationSubmittedEmail,
//   type ApplicationSubmittedEmailProps,
// } from "@/components/ApplicationSubmittedEmail";

// const resend = process.env.RESEND_API_KEY
//   ? new Resend(process.env.RESEND_API_KEY)
//   : null;

// export interface SendApplicationConfirmationArgs {
//   applicationId: string;
//   to: string; // Personal email
//   firstName: string | null;
//   lastName: string | null;
//   programTitle: string;
//   submissionWave?: string | null;
//   dashboardUrl?: string;
//   logoUrl?: string;
// }

// export async function sendApplicationConfirmationEmail(
//   args: SendApplicationConfirmationArgs,
// ) {
//   if (!resend) {
//     throw new Error("RESEND_API_KEY is not configured.");
//   }

//   const fromEmail = process.env.RESEND_FROM_EMAIL ?? process.env.DISPLAY_FROM_EMAIL;
//   if (!fromEmail) {
//     throw new Error("RESEND_FROM_EMAIL (or DISPLAY_FROM_EMAIL) is not configured.");
//   }

//   const replyTo = process.env.RESEND_REPLY_TO ?? process.env.REPLY_EMAIL;
//   const logoUrl =
//     args.logoUrl ??
//     process.env.EMAIL_LOGO_URL ??
//     "https://portal.aisutd.org/ais_logo_white.png";

//   const templateProps: ApplicationSubmittedEmailProps = {
//     applicationId: args.applicationId,
//     firstName: args.firstName,
//     lastName: args.lastName,
//     programTitle: args.programTitle,
//     submissionWave: args.submissionWave,
//     dashboardUrl: args.dashboardUrl,
//     logoUrl,
//   };

//   const html = await render(<ApplicationSubmittedEmail {...templateProps} />);
//   const text = toPlainText(html);

//   const { data, error } = await resend.emails.send(
//     {
//       from: `AIS UTD · ${args.programTitle} <${fromEmail}>`,
//       to: [args.to],
//       ...(replyTo ? { replyTo } : {}),
//       subject: `Application Received: ${args.programTitle} — AIS UTD`,
//       html,
//       text,
//     },
//     {
//       idempotencyKey: `application-submitted/${args.applicationId}`,
//     },
//   );

//   if (error) {
//     throw new Error(`Resend error: ${error.message}`);
//   }

//   return data;
// }

export {};