// Autosave partial DRAFT application
//
// PUT { user?: {...}, application?: {...} }
// Creates the draft on first save. Only the fields sent are changed (answersJson is replaced as a whole).
import { ApiError, handle } from "@/lib/auth";
import { saveDraft } from "@/lib/applications";

export function PUT(request: Request) {
  return handle(async () => {
    const body = await request.json().catch(() => {
      throw new ApiError(400, "BAD_REQUEST", "Invalid JSON body.");
    });
    return saveDraft(body);
  });
}
