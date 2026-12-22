// Current user's application + status + QR token
//
// GET -> { user, application }, both null if they haven't started one.
// qrToken is null until the application is submitted.
import { handle } from "@/lib/auth";
import { getMyApplication } from "@/lib/applications";

export function GET() {
  return handle(getMyApplication);
}
