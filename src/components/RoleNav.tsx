// src/components/RoleNav.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { findUser, type UserRole } from "@/lib/auth";
import { Nav } from "./Nav";

async function NavWithRole({ aisLogo }: { aisLogo: string | null }) {
  await connection();

  let initialRole: UserRole | null = null;
  try {
    const { userId } = await auth();
    if (userId) {
      const dbUser = await findUser();
      initialRole = dbUser?.role ?? null;
    }
  } catch {
    initialRole = null;
  }

  return <Nav aisLogo={aisLogo} role={initialRole} />;
}

export function RoleNav({ aisLogo }: { aisLogo: string | null }) {
  return (
    <Suspense fallback={<header className="nav" aria-hidden="true" />}>
      <NavWithRole aisLogo={aisLogo} />
    </Suspense>
  );
}