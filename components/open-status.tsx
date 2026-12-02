"use client";

import { useEffect, useState } from "react";
import { openState, type OpenState } from "@/lib/hours";
import { cn } from "@/lib/utils";

/**
 * "Deschis acum · până la 20:00" with a live dot. Rendered only on the
 * client (the server cannot know the visitor's "now"), refreshed each minute.
 */
export function OpenStatus({ className, short }: { className?: string; short?: boolean }) {
  const [state, setState] = useState<OpenState | null>(null);

  useEffect(() => {
    const update = () => setState(openState());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={cn(
        "inline-flex min-h-8 items-center gap-2 rounded-full border-2 border-ink bg-mujdei px-3 text-sm font-extrabold whitespace-nowrap",
        !state && "invisible",
        className,
      )}
      aria-live="polite"
    >
      <span className="relative flex size-2.5">
        {state?.open ? <span className="absolute inset-0 rounded-full bg-[#21b356] motion-safe:animate-[ping-soft_1.6s_ease-out_infinite]" /> : null}
        <span className={cn("relative size-2.5 rounded-full", state?.open ? "bg-[#21b356]" : "bg-crimson")} />
      </span>
      {state ? (short ? (state.open ? "Deschis acum" : "Închis acum") : state.label) : "Program"}
    </span>
  );
}
