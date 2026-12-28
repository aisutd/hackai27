// import {
//   Body,
//   Button,
//   Column,
//   Container,
//   Head,
//   Heading,
//   Hr,
//   Html,
//   Img,
//   Link,
//   Preview,
//   Row,
//   Section,
//   Text,
// } from "@react-email/components";

// export interface ApplicationSubmittedEmailProps {
//   applicationId: string;
//   firstName: string | null;
//   lastName: string | null;
//   programTitle: string;
//   submissionWave?: string | null;
//   dashboardUrl?: string;
//   logoUrl?: string;
// }

// export function ApplicationSubmittedEmail({
//   applicationId,
//   firstName,
//   lastName,
//   programTitle,
//   submissionWave = "STANDARD",
//   dashboardUrl = "https://portal.aisutd.org/dashboard",
//   logoUrl = "https://portal.aisutd.org/ais_logo_white.png",
// }: ApplicationSubmittedEmailProps) {
//   const fullName = [firstName?.trim(), lastName?.trim()].filter(Boolean).join(" ");
//   const greeting = fullName || "there";
//   const wave = submissionWave || "STANDARD";

//   return (
//     <Html lang="en">
//       <Head />
//       <Preview>
//         Application Received: {programTitle} — AIS UTD
//       </Preview>
//       <Body
//         style={{
//           backgroundColor: "#07060b",
//           margin: 0,
//           padding: "32px 16px",
//           fontFamily: "'Arial Black', Arial, sans-serif",
//         }}
//       >
//         <Container
//           style={{
//             maxWidth: "600px",
//             margin: "0 auto",
//             backgroundColor: "#dacdff",
//             border: "4px solid #0b0812",
//             boxShadow: "10px 10px 0 #0b0812",
//             padding: "28px",
//             color: "#0b0812",
//           }}
//         >
//           {/* AIS UTD branding bar */}
//           <Section
//             style={{
//               backgroundColor: "#0e0b1c",
//               border: "3px solid #0b0812",
//               padding: "12px 16px",
//               marginBottom: "20px",
//             }}
//           >
//             <Row>
//               <Column style={{ verticalAlign: "middle" }}>
//                 <Img
//                   src={logoUrl}
//                   alt="AIS UTD"
//                   height={28}
//                   style={{
//                     display: "inline-block",
//                     height: "28px",
//                     width: "auto",
//                     verticalAlign: "middle",
//                     marginRight: "10px",
//                   }}
//                 />
//                 <Text
//                   style={{
//                     display: "inline",
//                     color: "#f8f1dc",
//                     fontSize: "12px",
//                     letterSpacing: "0.06em",
//                     textTransform: "uppercase",
//                     verticalAlign: "middle",
//                     margin: 0,
//                   }}
//                 >
//                   AIS UTD · Artificial Intelligence Society
//                 </Text>
//               </Column>
//               <Column align="right" style={{ verticalAlign: "middle" }}>
//                 <Text
//                   style={{
//                     display: "inline-block",
//                     backgroundColor: "#f5cf1f",
//                     color: "#0b0812",
//                     border: "2px solid #0b0812",
//                     padding: "4px 8px",
//                     fontSize: "11px",
//                     fontWeight: 900,
//                     margin: 0,
//                   }}
//                 >
//                   SUBMITTED
//                 </Text>
//               </Column>
//             </Row>
//           </Section>

//           {/* Issue sticker */}
//           <Section style={{ marginBottom: "12px" }}>
//             <Text
//               style={{
//                 display: "inline-block",
//                 backgroundColor: "#9e2716",
//                 color: "#ffffff",
//                 border: "3px solid #0b0812",
//                 boxShadow: "3px 3px 0 #0b0812",
//                 padding: "5px 10px",
//                 fontSize: "11px",
//                 letterSpacing: "0.06em",
//                 textTransform: "uppercase",
//                 margin: 0,
//               }}
//             >
//               ISSUE RECEIPT
//             </Text>
//           </Section>

