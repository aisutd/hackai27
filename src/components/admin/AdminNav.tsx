// src/components/admin/AdminNav.tsx
import Link from "next/link";
import type { AdminSection } from "@/lib/admin-data";

interface AdminNavProps {
  active: AdminSection;
  homeHref?: string;
  counts: {
    applications: number;
    content: number;
    checkIns: number;
    members: number;
  };
}

const NAV_ITEMS: Array<{
  key: AdminSection;
  label: string;
  badgeKey: keyof AdminNavProps["counts"];
  accent: string;
}> = [
  { key: "applications", label: "Applications", badgeKey: "applications", accent: "var(--pow)" },
  { key: "content", label: "Event Content", badgeKey: "content", accent: "var(--paper)" },
  { key: "ops", label: "Ops · Check-In & Scans", badgeKey: "checkIns", accent: "var(--rift-pale)" },
  { key: "members", label: "Members", badgeKey: "members", accent: "var(--cream)" },
];

export function AdminNav({ active, homeHref = "/", counts }: AdminNavProps) {
  return (
    <nav
      aria-label="Admin sections"
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <div className="flex flex-wrap gap-3">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.key;
          return (
            <Link
              key={item.key}
              href={`/admin?tab=${item.key}`}
              aria-current={isActive ? "page" : undefined}
              className={`btn ${isActive ? "btn--primary" : ""}`}
              style={
                isActive
                  ? undefined
                  : { backgroundColor: item.accent, color: "var(--ink)" }
              }
            >
              <span>{item.label}</span>
              <span
                className="pixel border-2 border-[var(--ink)] px-2 py-0.5 text-[10px]"
                style={{
                  backgroundColor: isActive ? "#fff" : "var(--ink)",
                  color: isActive ? "var(--ink)" : "#fff",
                }}
              >
                {counts[item.badgeKey]}
              </span>
            </Link>
          );
        })}
      </div>

      <Link
        href={homeHref}
        className="btn"
        style={{ backgroundColor: "var(--verse)", color: "#fff" }}
      >
        <span aria-hidden="true">←</span>
        <span>Exit to Site</span>
      </Link>
    </nav>
  );
}