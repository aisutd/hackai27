import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthScreen } from "@/components/auth/AuthScreen";

export const metadata: Metadata = { title: "Sign up · HackAI 2027" };

function safeRedirect(target?: string): string {
  if (!target) return "/apply";
  const trimmed = target.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return "/apply";
  }
  return trimmed;
}

type SignUpSearchParams = Promise<{
  redirect_url?: string;
  email?: string;
  mode?: string;
}>;

async function SignUpContent({
  searchParams,
}: {
  searchParams: SignUpSearchParams;
}) {
  const { redirect_url } = await searchParams;
  const redirectUrl = safeRedirect(redirect_url);

  return <AuthScreen mode="signup" redirectUrl={redirectUrl} />;
}

export default function SignUpPage({
  searchParams,
}: {
  searchParams: SignUpSearchParams;
}) {
  return (
    <Suspense fallback={null}>
      <SignUpContent searchParams={searchParams} />
    </Suspense>
  );
}