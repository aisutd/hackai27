"use client";

import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth, useSignIn, useSignUp } from "@clerk/nextjs";
import { Art } from "@/components/Art";
import { Backdrop } from "@/components/Backdrop";
import { Effects } from "@/components/Effects";
import { RansomHeading } from "@/components/RansomHeading";
import { KrackleArt } from "@/components/apply/ApplyArt";
import { MOTION } from "@/data/site";
import {
  toFieldErrors,
  type AuthField,
  type AuthFieldErrors,
} from "@/lib/clerk-errors";
import "./auth.css";

export type AuthMode = "login" | "signup";

type View = "form" | "verify-signup" | "reset-request" | "reset-code";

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

function safeRedirectTarget(
  raw: string | null | undefined,
  fallback = "/",
): string {
  if (!raw) return fallback;

  let value = raw.trim();
  // Decode once if percent-encoded (handles %3A%2F%2F or %3A%2F)
  try {
    if (/%[0-9A-Fa-f]{2}/.test(value)) {
      value = decodeURIComponent(value);
    }
  } catch {
    // keep raw if malformed
  }

  // Already a relative path
  if (value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }

  // Repair accidental single-slash scheme like "https:/2027.hackai.org/apply"
  const normalized = value.replace(/^(https?:)\/([^/])/, "$1//$2");

  try {
    const parsed = new URL(normalized);
    const allowedHosts = new Set<string>(["2027.hackai.org"]);
    if (typeof window !== "undefined") {
      allowedHosts.add(window.location.host);
    }
    if (allowedHosts.has(parsed.host)) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}` || fallback;
    }
  } catch {
    return fallback;
  }

  return fallback;
}

function buildAuthHref(
  path: "/login" | "/signup",
  targetRedirect: string,
  email?: string,
) {
  const params = new URLSearchParams();
  const safeTarget = safeRedirectTarget(targetRedirect, "/");
  if (safeTarget !== "/") {
    params.set("redirect_url", safeTarget);
  }
  const trimmedEmail = email?.trim();
  if (trimmedEmail) {
    params.set("email", trimmedEmail);
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

function CaptchaSlot() {
  return <div id="clerk-captcha" />;
}

interface AuthScreenProps {
  mode: AuthMode;
  redirectUrl?: string;
}

function AuthScreenInner({ mode, redirectUrl }: AuthScreenProps) {
  const { isLoaded: authLoaded, isSignedIn } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { signUp } = useSignUp();
  const { signIn } = useSignIn();

  const urlMode = searchParams.get("mode");
  const propSignup = mode === "signup";
  const initialSignup =
    urlMode === "login" || urlMode === "reset"
      ? false
      : urlMode === "signup"
        ? true
        : propSignup;

  const targetRedirect = safeRedirectTarget(
    searchParams.get("redirect_url") ?? redirectUrl,
    "/",
  );

  const [signup, setSignup] = useState(initialSignup);
  const [view, setView] = useState<View>(
    urlMode === "reset" ? "reset-request" : "form",
  );
  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [code, setCode] = useState("");
  const [codeVerified, setCodeVerified] = useState(false);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});

  const passwordRef = useRef<HTMLInputElement>(null);
  const newPasswordRef = useRef<HTMLInputElement>(null);
  const confirmationRef = useRef<HTMLInputElement>(null);
  const didMountRef = useRef(false);

  const [tilt, setTilt] = useState<{
    button: number;
    direction: "left" | "right";
    rotated: boolean;
    glitch: "enter" | "leave" | null;
  } | null>(null);
  const [headingGlitch, setHeadingGlitch] = useState(false);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    setSignup(propSignup);
    setView(urlMode === "reset" ? "reset-request" : "form");
    setConfirmPassword("");
    setFieldErrors({});
    setMessage("");
  }, [propSignup, urlMode]);

  // Redirect already-signed-in visitors out of /login and /signup:
  useEffect(() => {
    if (!authLoaded || !isSignedIn) return;
    if (view === "verify-signup" || view === "reset-code") return;
    router.replace(targetRedirect);
  }, [authLoaded, isSignedIn, view, router, targetRedirect]);

  const loginHref = buildAuthHref("/login", targetRedirect, email);
  const signupHref = buildAuthHref("/signup", targetRedirect, email);

  useEffect(() => {
    router.prefetch(signup ? loginHref : signupHref);
  }, [router, signup, loginHref, signupHref]);

  useEffect(() => {
    if (!MOTION || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timers = new Set<number>();
    const later = (fn: () => void, delay: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, delay);
      timers.add(id);
    };
    const tiltButton = () => {
      if (document.hidden) {
        later(tiltButton, 6000);
        return;
      }
      const hold = 4800 + Math.random() * 3200;
      setTilt({
        button: Math.floor(Math.random() * 3),
        direction: Math.random() < 0.5 ? "left" : "right",
        rotated: false,
        glitch: "enter",
      });
      later(() => setTilt((c) => c && { ...c, rotated: true }), 140);
      later(() => setTilt((c) => c && { ...c, glitch: null }), 320);
      later(() => setTilt((c) => c && { ...c, glitch: "leave" }), hold);
      later(() => setTilt((c) => c && { ...c, rotated: false }), hold + 140);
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
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  const title =
    view === "reset-request" || view === "reset-code"
      ? "RESET YOUR PASSWORD"
      : view === "verify-signup"
        ? "VERIFY YOUR EMAIL"
        : signup
          ? "CREATE YOUR ACCOUNT"
          : "ENTER THE PORTAL";

  const alternateTitle =
    view === "reset-request" || view === "reset-code"
      ? "RECOVER YOUR ACCESS"
      : view === "verify-signup"
        ? "CHECK YOUR INBOX"
        : signup
          ? "JOIN THE MULTIVERSE"
          : "WELCOME BACK, HERO";

  function buttonMotion(button: number) {
    return {
      "data-auth-tilt":
        tilt?.button === button && tilt.rotated ? tilt.direction : undefined,
      "data-auth-glitch":
        tilt?.button === button ? (tilt.glitch ?? undefined) : undefined,
    };
  }

  const clearError = (field: AuthField) =>
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      delete next.form;
      return next;
    });

  function syncConfirmationValidity(nextPassword: string, nextConfirm: string) {
    if (!confirmationRef.current) return;
    confirmationRef.current.setCustomValidity(
      nextConfirm !== nextPassword ? "Your passwords must match." : "",
    );
  }

  const clearResetState = () => {
    setCode("");
    setNewPassword("");
    setCodeVerified(false);
    setMessage("");
    setFieldErrors({});
    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowNewPassword(false);
  };

  const goToTargetRedirect = () => {
    window.location.assign(targetRedirect);
  };

  const handleSignUpSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!signUp) return;

    if (password !== confirmPassword) {
      syncConfirmationValidity(password, confirmPassword);
      confirmationRef.current?.reportValidity();
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setMessage("");

    const { error } = await signUp.password({ emailAddress: email, password });
    if (error) {
      setFieldErrors(
        toFieldErrors(error, "Something went wrong. Please try again."),
      );
      setSubmitting(false);
      return;
    }

    const { error: codeError } = await signUp.verifications.sendEmailCode();
    if (codeError) {
      setFieldErrors(
        toFieldErrors(
          codeError,
          "Couldn't send a verification code. Please try again.",
        ),
      );
      setSubmitting(false);
      return;
    }

    setView("verify-signup");
    setSubmitting(false);
  };

  const handleVerifySubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!signUp) return;
    setSubmitting(true);
    setFieldErrors({});

    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) {
      setFieldErrors(
        toFieldErrors(
          error,
          "That code didn't work; double-check it and try again.",
        ),
      );
      setSubmitting(false);
      return;
    }

    if (signUp.status === "complete") {
      await signUp.finalize({ navigate: goToTargetRedirect });
    } else {
      setFieldErrors({ form: "Couldn't complete sign-up. Please try again." });
      setSubmitting(false);
    }
  };

  const handleResendSignUpCode = async () => {
    if (!signUp) return;
    setSubmitting(true);
    setFieldErrors({});
    setMessage("");

    const { error } = await signUp.verifications.sendEmailCode();
    if (error) {
      setFieldErrors(
        toFieldErrors(error, "Couldn't resend code. Please try again."),
      );
    } else {
      setMessage(`A new code was sent to ${email}`);
    }
    setSubmitting(false);
  };

  const handleLoginSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!signIn) return;
    setSubmitting(true);
    setFieldErrors({});
    setMessage("");

    const { error } = await signIn.password({ identifier: email, password });
    if (error) {
      setFieldErrors(toFieldErrors(error, "Incorrect email or password."));
      setSubmitting(false);
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize({ navigate: goToTargetRedirect });
    } else {
      setFieldErrors({
        form: "Additional verification is required, which isn't supported yet.",
      });
      setSubmitting(false);
    }
  };

  const sendResetCode = async () => {
    if (!signIn) return false;

    const { error: createError } = await signIn.create({ identifier: email });
    if (createError) {
      setFieldErrors(
        toFieldErrors(
          createError,
          "We couldn't find an account with that email.",
        ),
      );
      return false;
    }

    const { error } = await signIn.resetPasswordEmailCode.sendCode();
    if (error) {
      setFieldErrors(
        toFieldErrors(error, "Couldn't send a reset code. Please try again."),
      );
      return false;
    }
    return true;
  };

  const handleResetRequestSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!signIn) return;
    setSubmitting(true);
    setFieldErrors({});
    setMessage("");

    if (await sendResetCode()) {
      setView("reset-code");
    }
    setSubmitting(false);
  };

  const handleResendResetCode = async () => {
    if (!signIn) return;
    setSubmitting(true);
    setFieldErrors({});
    setMessage("");
    setCode("");
    setCodeVerified(false);

    if (await sendResetCode()) {
      setMessage(`New code sent to ${email}`);
    }
    setSubmitting(false);
  };

  const handleResetSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!signIn) return;
    setSubmitting(true);
    setFieldErrors({});
    setMessage("");

    if (!codeVerified) {
      const { error } = await signIn.resetPasswordEmailCode.verifyCode({ code });
      if (error) {
        setFieldErrors(
          toFieldErrors(
            error,
            "That code didn't work; double-check it and try again.",
          ),
        );
        setSubmitting(false);
        return;
      }
      setCodeVerified(true);
    }

    const { error } = await signIn.resetPasswordEmailCode.submitPassword({
      password: newPassword,
      signOutOfOtherSessions: true,
    });
    if (error) {
      setFieldErrors(
        toFieldErrors(
          error,
          "Couldn't set that password. Please try another one.",
        ),
      );
      setSubmitting(false);
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize({ navigate: goToTargetRedirect });
    } else {
      setFieldErrors({
        form: "Additional verification is required, which isn't supported yet.",
      });
      setSubmitting(false);
    }
  };

  const backToLogin = async () => {
    clearResetState();
    setView("form");
    setSignup(false);
    await signIn?.reset();
    router.replace(loginHref);
  };

  const backToSignUp = async () => {
    clearResetState();
    setView("form");
    setSignup(true);
    await signUp?.reset();
    router.replace(signupHref);
  };

  const formError = fieldErrors.form;

  return (
    <div className="auth-page">
      <Backdrop />
      <header className="auth-header">
        <Link href="/" className="auth-logo" aria-label="HackAI home">
          <Image
            src="/assets/hackai-logo-v2.png"
            alt=""
            width={1774}
            height={946}
            sizes="120px"
            priority
          />
        </Link>
        <Link href="/" className="auth-back">
          BACK TO EVENT
        </Link>
      </header>

      <main className="auth-layout" id="main">
        <section
          className="auth-intro"
          data-nexus="auth"
          data-motion-panel
          aria-label={signup ? "Your next chapter" : "Welcome back"}
        >
          <p className="auth-eyebrow auth-desktop">FEB 20–21 · UT DALLAS</p>
          <p className="auth-eyebrow auth-mobile">HACKAI 2027 / YOUR PORTAL</p>
          <div className="auth-desktop">
            <RansomHeading
              text={signup ? "YOUR NEXT CHAPTER." : "WELCOME BACK!"}
              as="h1"
              variant="auth"
              className="auth-cutout"
            />
            <p className="auth-intro-title">
              {signup
                ? "Every hero starts somewhere."
                : "Your universe is waiting."}
            </p>
            <p className="auth-intro-copy">
              {signup
                ? "Create your account, apply to HackAI, and build something out of this world."
                : "Log in to check your application, find your portal pass, and get ready for HackAI."}
            </p>
            <div className="auth-vignette" aria-hidden="true">
              <Art name="Portal4" className="auth-portal" eager />
              <KrackleArt className="auth-krackle" />
            </div>
          </div>
          <div className="auth-mobile">
            <RansomHeading
              text={signup ? "SIGN UP" : "LOG IN"}
              as="h1"
              variant="auth"
              className="auth-cutout"
            />
          </div>
        </section>

        <section className="auth-paper" aria-labelledby="auth-title">
          <p className="auth-caption">
            {signup ? "ISSUE 01 / A NEW BEGINNING" : "RETURNING HERO / ACCESS FILE"}
          </p>

          {(() => {
                  {console.log({ raw: searchParams.get("redirect_url"), targetRedirect, signupHref })}
                  return null; // Must return null or JSX
          })()}
          <nav className="auth-tabs" aria-label="Account access">
            <Link
              href={loginHref}
              {...buttonMotion(0)}
              className={!signup && view === "form" ? "is-selected" : ""}
              aria-current={!signup && view === "form" ? "page" : undefined}
            >
              LOG IN
            </Link>
            <Link
              href={signupHref}
              {...buttonMotion(1)}
              className={signup && view === "form" ? "is-selected" : ""}
              aria-current={signup && view === "form" ? "page" : undefined}
            >
              SIGN UP
            </Link>
          </nav>

          <h2 id="auth-title" className="auth-form-title" aria-label={title}>
            <span
              className={
                headingGlitch ? "auth-title-base is-hidden" : "auth-title-base"
              }
              aria-hidden="true"
            >
              {title}
            </span>
            {headingGlitch && (
              <span className="auth-title-echo" aria-hidden="true">
                {alternateTitle}
              </span>
            )}
          </h2>

          {view === "verify-signup" && (
            <>
              <p className="auth-description">
                We sent a 6-digit verification code to {email}.
              </p>
              <form onSubmit={handleVerifySubmit} className="auth-form">
                <label className="auth-field" htmlFor="auth-code">
                  <span>Verification code</span>
                  <input
                    id="auth-code"
                    name="code"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="123456"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      clearError("code");
                    }}
                    aria-invalid={Boolean(fieldErrors.code)}
                    required
                  />
                  {fieldErrors.code && (
                    <small role="alert">{fieldErrors.code}</small>
                  )}
                </label>
                {formError && (
                  <p className="auth-message" role="alert">
                    {formError}
                  </p>
                )}
                <button
                  className="auth-submit"
                  {...buttonMotion(2)}
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "VERIFYING..." : "VERIFY EMAIL"}
                </button>
                {message && (
                  <p className="auth-message" role="status">
                    {message}
                  </p>
                )}
              </form>
              <button
                type="button"
                className="auth-forgot"
                onClick={handleResendSignUpCode}
                disabled={submitting}
              >
                Didn&apos;t get it? Send a new code
              </button>
              <button
                type="button"
                className="auth-switch"
                onClick={backToSignUp}
              >
                Back to sign up
              </button>
            </>
          )}

          {view === "reset-request" && (
            <>
              <p className="auth-description">
                Enter your email to receive a 6-digit reset code.
              </p>
              <form onSubmit={handleResetRequestSubmit} className="auth-form">
                <label className="auth-field" htmlFor="reset-email">
                  <span>Email</span>
                  <input
                    id="reset-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError("email");
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    required
                  />
                  {fieldErrors.email && (
                    <small role="alert">{fieldErrors.email}</small>
                  )}
                </label>
                {formError && (
                  <p className="auth-message" role="alert">
                    {formError}
                  </p>
                )}
                <button
                  className="auth-submit"
                  {...buttonMotion(2)}
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "SENDING..." : "SEND RESET CODE"}
                </button>
              </form>
              <button
                type="button"
                className="auth-switch"
                onClick={backToLogin}
              >
                Back to log in
              </button>
            </>
          )}

          {view === "reset-code" && (
            <>
              <p className="auth-description">
                Enter the code sent to {email} and choose a new password.
              </p>
              <form onSubmit={handleResetSubmit} className="auth-form">
                <label className="auth-field" htmlFor="reset-code">
                  <span>Reset code</span>
                  <input
                    id="reset-code"
                    name="code"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="123456"
                    value={code}
                    disabled={codeVerified}
                    onChange={(e) => {
                      setCode(e.target.value);
                      clearError("code");
                    }}
                    aria-invalid={Boolean(fieldErrors.code)}
                    required
                  />
                  {fieldErrors.code && (
                    <small role="alert">{fieldErrors.code}</small>
                  )}
                </label>
                <div className="auth-field">
                  <label htmlFor="reset-new-password">New password</label>
                  <div className="auth-password-wrap">
                    <input
                      ref={newPasswordRef}
                      id="reset-new-password"
                      name="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Enter a new password"
                      minLength={8}
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        clearError("password");
                      }}
                      aria-invalid={Boolean(fieldErrors.password)}
                      required
                    />
                    <button
                      type="button"
                      className="auth-password-toggle"
                      data-1p-ignore
                      data-lpignore="true"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      aria-label={showNewPassword ? "Hide new password" : "Show new password"}
                      aria-pressed={showNewPassword}
                    >
                      <EyeIcon open={showNewPassword} />
                    </button>
                  </div>
                  {fieldErrors.password && <small role="alert">{fieldErrors.password}</small>}
                </div>
                {formError && (
                  <p className="auth-message" role="alert">
                    {formError}
                  </p>
                )}
                <button
                  className="auth-submit"
                  {...buttonMotion(2)}
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "RESETTING..." : "RESET PASSWORD"}
                </button>
                {message && (
                  <p className="auth-message" role="status">
                    {message}
                  </p>
                )}
              </form>
              <button
                type="button"
                className="auth-forgot"
                onClick={handleResendResetCode}
                disabled={submitting}
              >
                Didn&apos;t get it? Send a new code
              </button>
              <button
                type="button"
                className="auth-switch"
                onClick={backToLogin}
              >
                Back to log in
              </button>
            </>
          )}

          {view === "form" && (
            <>
              <p className="auth-description">
                {signup
                  ? "One account. Your entire HackAI journey."
                  : "Good to see you again. Pick up where you left off."}
              </p>

              <form
                onSubmit={signup ? handleSignUpSubmit : handleLoginSubmit}
                className="auth-form"
              >
                <label className="auth-field" htmlFor="auth-email">
                  <span>Email</span>
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError("email");
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    required
                  />
                  {fieldErrors.email && (
                    <small role="alert">{fieldErrors.email}</small>
                  )}
                </label>

                <div className="auth-field">
                  <label htmlFor="auth-password">Password</label>
                  <div className="auth-password-wrap">
                    <input
                      ref={passwordRef}
                      id="auth-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={signup ? "new-password" : "current-password"}
                      placeholder={
                        signup ? "Create a password" : "Enter your password"
                      }
                      minLength={8}
                      value={password}
                      onChange={(e) => {
                        const next = e.target.value;
                        setPassword(next);
                        clearError("password");
                        if (signup) {
                          syncConfirmationValidity(next, confirmPassword);
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.password)}
                      required
                    />
                    <button
                      type="button"
                      className="auth-password-toggle"
                      data-1p-ignore
                      data-lpignore="true"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                    >
                      <EyeIcon open={showPassword} />
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <small role="alert">{fieldErrors.password}</small>
                  )}
                </div>

                {signup && (
                  <div className="auth-field">
                    <label htmlFor="auth-confirm-password">Confirm password</label>
                    <div className="auth-password-wrap">
                      <input
                        ref={confirmationRef}
                        id="auth-confirm-password"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Re-enter your password"
                        minLength={8}
                        value={confirmPassword}
                        onChange={(e) => {
                          const next = e.target.value;
                          setConfirmPassword(next);
                          syncConfirmationValidity(password, next);
                        }}
                        required
                      />
                      <button
                        type="button"
                        className="auth-password-toggle"
                        data-1p-ignore
                        data-lpignore="true"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        aria-pressed={showConfirmPassword}
                      >
                        <EyeIcon open={showConfirmPassword} />
                      </button>
                    </div>
                  </div>
                )}

                {!signup && (
                  <button
                    type="button"
                    className="auth-forgot"
                    onClick={() => {
                      clearResetState();
                      setView("reset-request");
                    }}
                  >
                    Forgot password?
                  </button>
                )}

                {signup && (
                  <label className="auth-agreement">
                    <input type="checkbox" name="terms" required />
                    <span>
                      I agree to the Terms &amp; Conditions and Privacy Policy.
                    </span>
                  </label>
                )}

                <CaptchaSlot />

                <button
                  className="auth-submit"
                  {...buttonMotion(2)}
                  type="submit"
                  disabled={submitting}
                >
                  {submitting
                    ? "ENLISTING..."
                    : signup
                      ? "CREATE ACCOUNT"
                      : "LOG IN"}
                </button>

                {formError && (
                  <p className="auth-message" role="alert">
                    {formError}
                  </p>
                )}
                {message && (
                  <p className="auth-message" role="status">
                    {message}
                  </p>
                )}
              </form>

              <Link className="auth-switch" href={signup ? loginHref : signupHref}>
                {signup
                  ? "Already have an account? Log in"
                  : "New to HackAI? Create an account"}
              </Link>
              <p className="auth-note">
                {signup
                  ? "Creating an account doesn’t submit an event application."
                  : "Your application and portal pass live in your account."}
              </p>
            </>
          )}
        </section>
      </main>

      <footer className="auth-footer">
        <span>HACKAI / 2027</span>
        <span>HELP HACK THE MULTIVERSE</span>
      </footer>
      <Effects key={mode} parallax={false} />
    </div>
  );
}

export function AuthScreen({ mode, redirectUrl }: AuthScreenProps) {
  return (
    <Suspense
      fallback={
        <div className="auth-page">
          <section className="auth-paper" aria-hidden="true" />
        </div>
      }
    >
      <AuthScreenInner mode={mode} redirectUrl={redirectUrl} />
    </Suspense>
  );
}