// src/components/admin/AdminOverviewCards.tsx
interface AdminOverviewCardsProps {
  totalApps: number;
  confirmedOrCheckedIn: number;
  checkInCount: number;
  scanCount: number;
  memberCount: number;
}

export function AdminOverviewCards({
  totalApps,
  confirmedOrCheckedIn,
  checkInCount,
  scanCount,
  memberCount,
}: AdminOverviewCardsProps) {
  const cards = [
    { label: "APPLICATIONS", value: totalApps, bg: "var(--paper)" },
    { label: "CONFIRMED / IN", value: confirmedOrCheckedIn, bg: "var(--pow)" },
    { label: "CHECK-INS", value: checkInCount, bg: "var(--rift-pale)" },
    { label: "ITEM SCANS", value: scanCount, bg: "var(--cream)" },
    { label: "PORTAL ACCOUNTS", value: memberCount, bg: "#fff" },
  ];

  return (
    <section
      aria-label="Event summary"
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
    >
      {cards.map((card) => (
        <div
          key={card.label}
          className="panel p-4 halftone"
          style={{ backgroundColor: card.bg, color: "var(--ink)" }}
        >
          <p className="pixel text-[10px] tracking-wider opacity-80">{card.label}</p>
          <p className="display text-4xl sm:text-5xl mt-1">{card.value}</p>
        </div>
      ))}
    </section>
  );
}