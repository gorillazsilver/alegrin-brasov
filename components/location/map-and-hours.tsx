"use client";

import { MapPin } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { HOURS, todayIndex } from "@/lib/hours";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Google Maps loads only when asked: it is heavy and sets third-party
 * cookies. Until then, a drawn map card with the pin.
 */
export function LazyMap() {
  const [show, setShow] = useState(false);
  return (
    <div className="card relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-full md:min-h-[28rem]">
      {show ? (
        <iframe
          src={site.mapsEmbed}
          title="Harta: Rotiseria Alegrin, Cristian"
          className="absolute inset-0 size-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setShow(true)}
          className="checker group absolute inset-0 grid place-items-center bg-yolk"
          aria-label="Încarcă harta Google"
        >
          {/* Fake streets, so it reads as a map before it is one. */}
          <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full opacity-60">
            <path d="M-10 210 C 90 180, 160 240, 410 150" stroke="var(--mujdei)" strokeWidth="22" fill="none" />
            <path d="M120 -10 C 140 100, 110 200, 170 310" stroke="var(--mujdei)" strokeWidth="14" fill="none" />
            <path d="M250 -10 L 300 310" stroke="var(--mujdei)" strokeWidth="10" fill="none" />
            <path d="M-10 90 L 410 60" stroke="var(--mujdei)" strokeWidth="8" fill="none" />
          </svg>
          <span className="relative flex flex-col items-center gap-3">
            <span className="grid size-20 place-items-center rounded-full border-[3px] border-ink bg-crimson text-mujdei shadow-hard transition-transform duration-300 group-hover:-translate-y-2 motion-safe:animate-bounce">
              <MapPin className="size-10" strokeWidth={2.5} aria-hidden="true" />
            </span>
            <span className="rounded-full border-[2.5px] border-ink bg-mujdei px-5 py-2.5 font-extrabold shadow-hard-sm">Arată harta</span>
          </span>
        </button>
      )}
    </div>
  );
}

const DAY_LABELS = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];
const ORDER = [1, 2, 3, 4, 5, 6, 0];
const noop = () => () => {};

/** The week, Monday first, with today highlighted. */
export function HoursTable() {
  /* null on the server, the real day in the browser. */
  const today = useSyncExternalStore<number | null>(noop, todayIndex, () => null);
  return (
    <ul className="divide-y-2 divide-dashed divide-ink/20">
      {ORDER.map((day) => {
        const [open, close] = HOURS[day];
        const isToday = today === day;
        return (
          <li key={day} className={cn("flex items-center justify-between gap-4 px-3 py-2.5 font-extrabold", isToday && "rounded-xl bg-ink text-yolk")}>
            <span>
              {DAY_LABELS[day]}
              {isToday ? <span className="ml-2 text-xs uppercase opacity-80">azi</span> : null}
            </span>
            <span className="tabular-nums">
              {open}:00 – {close}:00
            </span>
          </li>
        );
      })}
    </ul>
  );
}
