// Confirm attendance (ACCEPTED -> CONFIRMED) or DECLINED
//
// POST { status: "CONFIRMED" | "DECLINED" }
import { ApiError, handle } from "@/lib/auth";
import { respondToAcceptance } from "@/lib/applications";

export function POST(request: Request) {
  return handle(async () => {
    const body = await request.json().catch(() => {
      throw new ApiError(400, "BAD_REQUEST", "Invalid JSON body.");
    });
    return respondToAcceptance(body);
  });
}
