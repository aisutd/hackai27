// src/components/admin/EventContentSection.tsx
import Link from "next/link";

interface EventContentSectionProps {
  faqsCount: number;
  tracksCount: number;
  sponsorsCount: number;
  scheduleCount: number;
  sponsors: Array<{ id: string; name: string; tier: string }>;
  scheduleItems: Array<{ id: string; title: string; location: string | null; startTime: Date }>;
}

export function EventContentSection({
  faqsCount,
  tracksCount,
  sponsorsCount,
  scheduleCount,
  sponsors,
  scheduleItems,
}: EventContentSectionProps) {
  const modules = [
    { title: "FAQs", count: faqsCount, href: "/admin/content/faqs", bg: "var(--paper)" },
    { title: "Tracks", count: tracksCount, href: "/admin/content/tracks", bg: "var(--cream)" },
    { title: "Sponsors", count: sponsorsCount, href: "/admin/content/sponsors", bg: "var(--pow)" },
    { title: "Schedule", count: scheduleCount, href: "/admin/content/schedule", bg: "var(--rift-pale)" },
  ];

  return (
    <section className="panel p-6 space-y-6" style={{ backgroundColor: "var(--deep-2)" }}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="sticker">LANDING & CMS</span>
          <h2 className="display text-3xl sm:text-4xl mt-2" style={{ color: "var(--cream)" }}>
            Event Content
          </h2>
        </div>
        <Link href="/admin/content/keynote" className="btn">
          Keynote & Form Schema
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {modules.map((mod) => (
          <Link
            key={mod.title}
            href={mod.href}
            className="panel p-4 block transition-transform hover:-translate-y-1"
            style={{ backgroundColor: mod.bg, color: "var(--ink)" }}
          >
            <p className="pixel text-[10px]">{mod.title.toUpperCase()}</p>
            <p className="display text-4xl mt-1">{mod.count} items</p>
            <span className="inline-block mt-3 font-bold underline">Manage →</span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border-3 border-[var(--ink)] p-4" style={{ backgroundColor: "var(--deep-3)" }}>
          <h3 className="display text-2xl mb-3" style={{ color: "var(--pow)" }}>
            Upcoming Schedule
          </h3>
          <ul className="space-y-2 text-sm">
            {scheduleItems.slice(0, 6).map((item) => (
              <li key={item.id} className="flex justify-between gap-3 border-b border-white/10 pb-2">
                <span className="font-bold">{item.title}</span>
                <span className="opacity-75 shrink-0">{item.location ?? "TBD"}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-3 border-[var(--ink)] p-4" style={{ backgroundColor: "var(--deep-3)" }}>
          <h3 className="display text-2xl mb-3" style={{ color: "var(--rift-pale)" }}>
            Sponsors by Tier
          </h3>
          <ul className="space-y-2 text-sm">
            {sponsors.slice(0, 6).map((sponsor) => (
              <li key={sponsor.id} className="flex justify-between gap-3 border-b border-white/10 pb-2">
                <span className="font-bold">{sponsor.name}</span>
                <span className="pixel text-[10px]">{sponsor.tier}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}