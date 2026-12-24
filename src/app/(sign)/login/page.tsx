import type { Metadata } from "next";
import { AuthScreen } from "@/components/auth/AuthScreen";

export const metadata: Metadata = { title: "Log in · HackAI 2027" };

function safeRedirect(target?: string): string {
  if (!target || !target.startsWith("/") || target.startsWith("//")) {
    return "/apply";
  }
  return target;
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect_url?: string }>;
}) {
  const { redirect_url } = await searchParams;
  const redirectUrl = safeRedirect(redirect_url);

  return <AuthScreen mode="login" redirectUrl={redirectUrl} />;
}