"use client";

import { MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { useMotionState } from "@/lib/motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  const motion = useMotionState();

  // CSS animations read this attribute.
  useEffect(() => {
    document.documentElement.dataset.motion = motion === "paused" ? "off" : "on";
  }, [motion]);

  return <MotionConfig reducedMotion={motion === "paused" ? "always" : "user"}>{children}</MotionConfig>;
}
