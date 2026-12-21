import { Metadata } from "next";
import { AuthScreen } from "@/components/auth/AuthScreen";

export const metadata: Metadata = { title: "Log in · HackAI 2027" };

export default function SignInPage() {
  return <AuthScreen mode="login" />;
}