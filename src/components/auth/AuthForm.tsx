"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import type { AuthMode } from "./AuthScreen";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const signup = mode === "signup";
  const [reset, setReset] = useState(false);
  const [message, setMessage] = useState("");
  const password = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLInputElement>(null);

  function checkConfirmation() {
    confirmation.current?.setCustomValidity(
      confirmation.current.value !== password.current?.value ? "Your passwords must match." : "",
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
        <Link href="/login" className={!signup ? "is-selected" : ""} aria-current={!signup ? "page" : undefined}>LOG IN</Link>
        <Link href="/signup" className={signup ? "is-selected" : ""} aria-current={signup ? "page" : undefined}>SIGN UP</Link>
      </nav>
      <h2 id="auth-title">{reset ? "RESET YOUR PASSWORD" : signup ? "CREATE YOUR ACCOUNT" : "ENTER THE PORTAL"}</h2>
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
        {!reset && <label className="auth-field" htmlFor="auth-password">
          <span>Password</span>
          <input ref={password} id="auth-password" name="password" type="password" autoComplete={signup ? "new-password" : "current-password"}
            placeholder={signup ? "Create a password" : "Enter your password"} minLength={signup ? 8 : undefined}
            aria-describedby={signup ? "password-hint" : undefined} onChange={checkConfirmation} required />
          {signup && <small id="password-hint">Use at least 8 characters.</small>}
        </label>}
        {signup && <label className="auth-field" htmlFor="auth-confirm-password">
          <span>Confirm password</span>
          <input ref={confirmation} id="auth-confirm-password" name="confirmPassword" type="password" autoComplete="new-password"
            placeholder="Re-enter your password" minLength={8} onChange={checkConfirmation} required />
        </label>}
        {!signup && !reset && <button type="button" className="auth-forgot" onClick={() => { setReset(true); setMessage(""); }}>Forgot password?</button>}
        {signup && <label className="auth-agreement">
          <input type="checkbox" name="terms" required />
          <span>I agree to the Terms &amp; Conditions and Privacy Policy.</span>
        </label>}
        <button className="auth-submit" type="submit">{reset ? "SEND RESET LINK" : signup ? "CREATE ACCOUNT" : "LOG IN"}</button>
        {message && <p className="auth-message" role="status">{message}</p>}
      </form>
      {reset
        ? <button type="button" className="auth-switch" onClick={() => { setReset(false); setMessage(""); }}>Back to log in</button>
        : <Link className="auth-switch" href={signup ? "/login" : "/signup"}>{signup ? "Already have an account? Log in" : "New to HackAI? Create an account"}</Link>}
      <p className="auth-note">{signup ? "Creating an account doesn’t submit an event application." : "Your application and portal pass live in your account."}</p>
    </section>
  );
}
