import type { Metadata } from "next";
import { ApplicationBook } from "@/components/apply/ApplicationBook";
import { RequireSignIn } from "@/components/auth/RequireSignIn";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Apply · HackAI 2027",
  description: "The HackAI 2027 application. Help hack the multiverse!",
};

// Hacker application form. Submission goes to APPLY_LINKS.submit (src/data/application.ts).
export default function ApplyPage() {
  return (
    <SiteShell>
      <div className="ap-shell">
        <RequireSignIn returnBackUrl="/apply">
          <ApplicationBook />
        </RequireSignIn>
      </div>
    </SiteShell>
  );
}