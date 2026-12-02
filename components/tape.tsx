"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_WORDS = ["UMM, TASTYYYY", "o pui de-un pui", "2 ore în rotisor", "sos făcut în casă", "din 2002", "pui românesc"];

/**
 * The yolk tape: a marquee of shouts, slightly rotated, like deli tape across
 * the page. It runs faster while the page scrolls and calms down after.
 */
export function Tape({
  words = DEFAULT_WORDS,
  className,
  tone = "yolk",
  tilt = -2.5,
  reverse,
}: {
  words?: string[];
  className?: string;
  tone?: "yolk" | "ink" | "crimson";
  tilt?: number;
  reverse?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    let lastT = 0;
    let boost = 0;
    let offset = 0;
    let frame = 0;
    const direction = reverse ? 1 : -1;
    /* Pixels per second at rest; scrolling adds up to ~6x. */
    const base = 70;
    const tick = (time: number) => {
      const dt = lastT ? Math.min((time - lastT) / 1000, 0.05) : 0;
      lastT = time;
      const y = window.scrollY;
      boost = boost * 0.92 + Math.min(Math.abs(y - lastY), 90) * 0.08;
      lastY = y;
      const half = el.scrollWidth / 2;
      offset = (offset + direction * base * (1 + boost / 8) * dt) % half;
      if (offset > 0) offset -= half;
      el.style.transform = `translate3d(${offset}px,0,0)`;
      frame = requestAnimationFrame(tick);
    };
    /* Only tick while on screen. */
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      lastT = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reverse]);

  const tones = {
    yolk: "bg-yolk text-ink",
    ink: "bg-ink text-yolk",
    crimson: "bg-crimson text-mujdei",
  };

  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="flex items-center">
          <span className={cn("px-6 whitespace-nowrap", i % 2 ? "type-script text-[1.65rem] md:text-[2.1rem]" : "type-h3 text-[1.6rem] md:text-[2.2rem]")}>
            {word}
          </span>
          <Star />
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={cn("relative z-10 -mx-4 overflow-hidden border-y-[3px] border-ink py-3 md:py-4", tones[tone], className)}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div ref={track} className="flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </div>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
      <path d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4Z" fill="currentColor" />
    </svg>
  );
}
