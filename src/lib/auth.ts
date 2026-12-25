// Clerk session check + syncClerkUserToDb() + role guards
import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "../../prisma/db";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fields?: Record<string, string>,
  ) {
    super(message);
  }
}

function isResponseLike(value: unknown): value is Response {
  if (value instanceof Response) return true;
  if (!value || typeof value !== "object") return false;
  const candidate = value as { status?: unknown; headers?: unknown; body?: unknown };
  return (
    typeof candidate.status === "number" &&
    typeof candidate.headers === "object" &&
    candidate.headers !== null &&
    "body" in candidate
  );
}

/** Runs a route handler body, turning a thrown ApiError into a JSON error response. */
export async function handle(fn: () => Promise<unknown>): Promise<Response> {
  try {
    const result = await fn();
    if (isResponseLike(result)) return result;
    return Response.json(result, { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    if (err instanceof ApiError) {
      return Response.json(
        { error: { code: err.code, message: err.message, fields: err.fields } },
        { status: err.status },
      );
    }
    if (err && typeof err === "object" && "digest" in err) throw err;
    console.error(err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Something went wrong." } },
      { status: 500 },
    );
  }
}

async function requireClerkId(): Promise<string> {
  const { userId } = await auth();
  if (!userId) throw new ApiError(401, "UNAUTHENTICATED", "Sign in to continue.");
  return userId;
}

/** Creates the User row for the signed-in Clerk user. Email comes from Clerk, never from the client. */
export async function syncClerkUserToDb(clerkId: string) {
  const clerkUser = await currentUser();
  const primary = clerkUser?.primaryEmailAddress;
  if (!clerkUser || !primary || primary.verification?.status !== "verified") {
    throw new ApiError(403, "EMAIL_NOT_VERIFIED", "Verify your email address to continue.");
  }

  const email = primary.emailAddress.toLowerCase();
  const sameEmail = await db.orm.public.User.where({ email }).first();
  if (sameEmail && sameEmail.clerkId !== clerkId) {
    throw new ApiError(409, "EMAIL_IN_USE", "That email is already linked to another account.");
  }

  return db.orm.public.User.upsert({
    create: {
      clerkId,
      email,
      firstName: clerkUser.firstName ?? "",
      lastName: clerkUser.lastName ?? "",
    },
    update: {},
    conflictOn: { clerkId },
  });
}

/** The signed-in user's User row, created on first use. */
export async function requireUser() {
  const clerkId = await requireClerkId();
  
  return (await db.orm.public.User.where({ clerkId }).first()) ?? syncClerkUserToDb(clerkId);
}

/** Like requireUser, but for reads: returns null instead of creating a row. */
export async function findUser() {
  const clerkId = await requireClerkId();
  return db.orm.public.User.where({ clerkId }).first();
}

export type UserRole = "HACKER" | "VOLUNTEER" | "ORGANIZER" | "ADMIN";

export async function requireRole(allowed: ReadonlyArray<UserRole>) {
  const user = await requireUser();
  if (!allowed.includes(user.role)) {
    throw new ApiError(403, "FORBIDDEN", "You do not have permission for this action.");
  }
  return user;
}