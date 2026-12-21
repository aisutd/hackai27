import { Suspense, type ReactNode } from "react";
import { auth } from "@clerk/nextjs/server";

async function Gate({ children }: { children: ReactNode }) {
  // Sends signed-out visitors to NEXT_PUBLIC_CLERK_SIGN_IN_URL, then back here.
  const { isAuthenticated, redirectToSignIn } = await auth();
  if (!isAuthenticated) return redirectToSignIn();
  return children;
}

/**
 * Renders children only for signed-in users.
 * auth() reads the request, so cacheComponents requires the Suspense boundary.
 */
export function RequireSignIn({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}
