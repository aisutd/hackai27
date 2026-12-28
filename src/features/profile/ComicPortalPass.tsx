"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

export type MealGroup = "EARTH_1" | "EARTH_2" | "EARTH_3" | "EARTH_4" | "STAFF_VIP";

export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "ACCEPTED"
  | "CONFIRMED"
  | "CHECKED_IN"
  | "DECLINED"
  | "REJECTED";

export function formatMealGroup(group: string | null | undefined): string {
  switch (group) {
    case "EARTH_1":
      return "Earth 1";
    case "EARTH_2":
      return "Earth 2";
    case "EARTH_3":
      return "Earth 3";
    case "EARTH_4":
      return "Earth 4";
    case "STAFF_VIP":
      return "Staff / VIP";
    default:
      return "Pending";
  }
}

function maskToken(token: string): string {
  if (token.length <= 10) return token;
  return `${token.slice(0, 6)}…${token.slice(-4)}`;
}

type StatusStyle = {
  label: string;
  stamp: string;
  band: string;
  accent: string;
  stampClass: string;
  stubChipClass: string;
  canScan: boolean;
  helperText: string;
};

function getStatusStyle(status: string | undefined, isUnlocked: boolean): StatusStyle {
  const normalized = status ?? "DRAFT";

  switch (normalized) {
    case "CHECKED_IN":
      return {
        label: "CHECKED_IN",
        stamp: "CHECKED IN",
        band: "bg-[#0b0812] text-white",
        accent: "text-[#f5cf1f]",
        stampClass: "bg-[#dacdff] text-[#0b0812]",
        stubChipClass: "bg-[#dacdff] text-[#0b0812]",
        canScan: true,
        helperText: "Checked in · Active for meals & event zones",
      };
    case "CONFIRMED":
      return {
        label: "CONFIRMED",
        stamp: "PASS ACTIVE",
        band: "bg-[#1f6fff] text-white",
        accent: "text-[#f5cf1f]",
        stampClass: "bg-[#f5cf1f] text-[#0b0812]",
        stubChipClass: "bg-[#f5cf1f] text-[#0b0812]",
        canScan: true,
        helperText: "RSVP confirmed · Ready for door scan, meals & swag",
      };
    case "ACCEPTED":
      return {
        label: "ACCEPTED",
        stamp: "RSVP NEEDED",
        band: "bg-[#9e2716] text-white",
        accent: "text-[#f5cf1f]",
        stampClass: "bg-[#f5cf1f] text-[#0b0812]",
        stubChipClass: "bg-[#f5cf1f] text-[#0b0812]",
        canScan: isUnlocked,
        helperText: "Accepted · Confirm attendance to lock your pass",
      };
    case "SUBMITTED":
    case "UNDER_REVIEW":
      return {
        label: normalized,
        stamp: "UNDER REVIEW",
        band: "bg-[#3a2858] text-white",
        accent: "text-[#dacdff]",
        stampClass: "bg-[#f8f1dc] text-[#0b0812]",
        stubChipClass: "bg-[#dacdff] text-[#0b0812]",
        canScan: false,
        helperText: "Status: Application Submitted",
      };
    case "DECLINED":
    case "REJECTED":
      return {
        label: normalized,
        stamp: "SCAN FOR WAITLIST",
        band: "bg-[#241b35] text-[#f8f1dc]",
        accent: "text-[#f5cf1f]",
        stampClass: "bg-[#f5d6c3] text-[#0b0812]",
        stubChipClass: "bg-[#f5d6c3] text-[#0b0812]",
        canScan: isUnlocked,
        helperText: isUnlocked
          ? "Not accepted · Scan QR at the door for admin waitlist assignment"
          : "Application closed · No check-in QR issued",
      };
    case "DRAFT":
    default:
      return {
        label: "DRAFT",
        stamp: "LOCKED · DRAFT",
        band: "bg-[#241b35] text-[#f8f1dc]",
        accent: "text-[#dacdff]",
        stampClass: "bg-[#dacdff] text-[#0b0812]",
        stubChipClass: "bg-[#f8f1dc] text-[#0b0812]",
        canScan: false,
        helperText: "Draft saved · Submit application to issue check-in pass",
      };
  }
}

