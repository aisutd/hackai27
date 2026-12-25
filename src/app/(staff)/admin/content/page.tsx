import { requirePageRole, buildLoginRedirect } from "@/lib/page-auth";

export default async function ContentPage() {
    await requirePageRole(["ADMIN", "ORGANIZER"], {
        loginRedirectTo: buildLoginRedirect("/admin/content"),
        forbiddenRedirectTo: "/?error=forbidden",
        // useNotFound: true, // optional: return 404 instead of redirecting
    });
    return {}
}
