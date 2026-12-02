"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Drumstick } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    n: "01",
    title: "Pui românesc",
    text: "Refrigerat, de la avicole din România. Bun de la bun început.",
    visual: "icon",
    tone: "bg-yolk",
  },
  {
    n: "02",
    title: "Rețeta din 2002",
    text: "Aceleași condimente de 24 de ani. Nu schimbăm ce merge.",
    visual: "year",
    tone: "bg-mujdei",
  },
  {
    n: "03",
    title: "2 ore în rotisor",
    text: "Se învârte încet și se rumenește uniform. Bine făcut, suculent, fierbinte.",
    visual: "/food/rotisor.webp",
    tone: "bg-crust",
  },
  {
    n: "04",
    title: "Cartofi în coajă, sos din casă",
    text: "Cartofi proaspeți prăjiți în coajă. Sosul Alegrin și mujdeiul, făcute de la zero, la noi.",
    visual: "/food/suflet-pereche.webp",
    tone: "bg-crimson",
  },
] as const;

/**
 * "Cum se face un pui de-un pui": four steps. On wide screens the section
 * pins and the steps slide sideways as you scroll, like the spit turning;
 * on phones they are a plain vertical list (no scroll-jacking on touch).
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        if (!el) return;
        const distance = () => el.scrollWidth - el.clientWidth;
        const slide = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        /* Each card tilts in as it enters the frame. */
        gsap.utils.toArray<HTMLElement>("[data-step]", el).forEach((card) => {
          gsap.fromTo(
            card,
            { rotation: 6, y: 40 },
            {
              rotation: 0,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 95%", end: "left 55%", scrub: true },
            },
          );
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="proces-titlu" className="relative overflow-hidden bg-ink py-20 text-mujdei lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:py-0">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <p data-reveal className="type-label text-yolk">
          Cum se face
        </p>
        <h2 id="proces-titlu" className="type-h2 mt-2 max-w-3xl">
          Un pui de-un pui <span className="type-script text-yolk normal-case">în 4 pași</span>
        </h2>
      </div>

      <ol
        ref={track}
        className="mx-auto mt-10 flex w-full max-w-7xl flex-col gap-5 px-5 md:px-8 lg:mt-12 lg:max-w-none lg:flex-row lg:gap-7 lg:pr-[10vw] lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {STEPS.map((step) => (
          <li
            key={step.n}
            data-step
            className="card grid shrink-0 overflow-hidden border-mujdei text-ink shadow-[6px_6px_0_var(--yolk)] sm:grid-cols-2 lg:w-[min(70vw,46rem)]"
          >
            <div className={`relative grid aspect-[4/3] place-items-center sm:aspect-auto sm:min-h-72 ${step.tone}`}>
              {step.visual === "icon" ? (
                <Drumstick className="size-1/2 text-ink" strokeWidth={1.6} aria-hidden="true" />
              ) : step.visual === "year" ? (
                <span className="type-script text-[clamp(4rem,10vw,7rem)] text-crimson">2002</span>
              ) : (
                <Image src={step.visual} alt={step.title} fill sizes="(min-width: 1024px) 23rem, (min-width: 640px) 45vw, 90vw" quality={70} className="object-cover" />
              )}
            </div>
            <div className="flex flex-col justify-between gap-6 bg-mujdei p-6 md:p-8">
              <span className="type-script text-5xl text-crimson">{step.n}</span>
              <div>
                <h3 className="type-h3 text-[1.9rem]">{step.title}</h3>
                <p className="type-body mt-2 text-ink/75">{step.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
