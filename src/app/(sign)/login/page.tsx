import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { AuthScreen } from "@/components/auth/AuthScreen";

export const metadata: Metadata = { title: "Log in · HackAI 2027" };

function safeRedirectTarget(raw: string | null | undefined, fallback = "/"): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
  }
  return trimmed;
}

type LogInSearchParams = Promise<{
  redirect_url?: string;
  email?: string;
  mode?: string;
}>;

async function LoginContent({
  searchParams,
}: {
  searchParams: LogInSearchParams;
}) {
  const [{ redirect_url }, { isAuthenticated }] = await Promise.all([
    searchParams,
    auth(),
  ]);
  const redirectUrl = safeRedirectTarget(redirect_url, "/");

  if (isAuthenticated) {
    redirect(redirectUrl);
  }

  return <AuthScreen mode="login" redirectUrl={redirectUrl} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: LogInSearchParams;
}) {
  return (
    <Suspense fallback={null}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}