import { MARK, MARK_BOX, WORD_BOX, WORDMARK_PATH, toPath } from "@/lib/logo-geometry";
import { cn } from "@/lib/utils";

/**
 * The Alegrin mark (the chicken "a"), vector, traced from the original logo.
 * `onDark` paints the head cream for ink grounds; `mono` draws it in one colour.
 */
export function Mark({ className, mono, onDark }: { className?: string; mono?: string; onDark?: boolean }) {
  return (
    <svg viewBox={`0 0 ${MARK_BOX.width} ${MARK_BOX.height}`} className={className} aria-hidden="true">
      <path d={toPath(MARK.comb)} fill={mono ?? "var(--crimson)"} />
      <path d={toPath(MARK.wattle)} fill={mono ?? "var(--crimson)"} />
      <path d={toPath(MARK.beak)} fill={mono ?? "var(--yolk)"} />
      <path d={`${toPath(MARK.head)} ${toPath(MARK.eye)}`} fill={mono ?? (onDark ? "var(--mujdei)" : "var(--ink)")} fillRule="evenodd" />
    </svg>
  );
}

/** The "alegrin" wordmark. Colour follows `currentColor`. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WORD_BOX.width} ${WORD_BOX.height}`} className={className} aria-hidden="true">
      <path d={WORDMARK_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/** Mark and wordmark side by side, for the header. */
export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Mark className="h-10 w-auto shrink-0" mono={light ? "var(--mujdei)" : undefined} />
      <Wordmark className={cn("h-6 w-auto", light ? "text-mujdei" : "text-ink")} />
      <span className="sr-only">Alegrin</span>
    </span>
  );
}
