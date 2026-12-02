import { Croissant, Drumstick, Ham, Salad, Sandwich, Soup, Utensils, type LucideIcon } from "lucide-react";
import Image from "next/image";
import type { MenuItem, Placeholder } from "@/lib/menu";
import { cn } from "@/lib/utils";

const PLACEHOLDERS: Record<Placeholder, { icon: LucideIcon | "fries"; bg: string; fg: string }> = {
  fries: { icon: "fries", bg: "bg-yolk", fg: "text-crimson" },
  salad: { icon: Salad, bg: "bg-[#bfe3a5]", fg: "text-ink" },
  pickles: { icon: Salad, bg: "bg-[#d9e48a]", fg: "text-ink" },
  sauce: { icon: Soup, bg: "bg-mujdei", fg: "text-crimson" },
  bread: { icon: Croissant, bg: "bg-yolk-soft", fg: "text-crust" },
  cutlery: { icon: Utensils, bg: "bg-mujdei", fg: "text-ink" },
  sandwich: { icon: Sandwich, bg: "bg-yolk", fg: "text-ink" },
  ribs: { icon: Ham, bg: "bg-crust", fg: "text-mujdei" },
  chicken: { icon: Drumstick, bg: "bg-crust", fg: "text-mujdei" },
};

/** A box of fries, because lucide has none. */
function Fries({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g fill="var(--yolk-soft)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
        <rect x="16" y="8" width="6" height="30" rx="2" transform="rotate(-10 19 23)" />
        <rect x="25" y="4" width="6" height="32" rx="2" />
        <rect x="34" y="6" width="6" height="30" rx="2" transform="rotate(6 37 21)" />
        <rect x="42" y="10" width="6" height="28" rx="2" transform="rotate(14 45 24)" />
      </g>
      <path d="M12 26h40l-5 34H17Z" fill="currentColor" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M22 40q10 8 20 0" fill="none" stroke="var(--mujdei)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The item's photo, or a drawn placeholder on a checker tile until the new
 * photo shoot. Placeholders say so, so nobody mistakes them for the product.
 */
export function FoodImage({
  item,
  className,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw",
  preload,
}: {
  item: Pick<MenuItem, "name" | "photo" | "placeholder">;
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  if (item.photo) {
    return (
      <div className={cn("relative overflow-hidden bg-crust", className)}>
        <Image
          src={item.photo}
          alt={item.name}
          fill
          sizes={sizes}
          quality={70}
          preload={preload}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
      </div>
    );
  }
  const spec = PLACEHOLDERS[item.placeholder ?? "chicken"];
  const Icon = spec.icon;
  return (
    <div className={cn("checker relative grid place-items-center overflow-hidden", spec.bg, className)} role="img" aria-label={`${item.name}, fotografie în curând`}>
      <span className={cn("grid size-[46%] max-w-40 place-items-center rounded-full border-[3px] border-ink bg-mujdei shadow-hard transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110", spec.fg)}>
        {Icon === "fries" ? <Fries className="size-[62%]" /> : <Icon className="size-[52%]" strokeWidth={2.2} aria-hidden="true" />}
      </span>
      <span className="type-label absolute bottom-3 left-3 rounded-full border-2 border-ink bg-mujdei px-2.5 py-1 text-[0.65rem] text-ink">
        Foto în curând
      </span>
    </div>
  );
}
