"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useMotionState } from "@/lib/motion";

const CONTROL = "inline-flex size-11 items-center justify-center rounded-full border border-line bg-ink-900 text-white transition hover:border-brand-400/60";

/** A scroll-snap row: swiping is native, and this adds arrows, dots, keys and a slow autoplay. */
export function Carousel({ children, count }: { children: ReactNode; count: number }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [positions, setPositions] = useState(1);
  const [paused, setPaused] = useState(false);
  const [busy, setBusy] = useState(false); // pointer or keyboard focus is on the carousel
  const motion = useMotionState();

  const step = () => {
    const [first, second] = (track.current?.children ?? []) as unknown as HTMLElement[];
    return first ? (second ? second.offsetLeft - first.offsetLeft : first.offsetWidth) : 0;
  };

  const measure = useCallback(() => {
    const list = track.current;
    const size = step();
    if (!list || !size) return;
    const perView = Math.max(1, Math.round(list.clientWidth / size));
    setPositions(Math.max(1, count - perView + 1));
    setIndex(Math.round(list.scrollLeft / size));
  }, [count]);

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, [measure]);

  const go = useCallback(
    (next: number) => {
      const target = (next + positions) % positions;
      track.current?.scrollTo({ left: target * step(), behavior: motion === "on" ? "smooth" : "auto" });
    },
    [positions, motion],
  );

  const playing = motion === "on" && !paused && positions > 1;
  useEffect(() => {
    if (!playing || busy) return;
    const timer = window.setTimeout(() => go(index + 1), 6000);
    return () => window.clearTimeout(timer);
  }, [playing, busy, index, go]);

  function onKeyDown(event: KeyboardEvent) {
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    event.preventDefault();
    go(index + move);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onPointerEnter={(event) => event.pointerType === "mouse" && setBusy(true)}
      onPointerLeave={() => setBusy(false)}
      onPointerDown={() => setBusy(true)}
      onFocus={() => setBusy(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setBusy(false)}
    >
      <ul
        ref={track}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onScroll={measure}
        aria-label="Testimonials, use the left and right arrow keys"
        className="relative -my-2 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      {positions > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous testimonial" className={CONTROL}>
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          {/* Six dots do not fit beside the buttons on a phone, so small screens get a count. */}
          <p className="min-w-12 text-center text-sm font-medium text-slate-400 tabular-nums sm:hidden">
            {index + 1} / {positions}
          </p>
          <div className="hidden sm:flex">
            {Array.from({ length: positions }, (_, i) => (
              <button key={i} type="button" onClick={() => go(i)} aria-label={`Go to position ${i + 1}`} aria-current={i === index} className="group inline-flex h-11 w-7 items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-slate-500/40 transition-all group-aria-[current=true]:w-5 group-aria-[current=true]:bg-brand-600" />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next testimonial" className={CONTROL}>
            <ArrowRight className="size-4" aria-hidden />
          </button>
          {(motion === "on" || motion === "paused") && (
            <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} disabled={motion === "paused"} className={`${CONTROL} disabled:opacity-50`}>
              {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
