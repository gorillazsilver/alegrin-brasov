import { cn } from "@/lib/utils";

/**
 * The comb: a scalloped edge cut from the logo's creasta, used between
 * sections. `color` is the colour of the section it belongs to; `flip` puts
 * the bumps on the bottom edge.
 */
export function CombEdge({ color = "var(--crimson)", flip, className }: { color?: string; flip?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none relative h-6 w-full md:h-10", className)} style={{ transform: flip ? "scaleY(-1)" : undefined }}>
      <svg viewBox="0 0 120 20" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path
          d="M0 20 V12 Q5 0 10 12 Q15 0 20 12 Q25 0 30 12 Q35 0 40 12 Q45 0 50 12 Q55 0 60 12 Q65 0 70 12 Q75 0 80 12 Q85 0 90 12 Q95 0 100 12 Q105 0 110 12 Q115 0 120 12 V20Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

/** Round price sticker, slightly rotated, like a deli price gun. */
export function Sticker({
  children,
  className,
  tone = "yolk",
  rotate = -12,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "yolk" | "crimson" | "ink";
  rotate?: number;
}) {
  const tones = {
    yolk: "bg-yolk text-ink",
    crimson: "bg-crimson text-mujdei",
    ink: "bg-ink text-yolk",
  };
  return (
    <span
      data-pop={rotate}
      className={cn(
        "grid aspect-square place-items-center rounded-full border-[2.5px] border-ink p-3 text-center leading-none shadow-hard-sm",
        tones[tone],
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
