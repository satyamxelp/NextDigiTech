"use client";

import { Pause, Play } from "lucide-react";
import { setPaused, useMotionState } from "@/lib/motion";

export function PauseMotion() {
  const state = useMotionState();
  if (state !== "on" && state !== "paused") return null;
  const label = state === "on" ? "Pause animations" : "Play animations";
  return (
    <button
      type="button"
      onClick={() => setPaused(state === "on")}
      aria-label={label}
      title={label}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-300 hover:border-brand-400/60 hover:text-white"
    >
      {state === "on" ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
    </button>
  );
}
