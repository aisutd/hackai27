"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import "./desktop/styles.css";
import "./mobile/styles.css";
import "./profile.css";

const Desktop = dynamic(() => import("./desktop/App"), { ssr: false });
const Mobile = dynamic(() => import("./mobile/App"), { ssr: false });
const query = "(max-width: 767px)";
function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function getSnapshot() { return window.matchMedia(query).matches; }
function getServerSnapshot() { return false; }

export default function ResponsivePage() {
  const mobile = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <div className={mobile ? "design-profile-mobile" : "design-profile-desktop"}>
    {mobile ? <Mobile /> : <Desktop />}
  </div>;
}
