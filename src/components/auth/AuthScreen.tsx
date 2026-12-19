import Link from "next/link";
import Image from "next/image";
import { Art } from "@/components/Art";
import { Backdrop } from "@/components/Backdrop";
import { Effects } from "@/components/Effects";
import { RansomHeading } from "@/components/RansomHeading";
import { KrackleArt } from "@/components/apply/ApplyArt";
import { AuthForm } from "./AuthForm";
import "./auth.css";

export type AuthMode = "login" | "signup";

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const signup = mode === "signup";
  return (
    <div className="auth-page">
      <Backdrop />
      <header className="auth-header">
        <Link href="/" className="auth-logo" aria-label="HackAI home">
          <Image src="/assets/hackai-logo-v2.png" alt="" width={1774} height={946} sizes="120px" priority />
        </Link>
        <Link href="/" className="auth-back">BACK TO EVENT</Link>
      </header>
      <main className="auth-layout" id="main">
        <section className="auth-intro" data-nexus="auth" data-motion-panel aria-label={signup ? "Your next chapter" : "Welcome back"}>
          <p className="auth-eyebrow auth-desktop">FEB 20–21 · UT DALLAS</p>
          <p className="auth-eyebrow auth-mobile">HACKAI 2027 / YOUR PORTAL</p>
          <div className="auth-desktop">
            <RansomHeading text={signup ? "YOUR NEXT CHAPTER." : "WELCOME BACK!"} as="h1" variant="auth" className="auth-cutout" />
            <p className="auth-intro-title">{signup ? "Every hero starts somewhere." : "Your universe is waiting."}</p>
            <p className="auth-intro-copy">{signup
              ? "Create your account, apply to HackAI, and build something out of this world."
              : "Log in to check your application, find your portal pass, and get ready for HackAI."}</p>
            <div className="auth-vignette" aria-hidden="true">
              <Art name="Portal4" className="auth-portal" eager />
              <KrackleArt className="auth-krackle" />
            </div>
          </div>
          <div className="auth-mobile">
            <RansomHeading text={signup ? "SIGN UP" : "LOG IN"} as="h1" variant="auth" className="auth-cutout" />
          </div>
        </section>
        <AuthForm key={mode} mode={mode} />
      </main>
      <footer className="auth-footer">
        <span>HACKAI / 2027</span>
        <span>HELP HACK THE MULTIVERSE</span>
      </footer>
      <Effects key={mode} parallax={false} />
    </div>
  );
}
