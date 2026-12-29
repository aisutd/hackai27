"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MOTION } from "@/data/site";
import type { AuthMode } from "./AuthScreen";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const signup = mode === "signup";
  const [reset, setReset] = useState(false);
  const [message, setMessage] = useState("");
  const password = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLInputElement>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [tilt, setTilt] = useState<{ button: number; direction: "left" | "right"; rotated: boolean; glitch: "enter" | "leave" | null } | null>(null);
  const [headingGlitch, setHeadingGlitch] = useState(false);
  const title = reset ? "RESET YOUR PASSWORD" : signup ? "CREATE YOUR ACCOUNT" : "ENTER THE PORTAL";
  const alternateTitle = reset ? "RECOVER YOUR ACCESS" : signup ? "JOIN THE MULTIVERSE" : "WELCOME BACK, HERO";

  useEffect(() => {
    if (!MOTION || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = new Set<number>();
    const later = (fn: () => void, delay: number) => {
      const id = window.setTimeout(() => { timers.delete(id); fn(); }, delay);
      timers.add(id);
    };
    const tiltButton = () => {
      if (document.hidden) {
        later(tiltButton, 6000);
        return;
      }
      const hold = 4800 + Math.random() * 3200;
      setTilt({ button: Math.floor(Math.random() * 3), direction: Math.random() < .5 ? "left" : "right", rotated: false, glitch: "enter" });
      later(() => setTilt(current => current && { ...current, rotated: true }), 140);
      later(() => setTilt(current => current && { ...current, glitch: null }), 320);
      later(() => setTilt(current => current && { ...current, glitch: "leave" }), hold);
      later(() => setTilt(current => current && { ...current, rotated: false }), hold + 140);
      later(() => setTilt(null), hold + 320);
      later(tiltButton, hold + 6000 + Math.random() * 4000);
    };
    const glitchHeading = () => {
      if (!document.hidden) {
        setHeadingGlitch(true);
        later(() => setHeadingGlitch(false), 320);
      }
      later(glitchHeading, 11000 + Math.random() * 7000);
    };
    later(tiltButton, 3000);
    later(glitchHeading, 6500);
    return () => timers.forEach(id => window.clearTimeout(id));
  }, []);

  useEffect(() => {
    router.prefetch(signup ? "/login" : "/signup");
  }, [router, signup]);

  function buttonMotion(button: number) {
    return {
      "data-auth-tilt": tilt?.button === button && tilt.rotated ? tilt.direction : undefined,
      "data-auth-glitch": tilt?.button === button ? tilt.glitch ?? undefined : undefined,
    };
  }

  function checkConfirmation() {
    confirmation.current?.setCustomValidity(
      confirmation.current.value !== password.current?.value ? "Your passwords must match." : "",
    );
  }

  function EyeIcon({ open }: { open: boolean }) {
    return open ? (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 3l18 18" />
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M9.9 5.1A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a18.2 18.2 0 0 1-3.3 4.3" />
        <path d="M6.6 6.6A18.3 18.3 0 0 0 2 12s3.6 7 10 7a10.6 10.6 0 0 0 5.4-1.5" />
      </svg>
    );
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (reset) {
      setMessage("Password recovery is not available yet. Please try again later.");
      return;
    }
    // Frontend preview navigation only; no account or authenticated session is created.
    router.push("/profile");
  }

  return (
    <section className="auth-paper" aria-labelledby="auth-title">
      <p className="auth-caption">{signup ? "ISSUE 01 / A NEW BEGINNING" : "RETURNING HERO / ACCESS FILE"}</p>
      <nav className="auth-tabs" aria-label="Account access">
        <Link href="/login" {...buttonMotion(0)} className={!signup ? "is-selected" : ""} aria-current={!signup ? "page" : undefined}>LOG IN</Link>
        <Link href="/signup" {...buttonMotion(1)} className={signup ? "is-selected" : ""} aria-current={signup ? "page" : undefined}>SIGN UP</Link>
      </nav>
      <h2 id="auth-title" className="auth-form-title" aria-label={title}>
        <span className={headingGlitch ? "auth-title-base is-hidden" : "auth-title-base"} aria-hidden="true">{title}</span>
        {headingGlitch && <span className="auth-title-echo" aria-hidden="true">{alternateTitle}</span>}
      </h2>
      <p className="auth-description">{reset ? "Enter your email to recover access to your account." : signup
        ? "One account. Your entire HackAI journey."
        : "Good to see you again. Pick up where you left off."}</p>
      <form onSubmit={submit} className="auth-form">
        {signup && <label className="auth-field" htmlFor="auth-name">
          <span>Full name</span>
          <input id="auth-name" name="name" autoComplete="name" placeholder="Your full name" required />
        </label>}
        <label className="auth-field" htmlFor="auth-email">
          <span>Email</span>
          <input id="auth-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        {!reset && (
          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>
            <div className="auth-password-wrap">
              <input
                ref={password}
                id="auth-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={signup ? "new-password" : "current-password"}
                placeholder={signup ? "Create a password" : "Enter your password"}
                minLength={signup ? 8 : undefined}
                aria-describedby={signup ? "password-hint" : undefined}
                onChange={checkConfirmation}
                required
              />
              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
            {signup && <small id="password-hint">Use at least 8 characters.</small>}
          </div>
        )}

        {signup && (
          <div className="auth-field">
            <label htmlFor="auth-confirm-password">Confirm password</label>
            <div className="auth-password-wrap">
              <input
                ref={confirmation}
                id="auth-confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                minLength={8}
                onChange={checkConfirmation}
                required
              />
              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                aria-pressed={showConfirmPassword}
              >
                <EyeIcon open={showConfirmPassword} />
              </button>
            </div>
          </div>
        )}
        {!signup && !reset && <button type="button" className="auth-forgot" onClick={() => { setReset(true); setMessage(""); }}>Forgot password?</button>}
        {signup && <label className="auth-agreement">
          <input type="checkbox" name="terms" required />
          <span>I agree to the Terms &amp; Conditions and Privacy Policy.</span>
        </label>}
        <button className="auth-submit" {...buttonMotion(2)} type="submit">{reset ? "SEND RESET LINK" : signup ? "CREATE ACCOUNT" : "LOG IN"}</button>
        {message && <p className="auth-message" role="status">{message}</p>}
      </form>
      {reset
        ? <button type="button" className="auth-switch" onClick={() => { setReset(false); setMessage(""); }}>Back to log in</button>
        : <Link className="auth-switch" href={signup ? "/login" : "/signup"}>{signup ? "Already have an account? Log in" : "New to HackAI? Create an account"}</Link>}
      <p className="auth-note">{signup ? "Creating an account doesn’t submit an event application." : "Your application and portal pass live in your account."}</p>
    </section>
  );
}
