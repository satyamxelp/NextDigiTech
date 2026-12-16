"use client";

import { useSyncExternalStore } from "react";

/*
 * One switch for all the moving parts. It follows the operating system's
 * "reduce motion" setting, and visitors can also pause from the page.
 */
const KEY = "nd-motion";
const QUERY = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();
let paused: boolean | null = null;

function isPaused(): boolean {
  if (paused === null) {
    try {
      paused = window.localStorage.getItem(KEY) === "off";
    } catch {
      paused = false;
    }
  }
  return paused;
}

export function setPaused(next: boolean): void {
  paused = next;
  try {
    window.localStorage.setItem(KEY, next ? "off" : "on");
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", listener);
  listeners.add(listener);
  return () => {
    media.removeEventListener("change", listener);
    listeners.delete(listener);
  };
}

export type MotionState = "unknown" | "on" | "paused" | "reduced";

const read = (): MotionState => (window.matchMedia(QUERY).matches ? "reduced" : isPaused() ? "paused" : "on");

/** "unknown" during server rendering and hydration. */
export const useMotionState = () => useSyncExternalStore<MotionState>(subscribe, read, () => "unknown");
