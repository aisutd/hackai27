import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "../../../../../prisma/db";
import { getDownloadUrl } from "@/lib/r2";
import { canViewResume, DOWNLOAD_URL_TTL_SECONDS } from "@/lib/resume";

export async function GET(req: NextRequest) {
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

  if (
    !canViewResume({
      userId: user.id,
      userRole: user.role,
      applicantId: application.userId,
    })
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!application.resumeFileId) {
    return NextResponse.json({ error: "No resume attached" }, { status: 404 });
  }

  const resumeFile = await db.orm.public.File
    .where({ id: application.resumeFileId })
    .first();

  if (!resumeFile) {
    return NextResponse.json({ error: "Resume file not found" }, { status: 404 });
  }

  const signedUrl = await getDownloadUrl(
    resumeFile.storageKey,
    DOWNLOAD_URL_TTL_SECONDS,
    resumeFile.fileName
  );
  if (!signedUrl) {
    return NextResponse.json(
      { error: "Failed to generate download URL" },
      { status: 500 }
    );
  }

  if (req.nextUrl.searchParams.get("format") === "json") {
    return NextResponse.json({
      url: signedUrl,
      fileName: resumeFile.fileName,
      mimeType: resumeFile.mimeType,
      fileSize: resumeFile.fileSize,
      expiresIn: DOWNLOAD_URL_TTL_SECONDS,
    });
  }

  return NextResponse.redirect(signedUrl);
}