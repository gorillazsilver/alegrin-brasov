"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EXTRA_M = 4;
const EXTRA_Y = 5;

/**
 * "UMM, TASTYYYY": the brand shout as a scroll moment. While the section
 * crosses the screen, the M's and Y's multiply one by one, the chicken
 * turns, and steam rises. The spare letters exist from the start (hidden,
 * zero width), so the line grows without the layout jumping elsewhere.
 */
export function UmmTasty() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const extras = gsap.utils.toArray<HTMLElement>("[data-extra]", root.current);
        gsap.set(extras, { width: 0, autoAlpha: 0, yPercent: 40 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 45%", scrub: 0.6 },
        });
        extras.forEach((el, i) => {
          tl.to(el, { width: "auto", autoAlpha: 1, yPercent: 0, duration: 0.5, ease: "back.out(3)" }, i * 0.32);
        });
        tl.fromTo("[data-umm-plate]", { rotation: -40, scale: 0.7 }, { rotation: 25, scale: 1, ease: "none", duration: tl.duration() }, 0);
        tl.fromTo("[data-umm-shout]", { scale: 0.9 }, { scale: 1, ease: "none", duration: tl.duration() }, 0);
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="UMM, TASTY" className="relative overflow-hidden py-24 md:py-36">
      <h2
        data-umm-shout
        className="type-mega relative z-10 px-3 text-center text-[clamp(3.2rem,0.5rem+12.5vw,13rem)] text-ink"
        aria-label="UMM, TASTYYYY!"
      >
        <span aria-hidden="true" className="block whitespace-nowrap">
          UM
          <span className="text-crimson">M</span>
          {Array.from({ length: EXTRA_M }).map((_, i) => (
            <span key={i} data-extra className="inline-block overflow-hidden align-bottom text-crimson">
              M
            </span>
          ))}
          <span className="text-crimson">,</span>
          {/* The plate sits in the line, like a word. */}
          <span className="relative ml-[0.12em] inline-block size-[0.82em] align-[-0.06em]">
            <span data-umm-plate className="absolute inset-0 overflow-hidden rounded-full border-[4px] border-ink shadow-hard">
              <Image src="/food/pui-intreg.webp" alt="" fill sizes="(min-width: 768px) 200px, 60px" quality={70} className="object-cover" />
            </span>
            <span className="pointer-events-none absolute -top-[0.3em] left-1/2 flex -translate-x-1/2 gap-[0.08em]">
              {[0, 0.5, 1].map((delay) => (
                <span
                  key={delay}
                  className="block h-[0.22em] w-[0.06em] rounded-full bg-crust/60 blur-[2px] motion-safe:animate-[steam_2.2s_ease-out_infinite]"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </span>
          </span>
        </span>
        <span aria-hidden="true" className="block whitespace-nowrap [text-shadow:0.04em_0.04em_0_var(--yolk)]">
          TAST
          <span>Y</span>
          {Array.from({ length: EXTRA_Y }).map((_, i) => (
            <span key={i} data-extra className="inline-block overflow-hidden align-bottom">
              Y
            </span>
          ))}
          <span className="text-crimson">!</span>
        </span>
      </h2>

      <p data-reveal className="type-lead relative z-10 mx-auto mt-10 max-w-md px-5 text-center">
        Asta zic oamenii la prima mușcătură. Noi doar o scriem mare.
      </p>
    </section>
  );
}
