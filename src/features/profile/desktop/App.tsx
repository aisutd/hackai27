"use client";

import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { useProfileTitleMotion } from "../useProfileTitleMotion";
import { useProfileUser } from "../useProfileUser";
import { SignedInAs } from "../SignedInAs";
import { useApplicationStatus } from "../useApplicationStatus";
import { QrPassCode } from "@/components/profile/QrPassCode";
import { ComicPortalPass } from "../ComicPortalPass";

const imgQrEventCheckInPass = "/assets/profile/desktop/da2c33da-395a-4539-8986-bb9951c575b6.png";
const imgQrEventCheckInPass1 = "/assets/profile/desktop/e333eb25-bf06-4b07-b272-06017b00200f.png";
const imgDemoQrDemoHackai = "/assets/profile/desktop/47f800e6-7a60-4214-8878-bfb7985f8e43.svg";
const imgTicketPerforation = "/assets/profile/desktop/9968501c-8919-401c-8775-6dad95aae632.svg";
const imgGroup2 = "/assets/profile/desktop/2273a084-05b8-4acc-acc7-706efe45b07b.svg";
const imgLine = "/assets/profile/desktop/6812443b-243c-47c0-948d-e98c9f62841c.svg";
const imgLine1 = "/assets/profile/desktop/6b69bae3-9ce6-4338-b298-dc5aae94961d.svg";

const LETTER_STYLES = [
  { bg: "bg-[#f8f1dc]", text: "text-[#0b0812]", font: "design-font-4", rot: "rotate-3" },
  { bg: "bg-[#f5cf1f]", text: "text-[#0b0812]", font: "design-font-5", rot: "-rotate-2" },
  { bg: "bg-[#9e2716]", text: "text-white", font: "design-font-2", rot: "rotate-2" },
  { bg: "bg-[#1f6fff]", text: "text-white", font: "design-font-6", rot: "-rotate-3" },
] as const;

function CutoutHeading({
  text,
  size = "lg",
}: {
  text: string;
  size?: "lg" | "md";
}) {
  const boxClass = size === "lg" ? "h-[68px] w-[45px] text-[60px]" : "h-[46px] w-[31px] text-[42px]";
  return (
    <div
      data-profile-title="cutout"
      role="heading"
      aria-level={size === "lg" ? 1 : 2}
      aria-label={text}
      className="flex flex-wrap items-center gap-[4px] py-[4px]"
    >
      {text.split("").map((ch, idx) => {
        if (ch === " ") {
          return <span key={idx} className="w-[16px]" aria-hidden="true" />;
        }
        const style = LETTER_STYLES[idx % LETTER_STYLES.length];
        return (
          <span
            key={idx}
            className={`inline-flex items-center justify-center border-2 border-[#0b0812] ${boxClass} ${style.bg} ${style.rot}`}
          >
            <span className={`${style.font} ${style.text} leading-none`}>{ch}</span>
          </span>
        );
      })}
    </div>
  );
}

function formatOrFallback(value: string | null | undefined, fallback = "Not provided"): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

function safeExternalUrl(raw: string | null | undefined): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withScheme);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function statusMeta(status: string | undefined) {
  switch (status) {
    case "ACCEPTED":
      return { stamp: "YOU’RE IN! · RSVP NEEDED", banner: "bg-[#f5cf1f] text-[#0b0812]", hero: "bg-[#9e2716]" };
    case "CONFIRMED":
      return { stamp: "CONFIRMED · PASS ACTIVE", banner: "bg-[#f5cf1f] text-[#0b0812]", hero: "bg-[#1f6fff]" };
    case "CHECKED_IN":
      return { stamp: "CHECKED IN", banner: "bg-[#dacdff] text-[#0b0812]", hero: "bg-[#0b0812]" };
    case "DRAFT":
      return { stamp: "DRAFT IN PROGRESS", banner: "bg-[#dacdff] text-[#0b0812]", hero: "bg-[#6a2bd9]" };
    case "SUBMITTED":
    case "UNDER_REVIEW":
      return { stamp: "UNDER REVIEW", banner: "bg-[#f8f1dc] text-[#0b0812]", hero: "bg-[#0e0b1c]" };
    case "DECLINED":
      return { stamp: "SPOT DECLINED", banner: "bg-[#f8f1dc] text-[#0b0812]", hero: "bg-[#0e0b1c]" };
    case "REJECTED":
      return { stamp: "DECISION POSTED", banner: "bg-[#f8f1dc] text-[#0b0812]", hero: "bg-[#0e0b1c]" };
    default:
      return { stamp: "NO APPLICATION YET", banner: "bg-[#f5cf1f] text-[#0b0812]", hero: "bg-[#9e2716]" };
  }
}

