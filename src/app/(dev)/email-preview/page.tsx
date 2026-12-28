// import { notFound } from "next/navigation";
// import { render } from "@react-email/components";
// import { ApplicationSubmittedEmail } from "@/lib/emails/ApplicationSubmittedEmail";

// export const dynamic = "force-dynamic";

// interface PreviewPageProps {
//   searchParams: Promise<{
//     name?: string;
//     wave?: string;
//     program?: string;
//   }>;
// }

// export default async function EmailPreviewPage({ searchParams }: PreviewPageProps) {
//   if (process.env.NODE_ENV !== "development") {
//     notFound();
//   }

//   const params = await searchParams;
//   const nameParts = (params.name ?? "Alex Rivera").trim().split(/\s+/);
//   const firstName = nameParts[0] ?? "Alex";
//   const lastName = nameParts.slice(1).join(" ") || null;

//   const html = await render(
//     <ApplicationSubmittedEmail
//       applicationId="app_hackai2027_preview_001"
//       firstName={firstName}
//       lastName={lastName}
//       programTitle={params.program ?? "HackAI 2027"}
//       submissionWave={params.wave ?? "PRIORITY"}
//       dashboardUrl="http://localhost:3000/dashboard"
//       logoUrl="/ais_logo_white.png"
//     />,
//   );

//   return (
//     <main style={{ minHeight: "100vh", background: "#07060b", padding: "24px" }}>
//       <div
//         style={{
//           maxWidth: "960px",
//           margin: "0 auto 16px",
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "12px",
//           alignItems: "center",
//           justifyContent: "space-between",
//           color: "#f8f1dc",
//           fontFamily: "monospace",
//           fontSize: "13px",
//         }}
//       >
//         <span>DEV EMAIL PREVIEW · /dev/email-preview</span>
//         <span>
//           Try: ?name=Jordan%20Lee&amp;wave=LATE&amp;program=HackAI%202027
//         </span>
//       </div>
//       <iframe
//         title="Application Submitted Email Preview"
//         srcDoc={html}
//         style={{
//           width: "100%",
//           height: "920px",
//           border: "3px solid #f5cf1f",
//           background: "#07060b",
//         }}
//       />
//     </main>
//   );
// }

export default () => null;