import type { Metadata } from "next";
import ResponsivePage from "@/features/profile/ResponsivePage";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = { title: "Profile · HackAI 2027" };

export default function ProfilePage() {
  return (
    <SiteShell>
      <ResponsivePage />
    </SiteShell>
  );
}
