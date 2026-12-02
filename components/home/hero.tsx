"use client";

import { ArrowRight, Phone } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Sticker } from "@/components/comb-edge";
import { FlipText } from "@/components/flip-text";
import { Mark } from "@/components/logo";
import { OpenStatus } from "@/components/open-status";
import { site, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const HeroMark3D = dynamic(() => import("@/components/home/hero-mark-3d"), { ssr: false });

type Hints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

/** Weak device, data saver or reduced motion: keep the flat mark. */
function canRun3D() {
  const n = navigator as Hints;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (n.connection?.saveData) return false;
  if ((n.hardwareConcurrency ?? 8) <= 3 || (n.deviceMemory ?? 8) <= 2) return false;
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * First screen. The motto is the headline, flipping in letter by letter; the
 * mark turns on its spit on the right (top on phones). The flat SVG mark
 * paints first, so the screen is never empty; the 3D one fades in over it
 * once the browser is idle.
 */
export function Hero() {
  const [want3D, setWant3D] = useState(false);
  const [ready3D, setReady3D] = useState(false);

  useEffect(() => {
    if (!canRun3D()) return;
    const start = () => setWant3D(true);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1800 });
    else window.setTimeout(start, 900);
  }, []);

  return (
    <section id="hero" className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden pt-[calc(var(--header-h)+1.5rem)] pb-16">
      {/* Warm glow behind the mark, like the heat of the rotisor. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[6%] right-[-25%] -z-10 aspect-square w-[110vw] rounded-full opacity-90 blur-2xl md:top-[8%] md:right-[-8%] md:w-[62vw]"
        style={{ background: "radial-gradient(circle, var(--yolk-soft) 0%, rgb(246 183 60 / 0.55) 38%, transparent 68%)" }}
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-4 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
        <div className="relative order-2 md:order-1">
          <div data-reveal className="flex flex-wrap items-center gap-2">
            <span className="type-label rounded-full border-2 border-ink bg-mujdei px-3 py-1.5">
              {site.address.city}, {site.address.county} · din {site.founded}
            </span>
            <OpenStatus />
          </div>

          <h1 className="mt-5">
            <FlipText as="span" text="o pui" className="type-script block text-[clamp(4.2rem,2rem+11vw,10.5rem)] leading-[0.9] text-crimson" />
            <FlipText
              as="span"
              text="de-un pui?"
              delay={0.25}
              className="type-script block text-[clamp(4.2rem,2rem+11vw,10.5rem)] leading-[0.95] text-ink [text-shadow:5px_5px_0_var(--yolk)]"
            />
          </h1>

          <p data-reveal className="type-h3 mt-6 max-w-lg">
            Pui la rotisor. <span className="text-crimson">2 ore.</span> Fără grabă.
          </p>
          <p data-reveal className="type-lead mt-3 max-w-md text-ink/75">
            Rețeta familiei din {site.founded}, pui românesc, cartofi prăjiți în coajă și sosuri făcute de la zero. Comanzi pe WhatsApp, ridici cald.
          </p>

          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Link href="/meniu" className="btn btn-crimson h-14 px-7 text-lg">
              Comandă acum
              <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
            </Link>
            <a href={telHref} className="btn btn-cream h-14 px-6 text-lg">
              <Phone aria-hidden="true" className="size-5" strokeWidth={2.5} />
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="relative order-1 mx-auto aspect-square w-[min(64vw,21rem)] md:order-2 md:w-full md:max-w-[36rem]">
          <Mark
            className={cn(
              "absolute inset-[12%] h-auto w-[76%] drop-shadow-[8px_8px_0_rgb(15_42_54_/_0.9)] transition-opacity duration-700 motion-safe:animate-[spin-wobble_5s_ease-in-out_infinite]",
              ready3D && "opacity-0",
            )}
          />
          {want3D ? (
            <div className={cn("absolute inset-[-8%] transition-opacity duration-700", ready3D ? "opacity-100" : "opacity-0")}>
              <HeroMark3D onReady={() => setReady3D(true)} />
            </div>
          ) : null}

          <Sticker className="absolute top-[2%] left-[-2%] w-24 md:w-28" rotate={-14}>
            <span>
              <span className="type-script block text-2xl">4,9</span>
              <span className="text-[0.65rem] font-black uppercase">lei / 100g</span>
            </span>
          </Sticker>
          <Sticker tone="crimson" className="absolute right-[-1%] bottom-[6%] w-24 md:w-32" rotate={10}>
            <span>
              <span className="type-label block text-lg leading-none md:text-xl">100%</span>
              <span className="text-[0.62rem] font-black uppercase md:text-xs">pui românesc</span>
            </span>
          </Sticker>
          <p className="sr-only">Atinge puiul ca să-l învârți.</p>
        </div>
      </div>
    </section>
  );
}
