import { auth } from "@clerk/nextjs/server";
import { findUser, handle } from "@/lib/auth";

export async function GET() {
  return handle(async () => {
    const { userId } = await auth();
    if (!userId) {
      return { authenticated: false, role: null };
    }

    const user = await findUser();
    return {
      authenticated: true,
      role: user?.role ?? null,
    };
  });
}