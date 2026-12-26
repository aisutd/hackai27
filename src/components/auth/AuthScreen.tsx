"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth, useClerk, useSignIn, useSignUp } from "@clerk/nextjs";
import { Art } from "@/components/Art";
import { Backdrop } from "@/components/Backdrop";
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

type View =
  | "form"
  | "verify-signup"
  | "verify-second-factor"
  | "reset-request"
  | "reset-code";

type SecondFactorStrategy =
  | "email_code"
  | "phone_code"
  | "totp"
  | "backup_code"
  | "email_link";

type SignInFactor = {
  strategy?: string;
  safeIdentifier?: string;
};

type ClerkResult = { error?: unknown };

type SignInCompat = {
  status?: string | null;
  createdSessionId?: string | null;
  supportedSecondFactors?: readonly SignInFactor[];
  prepareSecondFactor?: (params: {
    strategy: SecondFactorStrategy;
  }) => Promise<ClerkResult>;
  finalize?: (opts?: { navigate?: () => void }) => Promise<void>;
  emailCode?: {
    sendCode?: () => Promise<ClerkResult>;
    verify?: (params: { code: string }) => Promise<ClerkResult>;
  };
  phoneCode?: {
    sendCode?: () => Promise<ClerkResult>;
    verify?: (params: { code: string }) => Promise<ClerkResult>;
  };
  sendEmailCode?: () => Promise<ClerkResult>;
  verifyEmailCode?: (params: { code: string }) => Promise<ClerkResult>;
  sendEmailLink?: (params?: { redirectUrl?: string }) => Promise<ClerkResult>;
  sendMFAEmailCode?: () => Promise<ClerkResult>;
  verifyMFAEmailCode?: (params: { code: string }) => Promise<ClerkResult>;
  sendMFAPhoneCode?: () => Promise<ClerkResult>;
  verifyMFAPhoneCode?: (params: { code: string }) => Promise<ClerkResult>;
  verifyTOTP?: (params: { code: string }) => Promise<ClerkResult>;
  verifyBackupCode?: (params: { code: string }) => Promise<ClerkResult>;
  mfa?: {
    sendEmailCode?: () => Promise<ClerkResult>;
    sendEmailLink?: (params?: { redirectUrl?: string }) => Promise<ClerkResult>;
    verifyTOTP?: (params: { code: string }) => Promise<ClerkResult>;
    verifyPhoneCode?: (params: { code: string }) => Promise<ClerkResult>;
    verifyBackupCode?: (params: { code: string }) => Promise<ClerkResult>;
  };
};

const DEFAULT_ALLOWED_HOSTS = new Set(["2027.hackai.org"]);
const AUTH_LOOP_PATHS = new Set(["/login", "/signup", "/auth"]);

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

function isAuthLoopPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return AUTH_LOOP_PATHS.has(normalized);
}

