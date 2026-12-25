import { Suspense } from "react";
import type { ReactNode } from "react";
import { requirePageRole, buildLoginRedirect } from "@/lib/page-auth";

async function GuardedContentView(): Promise<ReactNode> {
  await requirePageRole(["ADMIN", "ORGANIZER"], {
    loginRedirectTo: buildLoginRedirect("/admin/content"),
    forbiddenRedirectTo: "/?error=forbidden",
    // useNotFound: true,
  });

  return (
    <main className="p-8">
      <h1 className="text-xl font-semibold">Content Management</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Content tools are not set up yet.
      </p>
    </main>
  );
}

export default function ContentPage(): ReactNode {
  return (
    <Suspense fallback={<div className="p-8 text-sm">Loading content...</div>}>
      <GuardedContentView />
    </Suspense>
  );
}