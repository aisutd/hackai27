import { Webhook } from "svix";
import { headers } from "next/headers";
import type { WebhookEvent } from "@clerk/nextjs/server";
import { db } from "../../../../../prisma/db";

function getPrimaryEmail(data: {
  email_addresses?: Array<{ id: string; email_address: string }>;
  primary_email_address_id?: string | null;
}) {
  const list = data.email_addresses ?? [];
  return (
    list.find((e) => e.id === data.primary_email_address_id)?.email_address ??
    list[0]?.email_address
  );
}

export async function POST(req: Request) {
  const headerPayload = await headers();
  const svixId = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return new Response("Missing svix headers", { status: 400 });
  }

  const body = await req.text();
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return new Response("Missing CLERK_WEBHOOK_SECRET", { status: 500 });
  }
  
    try {
        new Webhook(webhookSecret).verify(body, {
        "svix-id": svixId,
        "svix-timestamp": svixTimestamp,
        "svix-signature": svixSignature,
    });
    } catch {
    return new Response("Invalid signature", { status: 400 });
    }

    const evt = JSON.parse(body) as WebhookEvent;

  if (evt.type === "user.created" || evt.type === "user.updated") {
    const rawEmail = getPrimaryEmail(evt.data);
    const email = rawEmail?.trim().toLowerCase() ?? "";
    if (!email) {
      return new Response("User has no email address", { status: 400 });
    }

    const firstName = evt.data.first_name?.trim() || "";
    const lastName = evt.data.last_name?.trim() || "";
    const phoneNumber = evt.data.phone_numbers?.[0]?.phone_number ?? null;

    try {
      // Verify exact OrmClient API via TS autocomplete / existing repo queries:
      await db.orm.public.User.upsert({
        conflictOn: { clerkId: evt.data.id },
        create: {
          clerkId: evt.data.id,
          email,
          firstName,
          lastName,
          phoneNumber,
          role: "HACKER",
        },
        update: {
          email,
          firstName,
          lastName,
          phoneNumber,
        },
      });
    } catch (err) {
      console.error("DB user upsert failed:", err);
      return new Response("Database error", { status: 500 });
    }
  }

  if (evt.type === "user.deleted" && evt.data.id) {
  try {
    // Check autocomplete on the collection your repo uses (`db.orm.user` or `db.orm.public.User`)
    // for the exact filter/predicate and terminal delete signature.
    const existing = await db.orm.public.User
      .where({ clerkId: evt.data.id })
      .first();

    if (existing) {
      await db.orm.public.User.where({ clerkId: existing.clerkId }).deleteAll();
    }
  } catch (err) {
    console.error("DB user delete failed:", err);
    return new Response("Database error", { status: 500 });
  }
}

  return new Response("", { status: 200 });
}