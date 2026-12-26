"use client";

import { useEffect, useRef } from "react";

const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** Counts up once when first seen. The real figure is in the HTML, so it reads correctly without scripts or motion. */
export function CountUp({ value, prefix = "" }: { value: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const show = (n: number) => (element.textContent = prefix + number.format(n));
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 900);
        show(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    seen.observe(element);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      show(value);
    };
  }, [value, prefix]);

  return <span ref={ref}>{prefix + number.format(value)}</span>;
}
