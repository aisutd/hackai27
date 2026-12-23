import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { db } from "../../../../../prisma/db";
import { getUploadUrl } from "@/lib/r2";
import {
  ALLOWED_RESUME_MIME_TYPES,
  buildResumeStorageKey,
  EDITABLE_APP_STATUSES,
  RESUME_MAX_BYTES,
  UPLOAD_URL_TTL_SECONDS,
} from "@/lib/resume";

const RequestUploadSchema = z.object({
  fileName: z.string().min(1).max(255),
  mimeType: z.string().min(1).max(120),
  fileSize: z.number().int().positive().max(RESUME_MAX_BYTES),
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
  const parsed = RequestUploadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid resume metadata", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { fileName, mimeType, fileSize } = parsed.data;
  if (!ALLOWED_RESUME_MIME_TYPES.has(mimeType)) {
    return NextResponse.json(
      { error: "Unsupported file type. Upload a PDF, DOC, or DOCX." },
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

  const storageKey = buildResumeStorageKey({
    hackathonId: application.hackathonId,
    applicationId: application.id,
    userId: user.id,
    fileName,
  });

  const uploadUrl = await getUploadUrl(
    storageKey,
    mimeType,
    UPLOAD_URL_TTL_SECONDS
  );
  if (!uploadUrl) {
    return NextResponse.json(
      { error: "Failed to initialize upload URL" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    uploadUrl,
    storageKey,
    expiresIn: UPLOAD_URL_TTL_SECONDS,
    maxBytes: RESUME_MAX_BYTES,
  });
}