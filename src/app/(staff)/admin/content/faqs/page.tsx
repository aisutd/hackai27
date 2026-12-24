import { Suspense } from "react";
import { db } from "../../../../../../prisma/db";
import { FaqEditorClient, type FaqRow } from "@/components/admin/FaqEditorClient";

interface FaqPageProps {
  searchParams: Promise<{ event?: string }>;
}

async function FaqPageContent({ searchParams }: FaqPageProps) {
  const { event } = await searchParams;
  const orm = db.orm.public;

  const hackathon = event
    ? await orm.Hackathon.where((h) => h.slug.eq(event)).first()
    : await orm.Hackathon.orderBy((h) => h.startTime.desc()).first();

  if (!hackathon) {
    return (
      <div className="panel bg-[var(--deep-2)] p-8 text-[var(--cream)]">
        No hackathon record found.
      </div>
    );
  }

  const rows = await orm.FaqItem
    .where((f) => f.hackathonId.eq(hackathon.id))
    .orderBy((f) => f.sortOrder.asc())
    .all();

  return (
    <FaqEditorClient
      hackathonId={hackathon.id}
      hackathonName={hackathon.name}
      initialFaqs={rows as unknown as FaqRow[]}
    />
  );
}

export default function FaqPage({ searchParams }: FaqPageProps) {
  return (
    <div className="site min-h-screen bg-[var(--deep)] px-[var(--pad-x)] py-8">
      <main className="site-main mx-auto max-w-7xl">
        <Suspense
          fallback={
            <div className="panel bg-[var(--deep-2)] p-8 text-[var(--cream)]">
              Loading FAQ editor...
            </div>
          }
        >
          <FaqPageContent searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}