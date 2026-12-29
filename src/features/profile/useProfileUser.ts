"use client";

import { useUser } from "@clerk/nextjs";

const EMPTY = "Not provided";

/** The signed-in Clerk user, shaped for the profile's read-only fields. */
export function useProfileUser() {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  const isUtd = !!email && /@([\w-]+\.)*utdallas\.edu$/i.test(email);

  return {
    email,
    firstName: user?.firstName || EMPTY,
    lastName: user?.lastName || EMPTY,
    personalEmail: email && !isUtd ? email : EMPTY,
    utdEmail: email && isUtd ? email : EMPTY,
  };
}
