// src/components/admin/OpsSection.tsx
import Link from "next/link";

interface OpsSectionProps {
  walkInEnabled: boolean;
  nextWalkInNumber: number;
  items: Array<{ id: string; name: string; category: string; isActive: boolean; _count: { scans: number } }>;
  queueEntries: Array<{
    id: string;
    queueNumber: number;
    status: string;
    application: { user: { firstName: string; lastName: string; utdNetId: string | null } };
  }>;
  recentCheckIns: Array<{
    id: string;
    method: string;
    isWalkIn: boolean;
    checkedInAt: Date;
    application: { user: { firstName: string; lastName: string } };
  }>;
  recentScans: Array<{
    id: string;
    scannedAt: Date;
    overrideGroup: boolean;
    item: { name: string; category: string };
    application: { user: { firstName: string; lastName: string } };
  }>;
}

export function OpsSection({
  walkInEnabled,
  nextWalkInNumber,
  items,
  queueEntries,
  recentCheckIns,
  recentScans,
}: OpsSectionProps) {
  return (
    <section className="space-y-6">
      <div className="panel p-6" style={{ backgroundColor: "var(--deep-2)" }}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <span className="sticker sticker--pow">LIVE FLOOR OPS</span>
            <h2 className="display text-3xl sm:text-4xl mt-2" style={{ color: "var(--cream)" }}>
              Check-In, Walk-In Queue & Item Scans
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/ops/checkin" className="btn btn--primary">
              Launch QR Check-In
            </Link>
            <Link href="/admin/ops/scanner" className="btn btn--pow">
              Launch Meal / Swag Scanner
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="panel p-4" style={{ backgroundColor: "var(--cream)", color: "var(--ink)" }}>
            <p className="pixel text-[10px]">WALK-IN QUEUE</p>
            <p className="display text-3xl mt-1">{walkInEnabled ? "ENABLED" : "PAUSED"}</p>
            <p className="text-xs mt-1">Next ticket: #{nextWalkInNumber}</p>
          </div>

          <div className="panel p-4" style={{ backgroundColor: "var(--paper)", color: "var(--ink)" }}>
            <p className="pixel text-[10px]">ACTIVE ITEMS</p>
            <p className="display text-3xl mt-1">
              {items.filter((i) => i.isActive).length} / {items.length}
            </p>
            <p className="text-xs mt-1">Meals, drinks, snacks & swag</p>
          </div>

          <div className="panel p-4" style={{ backgroundColor: "var(--rift-pale)", color: "var(--ink)" }}>
            <p className="pixel text-[10px]">QUEUE WAITING</p>
            <p className="display text-3xl mt-1">
              {queueEntries.filter((q) => q.status === "WAITING").length}
            </p>
            <p className="text-xs mt-1">Application required for walk-ins</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border-3 border-[var(--ink)] p-4" style={{ backgroundColor: "var(--deep-3)" }}>
            <h3 className="display text-2xl mb-3" style={{ color: "var(--pow)" }}>
              Recent Check-Ins
            </h3>
            <ul className="space-y-2 text-sm">
              {recentCheckIns.slice(0, 8).map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <span>
                    <strong>
                      {c.application.user.firstName} {c.application.user.lastName}
                    </strong>{" "}
                    {c.isWalkIn ? "(Walk-In)" : ""}
                  </span>
                  <span className="pixel text-[10px]">{c.method}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-3 border-[var(--ink)] p-4" style={{ backgroundColor: "var(--deep-3)" }}>
            <h3 className="display text-2xl mb-3" style={{ color: "var(--rift-pale)" }}>
              Recent Item Scans
            </h3>
            <ul className="space-y-2 text-sm">
              {recentScans.slice(0, 8).map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <span>
                    <strong>{s.item.name}</strong> → {s.application.user.firstName}{" "}
                    {s.application.user.lastName}
                  </span>
                  <span className="pixel text-[10px]">
                    {s.overrideGroup ? "OVERRIDE" : s.item.category}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}