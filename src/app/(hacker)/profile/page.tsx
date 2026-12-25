import type { Metadata } from "next";
import ResponsivePage from "@/features/profile/ResponsivePage";
import { RequireSignIn } from "@/components/auth/RequireSignIn";

export const metadata: Metadata = { title: "Profile · HackAI 2027" };

export default function ProfilePage() {
  return (
    <RequireSignIn returnBackUrl="/profile">
      <ResponsivePage />
    </RequireSignIn>
  );
}
