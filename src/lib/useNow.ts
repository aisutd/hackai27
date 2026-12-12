"use client";

import { useSyncExternalStore } from "react";

// One shared 1s clock. Snapshot is whole seconds so it is stable between reads;
// the server snapshot is null, so the first client render matches the static HTML.
let second = 0;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!timer) {
    second = Math.floor(Date.now() / 1000);
    timer = setInterval(() => {
      second = Math.floor(Date.now() / 1000);
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(cb);
    if (!listeners.size) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

export function useNowSeconds(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => second || Math.floor(Date.now() / 1000),
    () => null,
  );
}
