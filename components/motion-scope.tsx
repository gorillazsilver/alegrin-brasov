"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One motion engine for every page. Server components only mark elements
 * with data attributes; this wrapper finds them in its subtree and plays:
 *
 *   [data-flip]      letters turn in on the spit (see FlipText)
 *   [data-reveal]    rise and fade, batched as they scroll in
 *   [data-drop]      rubber-hose drop: overshoot, squash, elastic settle
 *   [data-pop]       scale pop with a little twist (stickers, badges)
 *   [data-parallax]  drifts by its value (in %) while it crosses the screen
 *   [data-count]     counts up to its number
 *
 * Elements start hidden through html.m (set in the layout's head script), so
 * nothing flashes before the engine runs. Reduced motion: everything shows,
 * nothing moves.
 */
export function MotionScope({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      (window as unknown as { __motion?: boolean }).__motion = true;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelectorAll("[data-reveal], [data-drop], [data-pop], [data-flip] .ch"), { autoAlpha: 1 });
        scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          el.textContent = el.dataset.count ?? el.textContent;
        });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const fold = window.innerHeight;
        const isAbove = (el: Element) => el.getBoundingClientRect().top < fold * 0.95;

        /* Spit flip, per line. Lines on the first screen play at once. */
        gsap.utils.toArray<HTMLElement>("[data-flip]", scope).forEach((line) => {
          const chars = line.querySelectorAll(".ch");
          const tween = gsap.fromTo(
            chars,
            { autoAlpha: 0, rotateX: -110, y: "0.35em", transformPerspective: 600 },
            {
              autoAlpha: 1,
              rotateX: 0,
              y: 0,
              duration: 0.9,
              ease: "back.out(2.2)",
              stagger: { each: 0.035, from: "start" },
              delay: Number(line.dataset.flipDelay ?? 0),
              paused: true,
            },
          );
          if (isAbove(line)) tween.play();
          else ScrollTrigger.create({ trigger: line, start: "top 88%", once: true, onEnter: () => tween.play() });
        });

        /* Plain reveals, batched so a row arrives together. */
        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]", scope);
        gsap.set(reveals, { autoAlpha: 0, y: 34 });
        ScrollTrigger.batch(reveals, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.08,
              delay: Number((batch[0] as HTMLElement).dataset.reveal || 0),
              clearProps: "transform",
            }),
        });

        /* Rubber-hose drop for cards. */
        const drops = gsap.utils.toArray<HTMLElement>("[data-drop]", scope);
        gsap.set(drops, {
          autoAlpha: 0,
          y: 140,
          scaleX: 0.84,
          scaleY: 1.18,
          rotation: (i: number) => (i % 2 ? 6 : -6),
          transformOrigin: "50% 100%",
        });
        ScrollTrigger.batch(drops, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              keyframes: [
                { autoAlpha: 1, y: -22, rotation: 0, scaleX: 0.92, scaleY: 1.1, duration: 0.34, ease: "power3.out" },
                { y: 0, scaleX: 1.1, scaleY: 0.88, duration: 0.12, ease: "power2.in" },
                { scaleX: 1, scaleY: 1, duration: 0.7, ease: "elastic.out(1.1, 0.4)" },
              ],
              stagger: 0.1,
              onComplete: () => gsap.set(batch, { clearProps: "transform,transformOrigin" }),
            }),
        });

        /* Sticker pops. */
        gsap.utils.toArray<HTMLElement>("[data-pop]", scope).forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, scale: 0.2, rotation: -40 },
            {
              autoAlpha: 1,
              scale: 1,
              rotation: Number(el.dataset.pop || 0),
              duration: 0.8,
              ease: "elastic.out(1, 0.45)",
              delay: isAbove(el) ? 0.6 : 0,
              scrollTrigger: isAbove(el) ? undefined : { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        /* Parallax drift. */
        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((el) => {
          const amount = Number(el.dataset.parallax || 12);
          gsap.fromTo(
            el,
            { yPercent: -amount / 2 },
            {
              yPercent: amount / 2,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* Counters. */
        gsap.utils.toArray<HTMLElement>("[data-count]", scope).forEach((el) => {
          const target = Number(el.dataset.count);
          const state = { value: 0 };
          el.textContent = "0";
          gsap.to(state, {
            value: target,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(state.value));
            },
          });
        });
      });

      /* Images and fonts change heights after load; re-measure once. */
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });
      document.fonts?.ready.then(refresh);
      return () => {
        window.removeEventListener("load", refresh);
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
