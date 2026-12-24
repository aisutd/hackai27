"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  deleteFaqItem,
  publishFaqs,
  reorderFaqItems,
  upsertFaqItem,
} from "@/app/(staff)/admin/content/faqs/actions";

export interface FaqRow {
  id: string;
  hackathonId: string;
  question: string;
  answer: string;
  category: string | null;
  sortOrder: number;
}

interface FaqEditorClientProps {
  hackathonId: string;
  hackathonName: string;
  initialFaqs: FaqRow[];
}

export function FaqEditorClient({
  hackathonId,
  hackathonName,
  initialFaqs,
}: FaqEditorClientProps) {
  const [faqs, setFaqs] = useState<FaqRow[]>(initialFaqs);
  const [editingId, setEditingId] = useState<string | null>(
    initialFaqs[0]?.id ?? null,
  );
  const [question, setQuestion] = useState(initialFaqs[0]?.question ?? "");
  const [answer, setAnswer] = useState(initialFaqs[0]?.answer ?? "");
  const [category, setCategory] = useState(initialFaqs[0]?.category ?? "");
  const [sortOrder, setSortOrder] = useState(initialFaqs[0]?.sortOrder ?? 0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function selectFaq(item: FaqRow) {
    setEditingId(item.id);
    setQuestion(item.question);
    setAnswer(item.answer);
    setCategory(item.category ?? "");
    setSortOrder(item.sortOrder);
    setStatusMsg(null);
  }

  function startNew() {
    setEditingId(null);
    setQuestion("");
    setAnswer("");
    setCategory("");
    setSortOrder(faqs.length);
    setStatusMsg(null);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await upsertFaqItem({
          id: editingId ?? undefined,
          hackathonId,
          question,
          answer,
          category,
          sortOrder,
        });

        setFaqs((prev) => {
          const nextRow: FaqRow = {
            id: editingId ?? `temp-${Date.now()}`,
            hackathonId,
            question: question.trim(),
            answer: answer.trim(),
            category: category.trim() || null,
            sortOrder,
          };
          const withoutCurrent = editingId
            ? prev.filter((r) => r.id !== editingId)
            : prev;
          return [...withoutCurrent, nextRow].sort(
            (a, b) => a.sortOrder - b.sortOrder,
          );
        });
        setStatusMsg(editingId ? "FAQ updated." : "FAQ created.");
      } catch (err) {
        setStatusMsg(err instanceof Error ? err.message : "Save failed.");
      }
    });
  }

  function handleMove(index: number, delta: -1 | 1) {
    const target = index + delta;
    if (target < 0 || target >= faqs.length) return;

    const reordered = [...faqs];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(target, 0, moved);
    const normalized = reordered.map((item, idx) => ({
      ...item,
      sortOrder: idx,
    }));
    setFaqs(normalized);

    startTransition(async () => {
      await reorderFaqItems(
        normalized.map((item) => ({ id: item.id, sortOrder: item.sortOrder })),
      );
      setStatusMsg("Order saved.");
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteFaqItem(id);
      const remaining = faqs.filter((f) => f.id !== id);
      setFaqs(remaining);
      if (editingId === id) {
        startNew();
      }
      setStatusMsg("FAQ deleted.");
    });
  }

  function handlePublish() {
    startTransition(async () => {
      await publishFaqs();
      setStatusMsg("Published FAQs to live landing page.");
    });
  }

  return (
    <div className="space-y-6">
      <header className="panel halftone flex flex-wrap items-center justify-between gap-4 bg-[var(--deep-2)] p-6">
        <div>
          <span className="sticker sticker--pow">EVENT CMS</span>
          <h1 className="display mt-2 text-4xl text-[var(--pow)] sm:text-5xl">
            {hackathonName} · FAQs
          </h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/admin?tab=content" className="btn">
            ← Admin Content
          </Link>
          <button
            type="button"
            onClick={handlePublish}
            disabled={isPending}
            className="btn btn--primary disabled:opacity-50"
          >
            {isPending ? "Working..." : "Publish FAQs"}
          </button>
        </div>
      </header>

      {statusMsg && (
        <div className="border-3 border-[var(--ink)] bg-[var(--pow)] px-4 py-2 font-mono text-xs font-bold text-[var(--ink)] shadow-[4px_4px_0_var(--ink)]">
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="panel space-y-3 bg-[var(--deep-2)] p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="display text-2xl text-[var(--cream)]">
              Items ({faqs.length})
            </h2>
            <button
              type="button"
              onClick={startNew}
              className="btn btn--pow !px-3 !py-1.5 !text-sm"
            >
              + New FAQ
            </button>
          </div>

          <ul className="space-y-2">
            {faqs.map((item, idx) => {
              const active = item.id === editingId;
              return (
                <li
                  key={item.id}
                  className={`border-3 border-[var(--ink)] p-3 ${
                    active
                      ? "bg-[var(--paper)] text-[var(--ink)]"
                      : "bg-[var(--deep-3)] text-[var(--cream)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectFaq(item)}
                    className="w-full text-left"
                  >
                    <div className="pixel text-[10px] opacity-75">
                      #{item.sortOrder} {item.category ? `· ${item.category}` : ""}
                    </div>
                    <div className="mt-1 font-bold">{item.question}</div>
                  </button>

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      disabled={idx === 0 || isPending}
                      onClick={() => handleMove(idx, -1)}
                      className="btn !px-2.5 !py-1 !text-xs disabled:opacity-40"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      disabled={idx === faqs.length - 1 || isPending}
                      onClick={() => handleMove(idx, 1)}
                      className="btn !px-2.5 !py-1 !text-xs disabled:opacity-40"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleDelete(item.id)}
                      className="btn ml-auto !px-2.5 !py-1 !text-xs"
                      style={{ backgroundColor: "var(--verse)", color: "#fff" }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <form
          onSubmit={handleSave}
          className="panel space-y-4 bg-[var(--deep-2)] p-6 lg:col-span-7"
        >
          <h2 className="display text-3xl text-[var(--cream)]">
            {editingId ? "Edit FAQ" : "Create FAQ"}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="space-y-1 sm:col-span-2">
              <span className="pixel text-[10px] text-[var(--paper)]">CATEGORY</span>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Tracks, Logistics, Eligibility..."
                className="w-full border-3 border-[var(--ink)] bg-[var(--deep-3)] px-3 py-2 text-sm text-[var(--cream)]"
              />
            </label>

            <label className="space-y-1">
              <span className="pixel text-[10px] text-[var(--paper)]">SORT ORDER</span>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value) || 0)}
                className="w-full border-3 border-[var(--ink)] bg-[var(--deep-3)] px-3 py-2 text-sm text-[var(--cream)]"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="pixel text-[10px] text-[var(--paper)]">QUESTION</span>
            <input
              type="text"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Do I need prior AI experience?"
              className="w-full border-3 border-[var(--ink)] bg-[var(--deep-3)] px-3 py-2 text-sm text-[var(--cream)]"
            />
          </label>

          <label className="block space-y-1">
            <span className="pixel text-[10px] text-[var(--paper)]">ANSWER</span>
            <textarea
              required
              rows={7}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Write the answer shown on the hackathon FAQ accordion..."
              className="w-full border-3 border-[var(--ink)] bg-[var(--deep-3)] px-3 py-2 text-sm text-[var(--cream)]"
            />
          </label>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={isPending}
              className="btn btn--pow disabled:opacity-50"
            >
              {editingId ? "Save Changes" : "Add FAQ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}