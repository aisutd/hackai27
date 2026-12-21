"use client";

import { useEffect, useState, useSyncExternalStore, type ComponentType } from "react";
import "./profile.css";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia(MOBILE_QUERY);
  if (media.addEventListener) {
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
  }
  media.addListener(callback);
  return () => media.removeListener(callback);
}

function getSnapshot() {
  return typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export default function ResponsivePage() {
  const mobile = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [View, setView] = useState<ComponentType | null>(null);

  useEffect(() => {
    let active = true;
    const load = mobile
      ? Promise.all([import("./mobile/styles.css"), import("./mobile/App")]).then(([, m]) => m.default)
      : Promise.all([import("./desktop/styles.css"), import("./desktop/App")]).then(([, m]) => m.default);

    load.then((Component) => {
      if (active) setView(() => Component);
    });

    return () => {
      active = false;
    };
  }, [mobile]);

  return (
    <div
      data-viewport={mobile ? "mobile" : "desktop"}
      className={`${mobile ? "design-profile-mobile" : "design-profile-desktop"} flex min-h-full w-full flex-1 flex-col`}
    >
      {View ? <View /> : <div className="min-h-[70dvh] w-full flex-1" aria-busy="true" />}
    </div>
  );
}