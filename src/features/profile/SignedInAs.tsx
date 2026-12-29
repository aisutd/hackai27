"use client";

import { SignOutButton } from "@clerk/nextjs";

/** Shows which account is active, with a way out of it. */
export function SignedInAs({ email }: { email?: string }) {
  if (!email) return null;
  return (
    <p className="profile-signed-in">
      Signed in as <b>{email}</b>{" "}
      <SignOutButton redirectUrl="/">
        <button type="button">Sign out</button>
      </SignOutButton>
    </p>
  );
}
