// lib/page-auth.ts (adjust import paths to match your project)
import { notFound, redirect } from "next/navigation";
import { ApiError, findUser, requireRole, type UserRole } from "@/lib/auth";

export interface PageRoleGuardOptions {
  /** Where to send signed-out users. Defaults to `/login`. */
  loginRedirectTo?: string;
  /** Where to send signed-in users without permission. Ignored if `useNotFound` is true. */
  forbiddenRedirectTo?: string;
  /** Return 404 instead of redirecting unauthorized users. */
  useNotFound?: boolean;
  /**
   * Set to `true` only if a page intentionally needs `syncClerkUserToDb()`
   * to create a missing DB row on GET. Defaults to `false` (read-only).
   */
  syncMissingUser?: boolean;
}

function handleGuardError(err: unknown, options: PageRoleGuardOptions): never {
  if (err instanceof ApiError) {
    if (err.status === 401) {
      const target = options.loginRedirectTo ?? "/login";
      redirect(target);
    }
    if (err.status === 403) {
      if (options.useNotFound) notFound();
      redirect(options.forbiddenRedirectTo ?? "/?error=forbidden");
    }
  }
  throw err;
}

/**
 * Page-level role guard for Server Components (`page.tsx`).
 * Uses `findUser()` by default so GET requests do not mutate the DB.
 */
export async function requirePageRole(
  allowed: ReadonlyArray<UserRole>,
  options: PageRoleGuardOptions = {},
) {
  try {
    if (options.syncMissingUser) {
      return await requireRole(allowed);
    }

    const user = await findUser();
    if (!user) {
      throw new ApiError(401, "UNAUTHENTICATED", "Sign in to continue.");
    }
    if (!allowed.includes(user.role)) {
      throw new ApiError(403, "FORBIDDEN", "You do not have permission for this action.");
    }
    return user;
  } catch (err) {
    handleGuardError(err, options);
  }
}

export function buildLoginRedirect(pathnameWithSearch: string): string {
  return `/login?redirect_url=${encodeURIComponent(pathnameWithSearch)}`;
}