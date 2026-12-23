import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { db } from "../../../../../prisma/db";
import { deleteObjectFromR2 } from "@/lib/r2";
import { headObjectInR2 } from "@/lib/r2";
import {
  ALLOWED_RESUME_MIME_TYPES,
  EDITABLE_APP_STATUSES,
  RESUME_MAX_BYTES,
} from "@/lib/resume";

const ConfirmUploadSchema = z.object({
  storageKey: z.string().min(1).max(512),
  fileName: z.string().min(1).max(255),
  mimeType: z.string().min(1).max(120),
});

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(req: NextRequest, { params }: RouteContext) {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = ConfirmUploadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid confirmation payload" },
      { status: 400 }
    );
  }

  const user = await db.orm.public.User
    .where({ clerkId })
    .first();
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { id: applicationId } = await params;
  const application = await db.orm.public.HackerApplication
    .where({ id: applicationId })
    .first();

  if (!application) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }
  if (application.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!EDITABLE_APP_STATUSES.has(application.status)) {
    return NextResponse.json(
      { error: "Application can no longer be modified" },
      { status: 409 }
    );
  }

  const expectedPrefix = `resumes/${application.hackathonId}/${application.id}/${user.id}/`;
  if (!parsed.data.storageKey.startsWith(expectedPrefix)) {
    return NextResponse.json({ error: "Invalid storage key" }, { status: 400 });
  }

  const head = await headObjectInR2(parsed.data.storageKey);
  const actualSize = head?.ContentLength ?? 0;
  if (!head || actualSize <= 0) {
    return NextResponse.json(
      { error: "Uploaded file not found in storage" },
      { status: 400 }
    );
  }
  if (actualSize > RESUME_MAX_BYTES) {
    await deleteObjectFromR2(parsed.data.storageKey);
    return NextResponse.json(
      { error: "Uploaded file exceeds maximum allowed size" },
      { status: 400 }
    );
  }

  const resolvedMime = ALLOWED_RESUME_MIME_TYPES.has(parsed.data.mimeType)
    ? parsed.data.mimeType
    : head.ContentType && ALLOWED_RESUME_MIME_TYPES.has(head.ContentType)
      ? head.ContentType
      : "application/pdf";

  const previousResumeFileId = application.resumeFileId;

  const createdFile = await db.transaction(async (tx) => {
    const fileRecord = await tx.orm.public.File.create({
      uploadedById: user.id,
      fileName: parsed.data.fileName,
      mimeType: resolvedMime,
      fileSize: actualSize,
      storageKey: parsed.data.storageKey,
    });

    await tx.orm.public.HackerApplication
      .where({ id: application.id })
      .update({ resumeFileId: fileRecord.id });

    return fileRecord;
  });

  if (previousResumeFileId && previousResumeFileId !== createdFile.id) {
    const previousFile = await db.orm.public.File
      .where({ id: previousResumeFileId })
      .first();

    if (previousFile) {
      const removedFromR2 = await deleteObjectFromR2(previousFile.storageKey);
      if (removedFromR2) {
        await db.orm.public.File
          .where({ id: previousFile.id })
          .delete()
          .catch((err) =>
            console.error("Failed to remove old resume File row:", err)
          );
      }
    }
  }

  return NextResponse.json({
    success: true,
    resumeFile: {
      id: createdFile.id,
      fileName: createdFile.fileName,
      mimeType: createdFile.mimeType,
      fileSize: createdFile.fileSize,
      createdAt: createdFile.createdAt,
    },
  });
}