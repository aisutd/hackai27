"use server";

import { revalidatePath } from "next/cache";
import { db } from "../../../../../../prisma/db";
import { requireRole } from "@/lib/auth"; // adjust path to match your auth helper

const FAQ_MANAGER_ROLES = ["ADMIN", "ORGANIZER"] as const;

export interface FaqInput {
  id?: string;
  hackathonId: string;
  question: string;
  answer: string;
  category?: string | null;
  sortOrder: number;
}

export async function upsertFaqItem(input: FaqInput) {
  await requireRole(FAQ_MANAGER_ROLES);
  const orm = db.orm.public;
  const question = input.question.trim();
  const answer = input.answer.trim();
  const category = input.category?.trim() ? input.category.trim() : null;

  if (!question || !answer) {
    throw new Error("Question and answer are required.");
  }

  if (input.id) {
    await orm.FaqItem
      .where((f) => f.id.eq(input.id!))
      .update({
        question,
        answer,
        category,
        sortOrder: input.sortOrder,
        updatedAt: new Date(),
      });
  } else {
    await orm.FaqItem.create({
      hackathonId: input.hackathonId,
      question,
      answer,
      category,
      sortOrder: input.sortOrder,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  revalidatePath("/admin");
  revalidatePath("/admin/content/faq");
}

export async function deleteFaqItem(id: string) {
  const orm = db.orm.public;
  await orm.FaqItem.where((f) => f.id.eq(id)).delete();

  revalidatePath("/admin");
  revalidatePath("/admin/content/faq");
}

export async function reorderFaqItems(
  updates: Array<{ id: string; sortOrder: number }>,
) {
  const orm = db.orm.public;

  for (const row of updates) {
    await orm.FaqItem
      .where((f) => f.id.eq(row.id))
      .update({ sortOrder: row.sortOrder, updatedAt: new Date() });
  }

  revalidatePath("/admin");
  revalidatePath("/admin/content/faq");
}

export async function publishFaqs() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/content/faq");
}