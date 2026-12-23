import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "../../../../../prisma/db";
import { deleteObjectFromR2 } from "@/lib/r2";
import { EDITABLE_APP_STATUSES } from "@/lib/resume";

export async function DELETE(req: NextRequest) {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const applicationId = req.nextUrl.searchParams.get("applicationId");
  if (!applicationId) {
    return NextResponse.json(
      { error: "Missing applicationId query parameter" },
      { status: 400 }
    );
  }

  const user = await db.orm.public.User.where({ clerkId }).first();
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const application = await db.orm.public.HackerApplication
    .where({ id: applicationId })
    .first();

  if (!application) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }

  const isOwner = application.userId === user.id;
  const isAdmin = user.role === "ADMIN";
  if (!isOwner && !isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!isAdmin && !EDITABLE_APP_STATUSES.has(application.status)) {
    return NextResponse.json(
      { error: "Application can no longer be modified" },
      { status: 409 }
    );
  }

  if (!application.resumeFileId) {
    return NextResponse.json({ success: true, removed: false });
  }

  const targetFile = await db.orm.public.File
    .where({ id: application.resumeFileId })
    .first();

  await db.orm.public.HackerApplication
    .where({ id: application.id })
    .update({ resumeFileId: null });

  if (targetFile) {
    const removedFromR2 = await deleteObjectFromR2(targetFile.storageKey);
    if (removedFromR2) {
      await db.orm.public.File
        .where({ id: targetFile.id })
        .delete()
        .catch((err) => console.error("Failed to delete File row:", err));
    }
  }

  return NextResponse.json({ success: true, removed: true });
}