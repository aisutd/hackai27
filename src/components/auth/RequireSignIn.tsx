import { Suspense, type ReactNode } from "react";
import { auth } from "@clerk/nextjs/server";

async function Gate({
  children,
  returnBackUrl = "/apply",
}: {
  children: ReactNode;
  returnBackUrl?: string;
}) {
  const { isAuthenticated, redirectToSignIn } = await auth();
  if (!isAuthenticated) {
    return redirectToSignIn({ returnBackUrl });
  }
  return children;
}

export function RequireSignIn({
  children,
  returnBackUrl = "/apply",
}: {
  children: ReactNode;
  returnBackUrl?: string;
}) {
  return (
    <Suspense fallback={null}>
      <Gate returnBackUrl={returnBackUrl}>{children}</Gate>
    </Suspense>
  );
}