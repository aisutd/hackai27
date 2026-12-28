import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const STAFF_ROLES = new Set(["ADMIN", "ORGANIZER"]);

function isProtectedUserPath(pathname: string): boolean {
  return (
    pathname === "/apply" ||
    pathname.startsWith("/apply/") ||
    pathname === "/profile" ||
    pathname.startsWith("/profile/")
  );
}

function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

function isAdminApiPath(pathname: string): boolean {
  return pathname === "/api/admin" || pathname.startsWith("/api/admin/");
}

export default clerkMiddleware(
  async (auth, req) => {
    const { pathname, search } = req.nextUrl;

     if (isProtectedUserPath(pathname)) {
      const { userId } = await auth();
      if (!userId) {
        const loginUrl = new URL("/login", req.url);
        loginUrl.searchParams.set("redirect_url", `${pathname}${search}`);
        return NextResponse.redirect(loginUrl);
      }
      return;
    }

    if (!isAdminPath(pathname) && !isAdminApiPath(pathname)) {
      return;
    }

    const { userId, sessionClaims } = await auth();

    if (!userId) {
      if (isAdminApiPath(pathname)) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("redirect_url", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    // Optional fast-path when role is mirrored into Clerk session claims/metadata.
    const metadata = sessionClaims?.metadata as { role?: string } | undefined;
    const role = metadata?.role;
    if (role && !STAFF_ROLES.has(role)) {
      if (isAdminApiPath(pathname)) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      return NextResponse.redirect(new URL("/", req.url));
    }
  },
  {
    frontendApiProxy: {
      enabled: true,
    },
  },
);

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for Clerk's auto-proxy path
    '/__clerk/:path*',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};