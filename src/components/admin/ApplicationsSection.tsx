import Link from "next/link";

interface ApplicationsSectionProps {
  total: number;
  confirmedOrCheckedIn: number;
  recentRows: Array<{
    id: string;
    status: string;
    submissionWave: string | null;
    user: { firstName: string; lastName: string; email: string; utdNetId: string | null };
    reviews: Array<{ score: number | null }>;
  }>;
}

export function ApplicationsSection({
  total,
  confirmedOrCheckedIn,
  recentRows,
}: ApplicationsSectionProps) {
  return (
    <section className="panel space-y-5 bg-[var(--deep-2)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="sticker sticker--pow">REVIEW WORKSPACE</span>
          <h2 className="display mt-2 text-3xl text-[var(--cream)] sm:text-4xl">
            Applications ({total})
          </h2>
          <p className="mt-1 text-sm text-[var(--paper)]">
            {confirmedOrCheckedIn} confirmed or checked in · Full filtering, reviews, and drawer live
            on the dedicated page.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/admin/applications" className="btn btn--primary">
            Open Applications Console
          </Link>
          <Link href="/admin/applications?duplicatesOnly=1" className="btn">
            Duplicates
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto border-3 border-[var(--ink)]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="pixel bg-[var(--paper)] text-[10px] text-[var(--ink)]">
              <th className="border-b-3 border-[var(--ink)] p-3">Applicant</th>
              <th className="border-b-3 border-[var(--ink)] p-3">Status</th>
              <th className="border-b-3 border-[var(--ink)] p-3">Wave</th>
              <th className="border-b-3 border-[var(--ink)] p-3">Reviews</th>
            </tr>
          </thead>
          <tbody>
            {recentRows.map((app) => (
              <tr key={app.id} className="border-b border-white/15">
                <td className="p-3">
                  <div className="font-bold text-[var(--cream)]">
                    {app.user.firstName} {app.user.lastName}
                  </div>
                  <div className="text-xs opacity-75">{app.user.email}</div>
                </td>
                <td className="p-3">
                  <span className="pixel border-2 border-[var(--ink)] bg-[var(--pow)] px-2 py-0.5 text-[10px] text-[var(--ink)]">
                    {app.status}
                  </span>
                </td>
                <td className="p-3">{app.submissionWave ?? "—"}</td>
                <td className="p-3">{app.reviews.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}