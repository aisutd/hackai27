"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

export type MealGroup = "EARTH_1" | "EARTH_2" | "EARTH_3" | "EARTH_4" | "STAFF_VIP";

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

export function ComicPortalPass({
  displayName,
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
  status?: string;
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
  const [copied, setCopied] = useState(false);

  const token = qrToken?.trim() ?? "";
  const isUnlocked = Boolean(token);
  const mealLabel = formatMealGroup(mealGroup);
  const shirtLabel = shirtSize === "XXL" ? "2XL" : shirtSize || "—";
  const dietLabel = dietarySummary?.trim() || "None";

  useEffect(() => {
    if (!token) {
      setQrSvg(null);
      return;
    }
    let active = true;
    QRCode.toString(token, {
      type: "svg",
      errorCorrectionLevel: "H",
      margin: 2,
      color: { dark: "#0b0812", light: "#ffffff" },
    })
      .then((markup: string) => {
        if (active) setQrSvg(markup);
      })
      .catch(() => {
        if (active) setQrSvg(null);
      });
  }, [token]);

  const copyToken = useCallback(async () => {
    if (!token) return;
    await navigator.clipboard?.writeText(token).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, [token]);

  return (
    <>
      <section
        aria-label="Event check-in pass"
        className="panel halftone relative flex flex-col gap-[16px] overflow-visible bg-[#f8f1dc] p-[22px] text-[#0b0812]"
        style={{ "--dot": "rgba(11, 8, 18, 0.14)" } as React.CSSProperties}
      >
        {/* Subtle paper halftone + asset grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("${textureUrls[0]}"), url("${textureUrls[1]}")`,
            backgroundSize: "22px 22px",
          }}
        />

        {/* Die-cut ticket notches */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[12px] top-[62%] h-[24px] w-[24px] -translate-y-1/2 rounded-full border-3 border-[#0b0812] bg-[#0b0812]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[12px] top-[62%] h-[24px] w-[24px] -translate-y-1/2 rounded-full border-3 border-[#0b0812] bg-[#0b0812]"
        />

        {/* Comic starburst badge */}
        {isUnlocked && (
          <div
            aria-hidden="true"
            className="burst pointer-events-none absolute -right-[14px] -top-[14px] z-20 flex h-[64px] w-[64px] rotate-12 items-center justify-center bg-[#f5cf1f] text-center"
          >
            <span className="pixel text-[8px] leading-tight text-[#0b0812]">
              {mealGroup === "STAFF_VIP" ? "VIP" : mealLabel.toUpperCase()}
            </span>
          </div>
        )}

        {/* Top masthead */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-[8px]">
          <span className="sticker sticker--pow">
            {isUnlocked ? "ADMIT ONE HERO" : "LOCKED UNTIL SUBMIT"}
          </span>
          <div className="flex items-center gap-[8px]">
            {submissionWave && (
              <span className="border-2 border-[#0b0812] bg-[#dacdff] px-[7px] py-[3px] pixel text-[9px]">
                {submissionWave}
              </span>
            )}
            <span className="display text-[22px] text-[#9e2716]">2027</span>
          </div>
        </div>

        {/* Identity strip */}
        <div className="relative z-10 border-b-3 border-[#0b0812] pb-[12px]">
          <h2 className="display text-[36px] leading-none text-[#0b0812]">{displayName}</h2>
          <p className="mt-[6px] truncate font-bold text-[24px] text-[#0b0812]">HackAI 2027 Pass</p>
          <p className="text-[13px] font-bold text-black/80">
            {isUnlocked
              ? `Status: ${status ?? "SUBMITTED"} · Show at check-in, meals & swag`
              : "Submit your application to unlock your check-in QR token."}
          </p>
        </div>

        {/* QR quiet zone + center logo sticker */}
        <div className="relative z-10 flex flex-col items-center gap-[12px] border-3 border-[#0b0812] bg-white p-[14px] shadow-[4px_4px_0_#0b0812]">
          <div className="relative flex h-[208px] w-[208px] items-center justify-center">
            {qrSvg ? (
              <div
                role="img"
                aria-label={`Check-in QR code for ${displayName}`}
                className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
            ) : (
              <img
                alt="Demo check-in QR code"
                src={fallbackQrSrc}
                className="h-full w-full object-contain"
              />
            )}

            {isUnlocked && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex items-center justify-center border-3 border-[#0b0812] bg-[#07060b] shadow-[2px_2px_0_#0b0812]"
              >
                {logoSrc ? (
                  <img src={logoSrc} alt="" className="h-[42px] object-cover" />
                ) : (
                  <span className="display text-[17px] leading-none text-[#0b0812]">AI</span>
                )}
              </div>
            )}
          </div>

          {isUnlocked && (
            <div className="flex flex-wrap items-center justify-center gap-[8px]">
              <button type="button" onClick={() => dialogRef.current?.showModal()} className="btn btn--pow">
                FULL SCREEN
              </button>
              <button type="button" onClick={() => void copyToken()} className="btn">
                {copied ? "COPIED!" : "COPY TOKEN"}
              </button>
            </div>
          )}
        </div>

        {/* Perforation divider */}
        <div className="relative z-10 flex items-center gap-[8px]" aria-hidden="true">
          <span className="h-[3px] flex-1 border-t-2 border-dashed border-[#0b0812]" />
          <img src={textureUrls[0] ? "/assets/profile/desktop/9968501c-8919-401c-8775-6dad95aae632.svg" : ""} alt="" className="sr-only" />
          <span className="pixel text-[9px] text-[#9e2716]">CLIP &amp; SCAN</span>
          <span className="h-[3px] flex-1 border-t-2 border-dashed border-[#0b0812]" />
        </div>

        {/* 3-column ticket metadata: Date / Location / Meal Group */}
        <div className="relative z-10 grid grid-cols-3 gap-[8px] border-2 border-[#0b0812] bg-white/90 p-[10px]">
          <div>
            <p className="pixel text-[9px] text-[#5a5069]">DATE</p>
            <p className="display text-[18px] leading-tight">{dateLabel}</p>
          </div>
          <div>
            <p className="pixel text-[9px] text-[#5a5069]">LOCATION</p>
            <p className="display text-[18px] leading-tight">{locationLabel}</p>
          </div>
          <div>
            <p className="pixel text-[9px] text-[#5a5069]">MEAL GROUP</p>
            <p className="display text-[18px] leading-tight text-[#1f6fff]">{mealLabel}</p>
          </div>
        </div>

        {/* Compact logistics strip */}
        <div className="relative z-10 flex flex-wrap gap-[6px]">
          <span className="border-2 border-[#0b0812] bg-[#dacdff] px-[8px] py-[4px] text-[12px] font-bold">
            Shirt: {shirtLabel}
          </span>
          <span className="border-2 border-[#0b0812] bg-[#f5d6c3] px-[8px] py-[4px] text-[12px] font-bold">
            Diet: {dietLabel}
          </span>
          {/* <span className="border-2 border-[#0b0812] bg-white px-[8px] py-[4px] text-[12px] font-bold">
            Résumé: {hasResume ? "On file" : "Missing"}
          </span> */}
        </div>

        <p className="relative z-10 pixel text-[9px] text-[#9e2716]">
          {isUnlocked ? `PASS ID: ${maskToken(token)}` : "NO PASS ISSUED YET"}
        </p>
      </section>

      {/* Full-screen check-in dialog for dim rooms */}
      <dialog ref={dialogRef} className="panel bg-[#f8f1dc] p-[24px] text-center text-[#0b0812]">
        <p className="sticker sticker--pow">CHECK-IN MODE</p>
        <h2 className="display text-[34px] pt-3">{displayName}</h2>
        <p className="mt-[4px] text-[14px] text-[#5a5069]">
          {dateLabel} · {locationLabel} · Meal: {mealLabel}
        </p>
        <div className="mx-auto my-[14px] inline-flex border-3 border-[#0b0812] bg-white p-[14px]">
          {qrSvg && (
            <div
              role="img"
              aria-label="Full screen check-in QR code"
              className="h-[240px] w-[240px] [&>svg]:h-full [&>svg]:w-full"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
          )}
        </div>
        <p className="break-all font-mono text-[12px] text-[#5a5069]">{token}</p>
        <div className="mt-[16px] flex justify-center gap-[10px]">
          <button type="button" onClick={() => void copyToken()} className="btn">
            {copied ? "COPIED" : "COPY TOKEN"}
          </button>
          <button type="button" onClick={() => dialogRef.current?.close()} className="btn btn--primary">
            CLOSE
          </button>
        </div>
      </dialog>
    </>
  );
}