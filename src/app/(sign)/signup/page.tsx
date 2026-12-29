import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { AuthScreen } from "@/components/auth/AuthScreen";

export const metadata: Metadata = { title: "Sign up · HackAI 2027" };

function safeRedirectTarget(raw: string | null | undefined, fallback = "/"): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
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
  const [{ redirect_url }, { isAuthenticated }] = await Promise.all([
    searchParams,
    auth(),
  ]);
  const redirectUrl = safeRedirectTarget(redirect_url, "/");

  if (isAuthenticated) {
    redirect(redirectUrl);
  }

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