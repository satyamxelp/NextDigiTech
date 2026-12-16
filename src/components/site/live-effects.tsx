"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect } from "react";
import { setPaused, useMotionState } from "@/lib/motion";

/** Page-wide extras: the reading progress bar, the glow that follows the cursor on cards, and the pause button. */
export function LiveEffects() {
  const state = useMotionState();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const card = (event.target as Element).closest?.<HTMLElement>(".spotlight");
        if (!card) return;
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - box.left}px`);
        card.style.setProperty("--my", `${event.clientY - box.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-brand-400" style={{ scaleX: progress }} />
      {(state === "on" || state === "paused") && (
        <button
          type="button"
          onClick={() => setPaused(state === "on")}
          aria-label={state === "on" ? "Pause animations" : "Play animations"}
          title={state === "on" ? "Pause animations" : "Play animations"}
          className="fixed bottom-5 left-5 z-40 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-ink-800/90 text-slate-300 backdrop-blur transition hover:border-brand-400/60 hover:text-white"
        >
          {state === "on" ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        </button>
      )}
    </>
  );
}
