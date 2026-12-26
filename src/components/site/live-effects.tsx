"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect } from "react";

/** Page-wide extras: the reading progress bar and the glow that follows the cursor on cards. */
export function LiveEffects() {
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
    </>
  );
}
