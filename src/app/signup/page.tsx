import type { Metadata } from "next";
import { AuthScreen } from "@/components/auth/AuthScreen";

export const metadata: Metadata = { title: "Sign up · HackAI 2027" };

export default function SignupPage() {
  return <AuthScreen mode="signup" />;
}
