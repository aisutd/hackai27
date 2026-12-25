import { Suspense } from "react";
import { connection } from "next/server";
import { buildLoginRedirect, requirePageRole } from "@/lib/page-auth";
import AdminApplicationsClient from "@/components/admin/AdminApplicationsClient";

async function GuardedApplicationsView() {
  await connection();

  await requirePageRole(["ADMIN", "ORGANIZER"], {
    loginRedirectTo: buildLoginRedirect("/admin/applications"),
    forbiddenRedirectTo: "/?error=forbidden",
  });

  return <AdminApplicationsClient />;
}

export default function AdminApplicationsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm">Loading applications...</div>}>
      <GuardedApplicationsView />
    </Suspense>
  );
}