function safeRedirectTarget(
  raw: string | null | undefined,
  fallback = "/",
  allowedHosts: ReadonlySet<string> = DEFAULT_ALLOWED_HOSTS,
): string {
  if (!raw) return fallback;

  let value = raw.trim();
  try {
    if (/%[0-9A-Fa-f]{2}/.test(value)) {
      value = decodeURIComponent(value);
    }
  } catch {
    // keep raw if malformed
  }

  if (value.startsWith("/") && !value.startsWith("//")) {
    const pathOnly = value.split(/[?#]/, 1)[0] ?? "/";
    return isAuthLoopPath(pathOnly) ? fallback : value;
  }

  const normalized = value.replace(/^(https?:)\/([^/])/, "$1//$2");

  try {
    const parsed = new URL(normalized);
    if (allowedHosts.has(parsed.host) && !isAuthLoopPath(parsed.pathname)) {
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
  allowedHosts: ReadonlySet<string> = DEFAULT_ALLOWED_HOSTS,
) {
  const params = new URLSearchParams();
  const safeTarget = safeRedirectTarget(targetRedirect, "/", allowedHosts);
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

function pickSecondFactor(
  factors: readonly SignInFactor[] | undefined,
  preferredOrder: readonly SecondFactorStrategy[],
): SecondFactorStrategy | null {
  if (!factors?.length) return null;
  for (const strategy of preferredOrder) {
    if (factors.some((f) => f.strategy === strategy)) {
      return strategy;
    }
  }
  const first = factors[0]?.strategy as SecondFactorStrategy | undefined;
  return first ?? null;
}

interface AuthScreenProps {
  mode: AuthMode;
  redirectUrl?: string;
  allowedHosts?: string[];
}

function AuthScreenInner({
  mode,
  redirectUrl,
  allowedHosts,
}: AuthScreenProps) {
  const { isLoaded: authLoaded, isSignedIn } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { setActive } = useClerk();
  const { signUp } = useSignUp();
  const { signIn } = useSignIn();

  const hostSet = new Set<string>([
    ...DEFAULT_ALLOWED_HOSTS,
    ...(allowedHosts ?? []),
  ]);

  const urlMode = searchParams.get("mode");
  const propSignup = mode === "signup";
  const initialSignup =
    urlMode === "login" || urlMode === "reset"
      ? false
      : urlMode === "signup"
        ? true
        : propSignup;

  const rawRedirect = redirectUrl ?? searchParams.get("redirect_url");
  const targetRedirect = safeRedirectTarget(rawRedirect, "/", hostSet);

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
  const [secondFactorStatus, setSecondFactorStatus] = useState<
    "needs_client_trust" | "needs_second_factor" | null
  >(null);
  const [secondFactorStrategy, setSecondFactorStrategy] =
    useState<SecondFactorStrategy | null>(null);
  const [supportedStrategies, setSupportedStrategies] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<AuthFieldErrors>({});

  const passwordRef = useRef<HTMLInputElement>(null);
  const newPasswordRef = useRef<HTMLInputElement>(null);
  const confirmationRef = useRef<HTMLInputElement>(null);
  const didMountRef = useRef(false);
  const navigatingRef = useRef(false);
  const lastPreparedRef = useRef<string | null>(null);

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
    setSecondFactorStatus(null);
    setSecondFactorStrategy(null);
    setSupportedStrategies([]);
    setFieldErrors({});
    setMessage("");
  }, [propSignup, urlMode]);

  useEffect(() => {
    if (!authLoaded || !isSignedIn || navigatingRef.current) return;
    if (
      view === "verify-signup" ||
      view === "verify-second-factor" ||
      view === "reset-code"
    ) {
      return;
    }
    navigatingRef.current = true;
    router.replace(targetRedirect);
  }, [authLoaded, isSignedIn, view, router, targetRedirect]);

  const loginHref = buildAuthHref("/login", targetRedirect, email, hostSet);
  const signupHref = buildAuthHref("/signup", targetRedirect, email, hostSet);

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
        : view === "verify-second-factor"
          ? "VERIFY YOUR IDENTITY"
          : signup
            ? "CREATE YOUR ACCOUNT"
            : "ENTER THE PORTAL";

  const alternateTitle =
    view === "reset-request" || view === "reset-code"
      ? "RECOVER YOUR ACCESS"
      : view === "verify-signup"
        ? "CHECK YOUR INBOX"
        : view === "verify-second-factor"
          ? "SECOND-FACTOR CHECK"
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
    lastPreparedRef.current = null;
    setCode("");
    setNewPassword("");
    setCodeVerified(false);
    setSecondFactorStatus(null);
    setSecondFactorStrategy(null);
    setSupportedStrategies([]);
    setMessage("");
    setFieldErrors({});
    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowNewPassword(false);
  };

  const goToTargetRedirect = () => {
    if (navigatingRef.current) return;
    navigatingRef.current = true;
    const destination = targetRedirect.startsWith("/")
      ? `${window.location.origin}${targetRedirect}`
      : targetRedirect;
    window.location.assign(destination);
  };

  const completeSignInSession = async (compat: SignInCompat) => {
    if (compat.finalize) {
      await compat.finalize({ navigate: goToTargetRedirect });
      return;
    }
    if (compat.createdSessionId && setActive) {
      await setActive({ session: compat.createdSessionId });
    }
    goToTargetRedirect();
  };

  const startSecondFactor = async (
    status: "needs_client_trust" | "needs_second_factor",
    preferredStrategy?: SecondFactorStrategy,
  ) => {
    if (!signIn) return false;

    const rawSignIn = signIn as unknown as SignInCompat;
    const factors = rawSignIn.supportedSecondFactors ?? [];
    const strategies = factors
      .map((f) => f.strategy)
      .filter((s): s is string => Boolean(s));
    setSupportedStrategies(strategies);

    const order: SecondFactorStrategy[] =
      status === "needs_client_trust"
        ? ["email_code", "phone_code", "email_link", "totp", "backup_code"]
        : ["totp", "phone_code", "email_code", "backup_code"];

    const chosen = preferredStrategy ?? pickSecondFactor(factors, order);
    const prepKey = `${status}:${chosen ?? "none"}`;

    console.debug("[AuthScreen] startSecondFactor", {
      status,
      chosen,
      strategies,
      prepKey,
      lastPrepared: lastPreparedRef.current,
    });

    if (!preferredStrategy && lastPreparedRef.current === prepKey) {
      setSecondFactorStatus(status);
      setSecondFactorStrategy(chosen);
      setView("verify-second-factor");
      return true;
    }

    lastPreparedRef.current = prepKey;
    setSecondFactorStatus(status);
    setSecondFactorStrategy(chosen);
    setCode("");
    setFieldErrors({});
    setMessage("");

    if (chosen === "email_code" || chosen === "phone_code") {
      let res: ClerkResult | undefined;

      if (typeof rawSignIn.prepareSecondFactor === "function") {
        res = await rawSignIn.prepareSecondFactor({ strategy: chosen });
      } else if (chosen === "email_code") {
        res =
          (status === "needs_second_factor"
            ? await rawSignIn.sendMFAEmailCode?.()
            : await rawSignIn.emailCode?.sendCode?.()) ??
          (await rawSignIn.sendEmailCode?.()) ??
          (await rawSignIn.mfa?.sendEmailCode?.());
      } else if (chosen === "phone_code") {
        res =
          (status === "needs_second_factor"
            ? await rawSignIn.sendMFAPhoneCode?.()
            : await rawSignIn.phoneCode?.sendCode?.()) ??
          (await rawSignIn.mfa?.sendEmailCode?.());
      }

      if (res?.error) {
        lastPreparedRef.current = null;
        setFieldErrors(
          toFieldErrors(
            res.error as Parameters<typeof toFieldErrors>[0],
            "Couldn't send a verification code. Please try again.",
          ),
        );
        return false;
      }

      setMessage(
        chosen === "email_code"
          ? `Enter the verification code sent to ${email}.`
          : "Enter the SMS verification code sent to your phone.",
      );
    } else if (chosen === "email_link") {
      const linkRedirect = targetRedirect.startsWith("/")
        ? `${window.location.origin}${targetRedirect}`
        : targetRedirect;
      const res =
        (await rawSignIn.sendEmailLink?.({ redirectUrl: linkRedirect })) ??
        (await rawSignIn.mfa?.sendEmailLink?.({ redirectUrl: linkRedirect }));

      if (res?.error) {
        lastPreparedRef.current = null;
        setFieldErrors(
          toFieldErrors(
            res.error as Parameters<typeof toFieldErrors>[0],
            "Couldn't send a verification link. Please try again.",
          ),
        );
        return false;
      }

      setMessage(
        `We sent a verification link to ${email}. Open it to finish signing in.`,
      );
    } else if (chosen === "totp") {
      setMessage("Enter the 6-digit code from your authenticator app.");
    } else if (chosen === "backup_code") {
      setMessage("Enter one of your saved backup codes.");
    } else {
      setMessage("Enter your second-factor verification code.");
    }

    setView("verify-second-factor");
    return true;
  };

  const handleSignInStatus = async () => {
    if (!signIn) return;
    const compat = signIn as unknown as SignInCompat;

    console.debug("[AuthScreen] handleSignInStatus", {
      status: compat.status,
      createdSessionId: compat.createdSessionId,
      factors: compat.supportedSecondFactors,
    });

    if (compat.status === "complete") {
      await completeSignInSession(compat);
      setSubmitting(false);
      return;
    }

    if (
      compat.status === "needs_client_trust" ||
      compat.status === "needs_second_factor"
    ) {
      await startSecondFactor(compat.status);
      setSubmitting(false);
      return;
    }

    setFieldErrors({
      form: `Additional verification required (${compat.status ?? "unknown"}), which isn't supported yet.`,
    });
    setSubmitting(false);
  };

  const handleSecondFactorSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!signIn) return;
    setSubmitting(true);
    setFieldErrors({});

    try {
      const rawSignIn = signIn as unknown as SignInCompat & {
        attemptSecondFactor?: (params: { strategy: string; code: string }) => Promise<ClerkResult>;
        verifySecondFactor?: (params: { strategy: string; code: string }) => Promise<ClerkResult>;
      };

      const strategy = secondFactorStrategy ?? "email_code";
      let res: ClerkResult | undefined;

      if (strategy === "email_code") {
        if (secondFactorStatus === "needs_second_factor") {
          res =
            (await rawSignIn.verifyMFAEmailCode?.({ code })) ??
            (await rawSignIn.emailCode?.verify?.({ code })) ??
            (await rawSignIn.verifyEmailCode?.({ code }));
        } else {
          res =
            (await rawSignIn.emailCode?.verify?.({ code })) ??
            (await rawSignIn.verifyEmailCode?.({ code })) ??
            (await rawSignIn.verifyMFAEmailCode?.({ code }));
        }
      } else if (strategy === "phone_code") {
        if (secondFactorStatus === "needs_second_factor") {
          res =
            (await rawSignIn.verifyMFAPhoneCode?.({ code })) ??
            (await rawSignIn.phoneCode?.verify?.({ code })) ??
            (await rawSignIn.mfa?.verifyPhoneCode?.({ code }));
        } else {
          res =
            (await rawSignIn.phoneCode?.verify?.({ code })) ??
            (await rawSignIn.verifyMFAPhoneCode?.({ code })) ??
            (await rawSignIn.mfa?.verifyPhoneCode?.({ code }));
        }
      } else if (strategy === "totp") {
        res =
          (await rawSignIn.verifyTOTP?.({ code })) ??
          (await rawSignIn.mfa?.verifyTOTP?.({ code }));
      } else if (strategy === "backup_code") {
        res =
          (await rawSignIn.verifyBackupCode?.({ code })) ??
          (await rawSignIn.mfa?.verifyBackupCode?.({ code }));
      } else {
        console.error("[AuthScreen] No second-factor verify method on signIn", {
          keys: Object.keys(signIn as object),
          protoKeys: Object.getOwnPropertyNames(Object.getPrototypeOf(signIn) ?? {}),
          strategy,
        });
        setFieldErrors({
          form: "Second-factor verification isn't wired for this Clerk SDK build.",
        });
        return;
      }

      if (res?.error) {
        setFieldErrors(
          toFieldErrors(
            res.error as Parameters<typeof toFieldErrors>[0],
            "That verification code didn't work. Please try again.",
          ),
        );
        return;
      }

      if (rawSignIn.status === "complete") {
        await completeSignInSession(rawSignIn);
        return;
      }

      await handleSignInStatus();
    } finally {
      setSubmitting(false);
    }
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
      setSubmitting(false);
    } else {
      setFieldErrors({
        form: `Sign-up still requires additional steps (${signUp.status ?? "incomplete"}).`,
      });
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
    lastPreparedRef.current = null;
    setSubmitting(true);
    setFieldErrors({});
    setMessage("");

    const { error } = await signIn.password({ identifier: email, password });
    if (error) {
      setFieldErrors(toFieldErrors(error, "Incorrect email or password."));
      setSubmitting(false);
      return;
    }

    await handleSignInStatus();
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

    await handleSignInStatus();
  };

  const backToLogin = async () => {
    navigatingRef.current = false;
    lastPreparedRef.current = null;
    clearResetState();
    setView("form");
    setSignup(false);
    await signIn?.reset();
    router.replace(loginHref);
  };

  const backToSignUp = async () => {
    navigatingRef.current = false;
    lastPreparedRef.current = null;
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

          <p className="auth-notice" role="note">
            <strong>Separate HackAI account:</strong> This is not your AIS portal account, if you are a member. We will link your information internally through your UTD NetID.
          </p>

          <nav className="auth-tabs" aria-label="Account access">
            <Link
              href={loginHref}
              {...buttonMotion(0)}
              className={!signup ? "is-selected" : ""}
              aria-current={!signup && view === "form" ? "page" : undefined}
            >
              LOG IN
            </Link>
            <Link
              href={signupHref}
              {...buttonMotion(1)}
              className={signup ? "is-selected" : ""}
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

          {view === "verify-second-factor" && (
            <>
              <p className="auth-description">
                {message || "Complete second-factor verification to continue."}
              </p>
              {secondFactorStrategy !== "email_link" && (
                <form onSubmit={handleSecondFactorSubmit} className="auth-form">
                  <label className="auth-field" htmlFor="auth-second-factor-code">
                    <span>
                      {secondFactorStrategy === "backup_code"
                        ? "Backup code"
                        : "Verification code"}
                    </span>
                    <input
                      id="auth-second-factor-code"
                      name="secondFactorCode"
                      inputMode={
                        secondFactorStrategy === "backup_code"
                          ? "text"
                          : "numeric"
                      }
                      autoComplete="one-time-code"
                      placeholder={
                        secondFactorStrategy === "backup_code"
                          ? "xxxx-xxxx"
                          : "123456"
                      }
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
                    {submitting ? "VERIFYING..." : "VERIFY & CONTINUE"}
                  </button>
                </form>
              )}
              {(secondFactorStrategy === "email_code" ||
                secondFactorStrategy === "phone_code") &&
                secondFactorStatus && (
                  <button
                    type="button"
                    className="auth-forgot"
                    onClick={() => {
                      lastPreparedRef.current = null;
                      void startSecondFactor(
                        secondFactorStatus,
                        secondFactorStrategy,
                      );
                    }}
                    disabled={submitting}
                  >
                    Resend code
                  </button>
                )}
              {supportedStrategies.length > 1 && secondFactorStatus && (
                <button
                  type="button"
                  className="auth-forgot"
                  onClick={() => {
                    const next = supportedStrategies.find(
                      (s) => s !== secondFactorStrategy,
                    ) as SecondFactorStrategy | undefined;
                    if (next) {
                      lastPreparedRef.current = null;
                      void startSecondFactor(secondFactorStatus, next);
                    }
                  }}
                  disabled={submitting}
                >
                  Try another verification method
                </button>
              )}
              <button
                type="button"
                className="auth-switch"
                onClick={backToLogin}
              >
                Back to log in
              </button>
            </>
          )}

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
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export function AuthScreen({
  mode,
  redirectUrl,
  allowedHosts,
}: AuthScreenProps) {
  return (
    <Suspense
      fallback={
        <div className="auth-page">
          <section className="auth-paper" aria-hidden="true" />
        </div>
      }
    >
      <AuthScreenInner
        mode={mode}
        redirectUrl={redirectUrl}
        allowedHosts={allowedHosts}
      />
    </Suspense>
  );
}