export function ComicPortalPass({
  displayName,
  email,
  status,
  submissionWave,
  qrToken,
  mealGroup,
  shirtSize,
  dietarySummary,
  hasResume,
  fallbackQrSrc,
  textureUrls,
  logoSrc,
  dateLabel = "FEB 27–28",
  locationLabel = "ECSW, UT DALLAS",
}: {
  displayName: string;
  email: string;
  status?: ApplicationStatus | string;
  submissionWave?: string | null;
  qrToken?: string | null;
  mealGroup?: string | null;
  shirtSize?: string | null;
  dietarySummary?: string | null;
  hasResume?: boolean;
  fallbackQrSrc: string;
  textureUrls: readonly [string, string];
  logoSrc?: string;
  dateLabel?: string;
  locationLabel?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [qrSvg, setQrSvg] = useState<string | null>(null);

  const token = qrToken?.trim() ?? "";
  const isUnlocked = Boolean(token);
  const mealLabel = formatMealGroup(mealGroup);
  const shirtLabel = shirtSize === "XXL" ? "2XL" : shirtSize || "—";
  const dietLabel = dietarySummary?.trim() || "None";
  const stateStyle = getStatusStyle(status, isUnlocked);
  const showQrActions = isUnlocked && stateStyle.canScan;

  useEffect(() => {
    if (!token) {
      setQrSvg(null);
      return;
    }
    let active = true;
    QRCode.toString(token, {
      type: "svg",
      errorCorrectionLevel: "M",
      margin: 2,
      color: { dark: "#0b0812", light: "#ffffff" },
    })
      .then((markup: string) => {
        if (active) setQrSvg(markup);
      })
      .catch(() => {
        if (active) setQrSvg(null);
      });
    return () => {
      active = false;
    };
  }, [token]);

  return (
    <>
      <section
        aria-label="Event check-in pass"
        className="panel halftone relative flex flex-col overflow-visible border-3 border-[#0b0812] bg-[#f8f1dc] text-[#0b0812] shadow-[8px_9px_0px_#0b0812]"
        style={{ "--dot": "rgba(11, 8, 18, 0.14)" } as React.CSSProperties}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url("${textureUrls[0]}"), url("${textureUrls[1]}")`,
            backgroundSize: "24px 24px",
          }}
        />

        {/* Top comic masthead with status badge */}
        <div className="relative z-10 flex items-center justify-between gap-[8px] border-b-3 border-[#0b0812] bg-[#0b0812] px-[16px] py-[10px] text-[#f8f1dc]">
          <div className="flex min-w-0 items-center gap-[10px]">
            {logoSrc && (
              <img
                src={logoSrc}
                alt=""
                className="h-[24px] w-[24px] shrink-0 rounded-[2px] border border-[#f5cf1f] object-cover"
              />
            )}
            <span className="pixel text-[10px] tracking-wider text-[#f5cf1f]">
              CREDENTIAL
            </span>
          </div>
          <span
            data-testid="pass-status-badge"
            className={`shrink-0 border border-[#0b0812] px-[7px] py-[2px] pixel text-[9px] ${stateStyle.stampClass}`}
          >
            {stateStyle.stamp}
          </span>
        </div>

        {/* Hero identity strip */}
        <div className={`relative z-10 border-b-3 border-[#0b0812] px-[18px] py-[16px] ${stateStyle.band}`}>
          <div className="flex flex-wrap items-center justify-between gap-[8px]">
            <h2 className="display text-[32px] leading-none tracking-wide">HACKAI PASS</h2>
            {submissionWave && (
              <span className="border-2 border-[#0b0812] bg-[#f8f1dc] px-[7px] py-[2px] pixel text-[9px] text-[#0b0812]">
                {submissionWave} WAVE
              </span>
            )}
          </div>
          <p className="mt-[10px] truncate design-font-2 text-[32px] leading-none">
            {displayName}
          </p>
          <p className={`mt-[6px] truncate font-mono text-[12px] ${stateStyle.accent}`}>
            {email}
          </p>
        </div>

        {/* QR panel */}
        <div className="relative z-10 flex flex-col gap-[14px] p-[18px]">
          <div className="relative mx-auto flex w-full max-w-[244px] flex-col items-center border-3 border-[#0b0812] bg-white p-[14px] shadow-[5px_5px_0_#0b0812]">
            <span aria-hidden="true" className="pointer-events-none absolute -left-[2px] -top-[2px] h-[12px] w-[12px] border-l-4 border-t-4 border-[#9e2716]" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-[2px] -top-[2px] h-[12px] w-[12px] border-r-4 border-t-4 border-[#1f6fff]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-[12px] w-[12px] border-b-4 border-l-4 border-[#1f6fff]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-[12px] w-[12px] border-b-4 border-r-4 border-[#9e2716]" />

            <div className="relative flex h-[204px] w-[204px] items-center justify-center">
              {qrSvg ? (
                <div
                  role="img"
                  aria-label={`Check-in QR code for ${displayName}`}
                  className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
              ) : (
                <img
                  alt="Preview check-in QR code"
                  src={fallbackQrSrc}
                  className="h-full w-full object-contain opacity-35 grayscale"
                />
              )}

              {!isUnlocked && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-[6px] bg-[#f8f1dc]/85 p-[10px] text-center backdrop-blur-[1px]">
                  <span className="border-2 border-[#0b0812] bg-[#0b0812] px-[8px] py-[3px] pixel text-[9px] text-[#f5cf1f]">
                    {stateStyle.label}
                  </span>
                  <p className="text-[12px] font-bold leading-snug text-[#0b0812]">
                    Submit your application to unlock check-in
                  </p>
                </div>
              )}
            </div>
          </div>

          {showQrActions ? (
            <div className="flex flex-wrap items-center justify-center gap-[8px]">
              <button type="button" onClick={() => dialogRef.current?.showModal()} className="btn btn--pow">
                FULL SCREEN
              </button>
            </div>
          ) : (
            <p className="text-center text-[12px] font-semibold text-[#5a5069]">
              {stateStyle.helperText}
            </p>
          )}
        </div>

        {/* Die-cut perforation */}
        <div className="relative z-10 flex items-center" aria-hidden="true">
          <span className="-ml-[13px] h-[24px] w-[24px] shrink-0 rounded-full border-3 border-[#0b0812] bg-[#0b0812]" />
          <div className="flex flex-1 items-center gap-[8px] px-[6px]">
            <span className="h-0 flex-1 border-t-2 border-dashed border-[#0b0812]" />
            <span className="pixel text-[9px] tracking-widest text-[#9e2716]">ADMIT STUB</span>
            <span className="h-0 flex-1 border-t-2 border-dashed border-[#0b0812]" />
          </div>
          <span className="-mr-[13px] h-[24px] w-[24px] shrink-0 rounded-full border-3 border-[#0b0812] bg-[#0b0812]" />
        </div>

        {/* Stub telemetry + explicit status */}
        <div className="relative z-10 flex flex-col gap-[10px] p-[18px] pt-[14px]">
          <div className="grid grid-cols-3 divide-x-2 divide-[#0b0812] border-2 border-[#0b0812] bg-white">
            <div className="p-[9px]">
              <p className="pixel text-[8px] text-[#5a5069]">DATE</p>
              <p className="mt-[2px] display text-[17px] leading-none">{dateLabel}</p>
            </div>
            <div className="p-[9px]">
              <p className="pixel text-[8px] text-[#5a5069]">LOCATION</p>
              <p className="mt-[2px] display text-[17px] leading-none">{locationLabel}</p>
            </div>
            <div className="bg-[#f5cf1f]/35 p-[9px]">
              <p className="pixel text-[8px] text-[#5a5069]">MEAL</p>
              <p className="mt-[2px] truncate display text-[17px] leading-none text-[#1f6fff]">{mealLabel}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-[6px]">
            <div className="flex flex-wrap gap-[6px]">
              <span
                data-testid="pass-stub-status"
                className={`border-2 border-[#0b0812] px-[8px] py-[3px] pixel text-[9px] ${stateStyle.stubChipClass}`}
              >
                STATUS: {stateStyle.label}
              </span>
              <span className="border-2 border-[#0b0812] bg-[#dacdff] px-[8px] py-[3px] text-[11px] font-bold">
                Shirt: {shirtLabel}
              </span>
              <span className="border-2 border-[#0b0812] bg-[#f5d6c3] px-[8px] py-[3px] text-[11px] font-bold">
                Diet: {dietLabel}
              </span>
              {hasResume !== undefined && (
                <span className="border-2 border-[#0b0812] bg-white px-[8px] py-[3px] text-[11px] font-bold">
                  Resume: {hasResume ? "Ready" : "Missing"}
                </span>
              )}
            </div>
            <span className="pixel text-[9px] text-[#5a5069]">
              {isUnlocked ? maskToken(token) : "NO ID"}
            </span>
          </div>
        </div>
      </section>

      {/* Full-screen check-in dialog */}
      <dialog
        ref={dialogRef}
        className="panel border-3 border-[#0b0812] bg-[#f8f1dc] p-[24px] text-center text-[#0b0812] shadow-[8px_9px_0_#0b0812]"
        data-no-glitch
      >
        <div className="flex items-center justify-center gap-[8px] pb-3">
          <span className="bg-[#0b0812] px-[10px] py-[4px] pixel text-[10px] text-[#f5cf1f]">
            CHECK-IN MODE
          </span>
          <span className={`border border-[#0b0812] px-[8px] py-[3px] pixel text-[9px] ${stateStyle.stubChipClass}`}>
            {stateStyle.label}
          </span>
        </div>
        <h2 className="design-font-2 text-[36px] leading-none">{displayName}</h2>
        <p className="text-[13px] font-bold text-[#5a5069]">{email}</p>
        <p className="text-[13px] font-bold text-[#5a5069]">
          {dateLabel} · {locationLabel} · Meal: {mealLabel}
        </p>
        <div className="mx-auto my-[14px] inline-flex border-3 border-[#0b0812] bg-white p-[14px] shadow-[4px_4px_0_#0b0812]">
          {qrSvg && (
            <div
              role="img"
              aria-label="Full screen check-in QR code"
              className="h-[240px] w-[240px] [&>svg]:h-full [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
          )}
        </div>
        <div className="mt-[12px] flex justify-center">
          <button type="button" onClick={() => dialogRef.current?.close()} className="btn btn--primary">
            CLOSE
          </button>
        </div>
      </dialog>
    </>
  );
}