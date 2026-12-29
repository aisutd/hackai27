// creating application submission
// validate, set submittedAt, submissionWave, and mark SUBMITTED
//
// POST { user?: {...}, application?: {...} }, as JSON or as the `application` field of a FormData.
// Fields sent are merged over the saved draft. The resume is uploaded separately
// (/api/files/upload-url) and referenced here as application.resumeFileId.
import { ApiError, handle } from "@/lib/auth";
import { submitApplication } from "@/lib/applications";

async function readBody(request: Request): Promise<unknown> {
  const bad = new ApiError(400, "BAD_REQUEST", "Invalid request body.");

  if (request.headers.get("content-type")?.startsWith("multipart/form-data")) {
    const form = await request.formData().catch(() => {
      throw bad;
    });
    if (form.get("resume")) {
      // Refuse rather than accept the application and silently drop the file.
      throw new ApiError(400, "RESUME_NOT_UPLOADED", "Upload the resume first and send application.resumeFileId.");
    }
    const json = form.get("application");
    if (typeof json !== "string") throw bad;
    try {
      return JSON.parse(json);
    } catch {
      throw bad;
    }
  }

  return request.json().catch(() => {
    throw bad;
  });
}

export function POST(request: Request) {
  return handle(async () => submitApplication(await readBody(request)));
}
