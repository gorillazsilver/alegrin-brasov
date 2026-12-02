"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CarTaxiFront, Egg, HeartHandshake, Radio, Store, Tractor, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { Mark } from "@/components/logo";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * The family story, retold from the fwdBV interview with the family
 * (April 2026, link on the page). Paraphrased; edit freely.
 */
type Chapter = {
  kicker: string;
  title: string;
  text: string[];
  icon: LucideIcon;
  tone: string;
  photo?: string;
  name?: boolean;
};

const CHAPTERS: Chapter[] = [
  {
    kicker: "Înainte de toate",
    title: "A fost o fermă",
    text: [
      "Înainte de rotiserie, familia avea o fermă mică: întâi porci, apoi vaci, apoi prepelițe și găini. Aveau și incubatoare pentru pui.",
      "În weekend, tată și fiu mergeau prin târguri și vindeau pui vii. Acolo s-a născut ideea unei rotiserii.",
    ],
    icon: Tractor,
    tone: "bg-yolk",
  },
  {
    kicker: "Primii ani",
    title: "Sos cu ouă de prepeliță",
    text: [
      "La început, puii veneau chiar din gospodăria familiei. Iar sosul se făcea cu ouă de prepeliță, tot din curtea de acasă.",
      "De atunci, sosurile se fac de la zero, în bucătăria noastră. Unii vin doar pentru ele.",
    ],
    icon: Egg,
    tone: "bg-mujdei",
  },
  {
    kicker: "2002",
    title: "Din poartă în poartă",
    text: [
      "Prima rotiserie s-a deschis în 2002, pe strada Toamnei, colț cu Verii. Fără rețele sociale, doar pui din partea casei, duși la fiecare vecin.",
      "Au urmat reclamele la radio, flyerele și un slogan pe care Brașovul nu l-a mai uitat: „O pui de-un pui”.",
    ],
    icon: Radio,
    tone: "bg-crimson text-mujdei",
    photo: "/food/pui-intreg.webp",
  },
  {
    kicker: "Anii 2000",
    title: "Taximetriștii știau",
    text: [
      "Era aproape o tradiție: taximetriștii Brașovului treceau doar pentru o pâine cu mujdei.",
      "Livrările se făceau cu harta în cap. Cine lucra la Alegrin știa orașul mai bine decât un taximetrist.",
    ],
    icon: CarTaxiFront,
    tone: "bg-yolk",
  },
  {
    kicker: "Numele",
    title: "Alegrin = familia",
    text: [
      "Numele e făcut din numele familiei: Alex și Gigoi, bunicii din partea mamei, și Florin, al doilea nume al tatălui.",
    ],
    icon: HeartHandshake,
    tone: "bg-ink text-mujdei",
    name: true,
  },
  {
    kicker: "Azi",
    title: "Cristian, la pachet",
    text: [
      "Azi ne găsești în Cristian, lângă Brașov. Puii stau 2 ore în rotisor, cartofii se prăjesc în coajă, sosurile se fac în casă. Aceleași rețete de 24 de ani.",
      "Și nu vă spunem clienți. Sunteți oaspeții noștri: pe mulți vă recunoaștem după voce când sunați.",
    ],
    icon: Store,
    tone: "bg-crust text-mujdei",
    photo: "/food/local.webp",
  },
];

/**
 * A vertical spit runs down the page and fills as you read; the mark rides
 * it, turning. Chapters alternate sides on wide screens and stack on phones.
 */
export function StoryTimeline() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = { trigger: root.current, start: "top 60%", end: "bottom 70%", scrub: 0.5 };
        gsap.fromTo("[data-spit-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: trigger });
        gsap.fromTo("[data-spit-rider]", { top: "0%", rotation: 0 }, { top: "100%", rotation: 720, ease: "none", scrollTrigger: trigger });
        gsap.utils.toArray<HTMLElement>("[data-chapter-icon]", root.current).forEach((icon) => {
          gsap.fromTo(
            icon,
            { scale: 0, rotation: -90 },
            { scale: 1, rotation: 0, duration: 0.8, ease: "elastic.out(1, 0.5)", scrollTrigger: { trigger: icon, start: "top 80%", once: true } },
          );
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto max-w-6xl px-5 md:px-8">
      {/* The spit. */}
      <div aria-hidden="true" className="absolute top-0 bottom-0 left-[2.15rem] w-2 rounded-full bg-ink/12 md:left-1/2 md:-translate-x-1/2">
        <div data-spit-fill className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-yolk via-crust to-crimson" />
        <div data-spit-rider className="absolute left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-mujdei p-1.5 shadow-hard-sm">
          <Mark className="size-full" />
        </div>
      </div>

      <ol className="relative space-y-16 py-10 md:space-y-28">
        {CHAPTERS.map((chapter, index) => {
          const Icon = chapter.icon;
          const right = index % 2 === 1;
          return (
            <li key={chapter.title} className="relative grid gap-6 pl-16 md:grid-cols-2 md:gap-20 md:pl-0">
              <span
                data-chapter-icon
                aria-hidden="true"
                className={cn(
                  "absolute top-2 left-0 z-10 grid size-[4.3rem] place-items-center rounded-full border-[3px] border-ink shadow-hard-sm md:left-1/2 md:-translate-x-1/2",
                  chapter.tone,
                )}
              >
                <Icon className="size-8" strokeWidth={2.2} />
              </span>

              <article data-drop className={cn("card p-6 md:p-8", right ? "md:col-start-2" : "md:col-start-1 md:text-right")}>
                <p className="type-label text-crimson">{chapter.kicker}</p>
                <h2 className="type-h2 mt-2 text-[clamp(2rem,1.4rem+2.6vw,3.4rem)]">{chapter.title}</h2>
                {chapter.name ? (
                  <p className="type-h3 mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[1.6rem] md:justify-end" aria-label="Ale din Alex, G din Gigoi, rin din Florin: Alegrin">
                    <span>
                      <b className="text-crimson">Ale</b>
                      <span className="text-ink/40">x</span>
                    </span>
                    <span className="text-ink/40">+</span>
                    <span>
                      <b className="text-crimson">G</b>
                      <span className="text-ink/40">igoi</span>
                    </span>
                    <span className="text-ink/40">+</span>
                    <span>
                      <span className="text-ink/40">Flo</span>
                      <b className="text-crimson">rin</b>
                    </span>
                    <span className="text-ink/40">=</span>
                    <span className="type-script text-3xl normal-case">alegrin</span>
                  </p>
                ) : null}
                <div className="type-body mt-4 space-y-3 text-ink/80">
                  {chapter.text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>

              {chapter.photo ? (
                <div
                  data-reveal
                  className={cn(
                    "relative hidden aspect-[4/3] overflow-hidden rounded-[1.75rem] border-[2.5px] border-ink shadow-hard md:block",
                    right ? "md:col-start-1 md:row-start-1 md:-rotate-2" : "md:col-start-2 md:rotate-2",
                  )}
                >
                  <Image src={chapter.photo} alt="" fill sizes="45vw" quality={70} className="object-cover" />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
