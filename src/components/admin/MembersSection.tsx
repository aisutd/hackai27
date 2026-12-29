// src/components/admin/MembersSection.tsx
interface MemberRow {
  id: string;
  email: string;
  utdEmail: string | null;
  utdNetId: string | null;
  firstName: string;
  lastName: string;
  discordTag: string | null;
  role: string;
  _count?: {
    applications?: number;
    reviews?: number;
    checkInsHandled?: number;
    itemScansHandled?: number;
  };
}

export function MembersSection({ members }: { members: MemberRow[] }) {
  return (
    <section className="panel p-6" style={{ backgroundColor: "var(--deep-2)" }}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <span className="sticker">DIRECTORY</span>
          <h2 className="display text-3xl sm:text-4xl mt-2" style={{ color: "var(--cream)" }}>
            Portal Members ({members.length})
          </h2>
        </div>
      </div>

      <div className="overflow-x-auto border-3 border-[var(--ink)]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="pixel text-[10px]" style={{ backgroundColor: "var(--cream)", color: "var(--ink)" }}>
              <th className="p-3 border-b-3 border-[var(--ink)]">Member</th>
              <th className="p-3 border-b-3 border-[var(--ink)]">Role</th>
              <th className="p-3 border-b-3 border-[var(--ink)]">UTD ID / Email</th>
              <th className="p-3 border-b-3 border-[var(--ink)]">Discord</th>
              <th className="p-3 border-b-3 border-[var(--ink)]">Apps</th>
              <th className="p-3 border-b-3 border-[var(--ink)]">Ops Activity</th>
            </tr>
          </thead>
          <tbody>
            {members.map((user) => (
              <tr key={user.id} className="border-b border-white/15 text-sm">
                <td className="p-3">
                  <div className="font-bold" style={{ color: "var(--cream)" }}>
                    {user.firstName} {user.lastName}
                  </div>
                  <div className="text-xs opacity-75">{user.email}</div>
                </td>
                <td className="p-3">
                  <span className="pixel text-[10px] px-2 py-1 border-2 border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)]">
                    {user.role}
                  </span>
                </td>
                <td className="p-3 text-xs">
                  {user.utdNetId ?? "—"}
                  {user.utdEmail ? ` · ${user.utdEmail}` : ""}
                </td>
                <td className="p-3">{user.discordTag ?? "—"}</td>
                <td className="p-3">{user._count?.applications ?? 0}</td>
                <td className="p-3 text-xs">
                  {user._count?.checkInsHandled ?? 0} check-ins · {user._count?.itemScansHandled ?? 0} scans ·{" "}
                  {user._count?.reviews ?? 0} reviews
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}