//           <Heading
//             as="h1"
//             style={{
//               margin: "0 0 12px 0",
//               fontSize: "32px",
//               lineHeight: 1.05,
//               color: "#0b0812",
//               textTransform: "uppercase",
//             }}
//           >
//             Application Locked In!
//           </Heading>

//           <Text
//             style={{
//               margin: "0 0 12px 0",
//               fontFamily: "Arial, sans-serif",
//               fontSize: "15px",
//               lineHeight: 1.5,
//               color: "#0b0812",
//             }}
//           >
//             Hi <strong>{greeting}</strong>, we received your submission for{" "}
//             <strong>{programTitle}</strong>.
//           </Text>

//           {/* Receipt panel */}
//           <Section
//             style={{
//               backgroundColor: "#f8f1dc",
//               border: "3px solid #0b0812",
//               boxShadow: "5px 5px 0 #0b0812",
//               padding: "16px",
//               margin: "20px 0",
//               fontFamily: "Arial, sans-serif",
//               fontSize: "14px",
//               color: "#0b0812",
//             }}
//           >
//             <Text style={{ margin: "0 0 6px 0" }}>
//               <strong>Event / Program:</strong> {programTitle}
//             </Text>
//             <Text style={{ margin: "0 0 6px 0" }}>
//               <strong>Submission Wave:</strong> {wave}
//             </Text>
//             <Text style={{ margin: "0 0 6px 0" }}>
//               <strong>Status:</strong> SUBMITTED
//             </Text>
//             <Text
//               style={{
//                 margin: 0,
//                 fontFamily: "monospace",
//                 fontSize: "12px",
//                 color: "#0e0b1c",
//               }}
//             >
//               <strong>Application ID:</strong> {applicationId}
//             </Text>
//           </Section>

//           {/* Primary POW CTA */}
//           <Section style={{ textAlign: "center", margin: "24px 0" }}>
//             <Button
//               href={dashboardUrl}
//               style={{
//                 display: "inline-block",
//                 backgroundColor: "#f5cf1f",
//                 color: "#0b0812",
//                 border: "4px solid #0b0812",
//                 boxShadow: "5px 5px 0 #9e2716",
//                 padding: "13px 24px",
//                 fontSize: "16px",
//                 fontWeight: 900,
//                 textDecoration: "none",
//                 textTransform: "uppercase",
//               }}
//             >
//               Open Portal Dashboard
//             </Button>
//           </Section>

//           <Hr style={{ border: "none", borderTop: "3px solid #0b0812", margin: "24px 0" }} />

//           <Heading
//             as="h2"
//             style={{
//               margin: "0 0 8px 0",
//               fontSize: "16px",
//               textTransform: "uppercase",
//               color: "#0b0812",
//             }}
//           >
//             What Happens Next
//           </Heading>
//           <Text
//             style={{
//               margin: "0 0 18px 0",
//               fontFamily: "Arial, sans-serif",
//               fontSize: "14px",
//               lineHeight: 1.5,
//               color: "#0e0b1c",
//             }}
//           >
//             Our team reviews applications after each wave closes. Watch your personal email
//             and dashboard for decision and RSVP updates.
//           </Text>

//           <Section style={{ textAlign: "center", fontFamily: "Arial, sans-serif", fontSize: "13px" }}>
//             <Link
//               href="https://aisutd.org"
//               style={{ color: "#1f6fff", fontWeight: 700, textDecoration: "underline", margin: "0 8px" }}
//             >
//               AIS UTD
//             </Link>
//             <Text style={{ display: "inline", color: "#0b0812", margin: 0 }}>•</Text>
//             <Link
//               href="https://discord.gg/JFEkPHjzEK"
//               style={{ color: "#1f6fff", fontWeight: 700, textDecoration: "underline", margin: "0 8px" }}
//             >
//               Discord
//             </Link>
//             <Text style={{ display: "inline", color: "#0b0812", margin: 0 }}>•</Text>
//             <Link
//               href="https://instagram.com/utdais"
//               style={{ color: "#1f6fff", fontWeight: 700, textDecoration: "underline", margin: "0 8px" }}
//             >
//               Instagram
//             </Link>
//           </Section>
//         </Container>
//       </Body>
//     </Html>
//   );
// }

export default () => null;