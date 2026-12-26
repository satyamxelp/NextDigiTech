"use client";

import { useEffect, useRef } from "react";
import { useMotionState } from "@/lib/motion";

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const LINK = 130;
const RGB = "52, 211, 153";

/** A slowly drifting network of dots that reaches toward the cursor. Purely decorative. */
export function ParticleField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const moving = useMotionState() === "on";

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    // The dot network costs battery and scroll smoothness on phones, for little to see.
    if (window.matchMedia("(max-width: 47.99rem)").matches) return;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const pointer = { x: -1000, y: -1000 };

    const line = (a: { x: number; y: number }, b: { x: number; y: number }, reach: number, strength: number) => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance >= reach) return;
      context.strokeStyle = `rgba(${RGB}, ${(1 - distance / reach) * strength})`;
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.stroke();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = `rgba(${RGB}, 0.6)`;
      dots.forEach((dot, i) => {
        context.beginPath();
        context.arc(dot.x, dot.y, 1.5, 0, Math.PI * 2);
        context.fill();
        for (let j = i + 1; j < dots.length; j++) line(dot, dots[j]!, LINK, 0.22);
        line(dot, pointer, LINK * 1.5, 0.55);
      });
    };

    const step = () => {
      for (const dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0 || dot.x > width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > height) dot.vy *= -1;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (moving && visible) frame = requestAnimationFrame(step);
      else draw();
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(80, Math.round((width * height) / 14_000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
      }));
      start();
    };

    const onPointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const size = new ResizeObserver(resize);
    size.observe(canvas);
    // No point drawing what has scrolled off screen.
    const seen = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      start();
    });
    seen.observe(canvas);
    if (moving) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [moving]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none size-full ${className}`} />;
}