function ReadOnlyField({
  label,
  value,
  href,
  loading,
}: {
  label: string;
  value: string;
  href?: string | null;
  loading?: boolean;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-[5px]">
      <p className="design-font-0 text-[14px] text-[#5a5069]">{label}</p>
      <div className="min-h-[50px] rounded-[3px] border border-[#b5a6c7] bg-white px-[12px] py-[10px]">
        {loading ? (
          <div className="h-[22px] w-2/3 animate-pulse rounded bg-[#e8e0f2]" />
        ) : href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="design-font-1 block truncate text-[17px] text-[#1f6fff] underline underline-offset-2"
          >
            {value}
          </a>
        ) : (
          <p className="design-font-1 break-words text-[17px] text-[#5a5069]">{value}</p>
        )}
      </div>
    </div>
  );
}

function StoryCard({
  index,
  prompt,
  value,
  cardClass,
  tailColor,
  loading,
}: {
  index: string;
  prompt: string;
  value: string;
  cardClass: string;
  tailColor: string;
  loading?: boolean;
}) {
  return (
    <article
      className={`relative flex flex-col gap-[18px] border-3 border-[#0b0812] p-[24px] shadow-[7px_8px_0px_rgba(0,0,0,0.56)] ${cardClass}`}
    >
      <p className="design-font-3 text-[10px] text-[#0b0812]">{index} / SUBMITTED ANSWER</p>
      <h3 className="design-font-0 text-[22px] leading-snug text-[#0b0812]">{prompt}</h3>
      <div className="h-[148px] overflow-y-auto border border-[#9f93af] bg-white p-[14px]">
        {loading ? (
          <div className="space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-[#e8e0f2]" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-[#e8e0f2]" />
          </div>
        ) : (
          <p className="design-font-1 whitespace-pre-wrap break-words text-[17px] text-[#3f374a]">
            {value}
          </p>
        )}
      </div>
      <p className="design-font-1 text-[13px] text-[#675c73]">Read-only response</p>
      <span
        aria-hidden="true"
        className={`absolute -bottom-[14px] left-[32px] h-[16px] w-[24px] border-r-3 border-b-3 border-[#0b0812] ${tailColor} skew-x-[35deg]`}
      />
    </article>
  );
}

export default function App(): ReactNode {
  const canvasRef = useRef<HTMLDivElement>(null);
  const qrDialogRef = useRef<HTMLDialogElement>(null);
  useProfileTitleMotion(canvasRef);

  const fallbackProfile = useProfileUser();
  const { user, application, loading, rsvpSubmitting, error, respond } = useApplicationStatus();
  const [copiedToken, setCopiedToken] = useState(false);

  const answers = useMemo(
    () => (application?.answersJson ?? {}) as Record<string, unknown>,
    [application?.answersJson],
  );

  const readAnswer = (key: string) => {
    const val = answers[key];
    if (Array.isArray(val)) return val.join(", ");
    if (typeof val === "string") return val;
    return null;
  };

  const qrValue = application?.qrToken ?? "";
  const status = application?.status;
  const meta = statusMeta(status);

  const primaryAction =
    status === "DRAFT" || application == null
      ? ({ kind: "link", label: status === "DRAFT" ? "CONTINUE APPLICATION" : "START APPLICATION", href: "/apply" } as const)
      : status === "ACCEPTED"
        ? ({ kind: "rsvp", label: "CONFIRM ATTENDANCE", status: "CONFIRMED" } as const)
        : null;

  const firstName = formatOrFallback(user?.firstName, fallbackProfile.firstName || "NAME");
  const lastName = formatOrFallback(user?.lastName, fallbackProfile.lastName || "");
  const displayName = `${firstName} ${lastName}`.trim() || "NAME";
  const email = formatOrFallback(user?.email, fallbackProfile.email || "EMAIL");

  function joinUniqueParts(
    parts: ReadonlyArray<string | null | undefined>,
    fallback = "Not provided",
  ): string {
    const seen = new Set<string>();
    const out: string[] = [];

    for (const raw of parts) {
      if (!raw) continue;
      for (const chunk of raw.split(",")) {
        const trimmed = chunk.trim();
        if (!trimmed) continue;
        const key = trimmed.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(trimmed);
      }
    }

    return out.length > 0 ? out.join(", ") : fallback;
  }

  const rawDietaryNotes = application?.dietaryNotes ?? readAnswer("dietaryNotes");
  const hasDietaryData =
    Boolean(application?.dietaryRestrictions?.length) || Boolean(rawDietaryNotes?.trim());

  const dietaryValue =
    application == null && !hasDietaryData
      ? "Not provided"
      : joinUniqueParts([
          ...(application?.dietaryRestrictions ?? []),
          application?.dietaryNotes,
          readAnswer("dietaryNotes"),
        ]);

  const referralValue = joinUniqueParts([
    readAnswer("referral"),
    readAnswer("referralOther"),
  ]);

  const linkedinRaw = readAnswer("linkedin");
  const githubRaw = readAnswer("github");
  const websiteRaw = readAnswer("website");

  const hasResume = Boolean(application?.resumeFileId);
  const isSubmitted = status != null && status !== "DRAFT";

  const copyToken = useCallback(async () => {
    if (!qrValue) return;
    await navigator.clipboard?.writeText(qrValue).catch(() => {});
    setCopiedToken(true);
    window.setTimeout(() => setCopiedToken(false), 1800);
  }, [qrValue]);

  return (
    <div ref={canvasRef} className="relative min-h-screen w-full bg-[#0b0812] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{ background: "var(--cov)" }}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col gap-[32px] px-[20px] py-[28px] lg:px-[32px]">
        <header className="flex flex-col gap-[12px]">
          <p className="design-font-3 text-[10px] tracking-widest text-[#f5cf1f]">
            ISSUE 01 / YOUR HACKAI IDENTITY
          </p>
          <SignedInAs email={user?.email ?? fallbackProfile.email} />
          <CutoutHeading text="YOUR PROFILE" size="lg" />
          {error && (
            <div
              role="alert"
              className="border-3 border-[#0b0812] bg-[#9e2716] px-[16px] py-[12px] text-[#f8f1dc] shadow-[4px_4px_0_#0b0812]"
            >
              {error}
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 items-start gap-[28px] lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="flex min-w-0 flex-col gap-[28px]">
            <section
              aria-label="Application status"
              className={`flex flex-col gap-[18px] border-3 border-[#0b0812] p-[28px] shadow-[7px_8px_0px_rgba(0,0,0,0.56)] ${meta.hero}`}
            >
              <p className="design-font-3 text-[10px] text-[#f5cf1f]">
                HERO FILE / {status ?? "NO APPLICATION"}
              </p>
              {loading ? (
                <div className="h-[72px] w-3/4 animate-pulse rounded bg-white/20" />
              ) : (
                <h2 className="design-font-2 break-words text-[clamp(48px,6vw,84px)] leading-[0.95] text-white">
                  {displayName}
                </h2>
              )}
              <p className="design-font-0 text-[22px] text-[#f8f1dc]">
                {application?.major || application?.year
                  ? `${formatOrFallback(application?.major, "Major")} · ${formatOrFallback(application?.year, "Academic year")}`
                  : "Major · Academic year"}
              </p>
              <div className={`border-2 border-[#0b0812] px-[16px] py-[12px] ${meta.banner}`}>
                <p className="design-font-2 text-[clamp(28px,3.2vw,44px)] leading-none">
                  {loading ? "CHECKING STATUS..." : meta.stamp}
                </p>
              </div>

              {(primaryAction || status === "ACCEPTED") && (
                <div className="flex flex-wrap gap-[12px] pt-[4px]">
                  {primaryAction?.kind === "link" && (
                    <a href={primaryAction.href} className="btn btn--primary">
                      {primaryAction.label}
                    </a>
                  )}
                  {status === "ACCEPTED" && (
                    <>
                      <button
                        type="button"
                        disabled={rsvpSubmitting}
                        onClick={() => void respond("CONFIRMED")}
                        className="btn btn--primary disabled:opacity-50"
                      >
                        {rsvpSubmitting ? "SAVING..." : "CONFIRM ATTENDANCE"}
                      </button>
                      <button
                        type="button"
                        disabled={rsvpSubmitting}
                        onClick={() => void respond("DECLINED")}
                        className="btn disabled:opacity-50"
                      >
                        DECLINE SPOT
                      </button>
                    </>
                  )}
                </div>
              )}

              <p className="design-font-7 text-[28px] font-extrabold text-[#f8f1dc]">
                Your next chapter starts here.
              </p>
              <p className="design-font-1 text-[17px] text-[#f8f1dc]">
                Your pass, your details, your story. All in one place.
              </p>
            </section>

            {/* 01 PERSONAL INFO */}
            <section
              aria-label="Personal information"
              className="flex flex-col gap-[20px] border-3 border-[#0b0812] bg-[#f8f1dc] p-[28px] text-[#0b0812] shadow-[7px_8px_0px_#0b0812]"
            >
              <div className="bg-[#0b0812] px-[8px] py-[5px]">
                <p className="design-font-3 text-[10px] text-[#f5cf1f]">01 / THE PERSON BEHIND THE PASS</p>
              </div>
              <h2 className="design-font-2 text-[38px] text-[#0b0812]">PERSONAL INFO</h2>
              <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
                <ReadOnlyField label="First name" value={firstName} loading={loading} />
                <ReadOnlyField label="Last name" value={lastName || "Not provided"} loading={loading} />
                {/* <ReadOnlyField label="Preferred name" value={formatOrFallback(readAnswer("preferredName"))} loading={loading} />
                <ReadOnlyField label="Phone number" value={formatOrFallback(user?.phoneNumber)} loading={loading} /> */}
                <ReadOnlyField label="Personal email" value={formatOrFallback(user?.email, fallbackProfile.personalEmail)} loading={loading} />
                <ReadOnlyField label="UTD email" value={formatOrFallback(user?.utdEmail, fallbackProfile.utdEmail)} loading={loading} />
                <ReadOnlyField label="UTD NetID" value={formatOrFallback(user?.utdNetId)} loading={loading} />
                <ReadOnlyField label="School" value={formatOrFallback(application?.school)} loading={loading} />
                <ReadOnlyField label="Major" value={formatOrFallback(application?.major)} loading={loading} />
                {/* <ReadOnlyField label="Degree" value={formatOrFallback(application?.levelOfStudy)} loading={loading} /> */}
                <ReadOnlyField label="Academic year" value={formatOrFallback(application?.year)} loading={loading} />
                <ReadOnlyField label="Discord" value={formatOrFallback(user?.discordTag)} loading={loading} />
                <ReadOnlyField label="Race" value={formatOrFallback(application?.race)} loading={loading} />
                <ReadOnlyField label="Gender" value={formatOrFallback(application?.gender)} loading={loading} />
              </div>
              <p className="design-font-1 text-[14px] text-[#675c73]">
                {isSubmitted ? "Details from your submitted application · View only" : "Draft details · Submit to lock"}
              </p>
            </section>
          </div>

          <div className="flex flex-col gap-6">
            <ComicPortalPass
              displayName={displayName}
              email={email}
              status={application?.status}
              submissionWave={application?.submissionWave}
              qrToken={application?.qrToken}
              mealGroup={application?.mealGroup}
              shirtSize={application?.shirtSize}
              dietarySummary={
                application?.dietaryRestrictions?.length
                  ? application.dietaryRestrictions.join(", ")
                  : readAnswer("dietaryNotes")
              }
              hasResume={Boolean(application?.resumeFileId)}
              fallbackQrSrc={imgDemoQrDemoHackai}
              textureUrls={[imgQrEventCheckInPass, imgQrEventCheckInPass1]}
              logoSrc="/portals/rb/Portal2.svg" 
            />

            {/* 02 RESUME */}
            <section className="flex flex-col gap-[16px] border-3 border-[#0b0812] bg-[#f5cf1f] p-[22px] text-[#0b0812] shadow-[7px_8px_0px_rgba(0,0,0,0.56)]">
              <div className="bg-[#0b0812] px-[8px] py-[5px]">
                <p className="design-font-3 text-[10px] text-[#f5cf1f]">02 / THE PAPER TRAIL</p>
              </div>
              <h2 className="design-font-2 text-[32px]">RÉSUMÉ</h2>
              <div className="flex items-start gap-[12px]">
                <span className="design-font-2 text-[24px]">PDF</span>
                <div>
                  <p className="design-font-0 text-[20px]">{hasResume ? "Resume.pdf" : "No resume on file"}</p>
                  <p className="design-font-1 text-[14px]">
                    {hasResume
                      ? isSubmitted
                        ? "Submitted with your application"
                        : "Uploaded to draft"
                      : "Not uploaded yet"}
                  </p>
                </div>
              </div>
              {hasResume ? (
                <a
                  href={`/api/files/download?applicationId=${encodeURIComponent(application!.id)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn w-fit"
                >
                  VIEW RÉSUMÉ
                </a>
              ) : (
                <a href="/apply" className="btn w-fit">
                  UPLOAD IN APPLICATION
                </a>
              )}
            </section>

            {/* 03 LINKS */}
            <section className="flex flex-col gap-[16px] border-3 border-[#0b0812] bg-[#dacdff] p-[22px] text-[#0b0812] shadow-[7px_8px_0px_#1f6fff]">
              <p className="design-font-3 text-[10px]">03 / ELSEWHERE IN THE MULTIVERSE</p>
              <h2 className="design-font-2 text-[32px]">FIND ME HERE</h2>
              <ReadOnlyField label="LinkedIn" value={formatOrFallback(linkedinRaw)} href={safeExternalUrl(linkedinRaw)} loading={loading} />
              <ReadOnlyField label="GitHub" value={formatOrFallback(githubRaw)} href={safeExternalUrl(githubRaw)} loading={loading} />
              <ReadOnlyField label="Portfolio" value={formatOrFallback(websiteRaw)} href={safeExternalUrl(websiteRaw)} loading={loading} />
            </section>
          </div>
        </div>

        <section className="flex flex-col gap-[18px]">
          <p className="design-font-3 text-[10px] text-[#f5cf1f]">04 / PREVIOUSLY, IN YOUR APPLICATION…</p>
          <CutoutHeading text="YOUR STORY" size="md" />
          <div className="grid grid-cols-1 gap-[28px] pb-[24px] md:grid-cols-3">
            <StoryCard
              index="01"
              prompt="What brings you to HackAI? What would participating in HackAI mean to you?"
              value={formatOrFallback(readAnswer("spark"), "Your submitted response")}
              cardClass="bg-[#f5cf1f]"
              tailColor="bg-[#f5cf1f]"
              loading={loading}
            />
            <StoryCard
              index="02"
              prompt="What interests you about AI?"
              value={formatOrFallback(readAnswer("aiInterest"), "Your submitted response")}
              cardClass="bg-[#dacdff]"
              tailColor="bg-[#dacdff]"
              loading={loading}
            />
            <StoryCard
              index="03"
              prompt="What’s one cool project you’ve built?"
              value={formatOrFallback(readAnswer("superpower") ?? readAnswer("project"), "Your submitted response")}
              cardClass="bg-[#f5d6c3]"
              tailColor="bg-[#f5d6c3]"
              loading={loading}
            />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-[24px] lg:grid-cols-2">
          <div className="relative flex flex-col gap-[18px] border-3 border-[#0b0812] bg-[#dacdff] p-[24px] text-[#0b0812] shadow-[7px_8px_0px_#f5cf1f]">
            <img alt="" className="pointer-events-none absolute right-[8px] top-[4px] h-[80px] w-[120px] opacity-70" src={imgGroup2} />
            <span className="w-fit bg-[#1f6fff] px-[8px] py-[5px] design-font-3 text-[8px] text-white">
              FIELD NOTES / ON FILE
            </span>
            <h2 className="design-font-2 text-[34px]">YOUR SUPERPOWERS</h2>
            <ReadOnlyField label="AI experience" value={formatOrFallback(readAnswer("aiExperience"))} loading={loading} />
            <ReadOnlyField label="Hackathons attended" value={formatOrFallback(readAnswer("hackathonsAttended"))} loading={loading} />
            <ReadOnlyField
              label="Looking for internships or jobs?"
              value={application == null ? "Not provided" : application.lookingForJobs ? "Yes" : "No"}
              loading={loading}
            />
          </div>

          <div className="relative flex flex-col gap-[18px] border-3 border-[#0b0812] bg-[#f8f1dc] p-[24px] text-[#0b0812] shadow-[7px_8px_0px_#6a2bd9]">
            <div className="flex flex-col gap-[6px]">
              <p className="design-font-3 text-[8px] text-[#9e2716]">EVENT FILE / VOL. 2027</p>
              <img alt="" className="w-full" src={imgLine} />
            </div>
            <h2 className="design-font-2 text-[34px]">MISSION DETAILS</h2>
            <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
              <ReadOnlyField label="Team" value={formatOrFallback(readAnswer("team"))} loading={loading} />
              <ReadOnlyField
                label="T-shirt size"
                value={formatOrFallback(application?.shirtSize === "XXL" ? "2XL" : application?.shirtSize)}
                loading={loading}
              />
              <ReadOnlyField
                label="Dietary restrictions"
                value={dietaryValue}
                loading={loading}
              />
              <ReadOnlyField
                label="How you found us"
                value={referralValue}
                loading={loading}
              />
              <ReadOnlyField label="Workshop topics" value={formatOrFallback(readAnswer("workshopTopic"))} loading={loading} />
              <ReadOnlyField label="Anything else" value={formatOrFallback(readAnswer("anythingElse"))} loading={loading} />
            </div>
            <span aria-hidden="true" className="absolute right-[12px] top-[6px] h-[52px] w-[4px] bg-[#1f6fff]" />
          </div>
        </section>

        <img alt="" className="w-full" src={imgLine1} />
        <footer className="flex flex-wrap items-baseline justify-between gap-[16px] text-[#f5cf1f]">
          <p className="design-font-2 text-[23px]">HACKAI / 2027</p>
          <p className="design-font-8 text-[15px]">TO BE CONTINUED...</p>
        </footer>
      </main>

      <dialog ref={qrDialogRef} className="text-center">
        <h2>CHECK-IN PASS</h2>
        <div className="mx-auto flex justify-center border-2 border-[#0b0812] bg-white p-[12px]">
          <QrPassCode value={qrValue} fallbackSrc={imgDemoQrDemoHackai} label="Full screen check-in QR code" />
        </div>
        <p className="mt-[12px] break-all design-font-0 text-[12px] text-[#5a5069]">{qrValue}</p>
        <button type="button" onClick={() => qrDialogRef.current?.close()}>
          CLOSE
        </button>
      </dialog>
    </div>
  );
}