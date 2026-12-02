"use client";

import { Check, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { flyToCart } from "@/components/cart/fly";
import { FoodImage } from "@/components/food-image";
import { useCart } from "@/lib/cart";
import { type MenuItem, unitPrice } from "@/lib/menu";
import { cn, lei } from "@/lib/utils";

/**
 * One dish. Choices (sauce, spicy or plain, weight) are chips on the card
 * with sensible defaults, so the common order is a single tap on "+".
 *
 *   layout "card"  photo on top, for grids
 *   layout "row"   photo left, compact, for the side-items list
 */
export function ProductCard({
  item,
  layout = "card",
  className,
  preload,
}: {
  item: MenuItem;
  layout?: "card" | "row";
  className?: string;
  preload?: boolean;
}) {
  const add = useCart((s) => s.add);
  const photo = useRef<HTMLDivElement>(null);
  const [choices, setChoices] = useState<Record<string, string>>(() =>
    Object.fromEntries(item.options?.map((group) => [group.id, group.choices[0].id]) ?? []),
  );
  const [grams, setGrams] = useState(item.byWeight?.grams[1] ?? item.byWeight?.grams[0]);
  const [added, setAdded] = useState(false);

  const price = unitPrice(item, grams);

  const onAdd = async () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
    await flyToCart(photo.current, item.photo);
    add(item.id, choices, grams);
  };

  const chips = (
    <>
      {item.options?.map((group) => (
        <div key={group.id} role="radiogroup" aria-label={group.label} className="flex flex-wrap gap-1.5">
          {group.choices.map((choice) => {
            const active = choices[group.id] === choice.id;
            return (
              <button
                key={choice.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setChoices((prev) => ({ ...prev, [group.id]: choice.id }))}
                className={cn(
                  "min-h-9 rounded-full border-2 border-ink px-3 text-[0.8rem] font-extrabold transition-[transform,background-color] duration-150 active:scale-95",
                  active ? "bg-ink text-yolk" : "bg-cream hover:bg-yolk",
                )}
              >
                {choice.label}
              </button>
            );
          })}
        </div>
      ))}
      {item.byWeight ? (
        <div role="radiogroup" aria-label="Greutate estimată" className="flex flex-wrap gap-1.5">
          {item.byWeight.grams.map((g) => (
            <button
              key={g}
              type="button"
              role="radio"
              aria-checked={grams === g}
              onClick={() => setGrams(g)}
              className={cn(
                "min-h-9 rounded-full border-2 border-ink px-3 text-[0.8rem] font-extrabold transition-[transform,background-color] duration-150 active:scale-95",
                grams === g ? "bg-ink text-yolk" : "bg-cream hover:bg-yolk",
              )}
            >
              ~{(g / 1000).toLocaleString("ro-RO")} kg
            </button>
          ))}
        </div>
      ) : null}
    </>
  );

  const addButton = (
    <button
      type="button"
      onClick={onAdd}
      aria-label={`Adaugă ${item.name} în coș, ${lei(price)}`}
      className={cn(
        "btn h-12 min-h-0 shrink-0 px-4 text-base",
        added ? "btn-ink" : "btn-crimson",
      )}
    >
      {added ? <Check className="size-5" strokeWidth={3} aria-hidden="true" /> : <Plus className="size-5" strokeWidth={3} aria-hidden="true" />}
      <span className={layout === "row" ? "sr-only sm:not-sr-only" : undefined}>{added ? "Adăugat" : "Adaugă"}</span>
    </button>
  );

  if (layout === "row") {
    return (
      <article className={cn("group flex items-center gap-3 rounded-[1.4rem] border-[2.5px] border-ink bg-mujdei p-2.5 shadow-hard-sm", className)}>
        <div ref={photo} className="shrink-0">
          <FoodImage item={item} className="size-20 rounded-2xl border-2 border-ink sm:size-24" sizes="96px" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="leading-tight font-black">{item.name}</h3>
          <p className="text-sm text-ink/65">
            {item.portion}
            {item.description ? ` · ${item.description}` : ""}
          </p>
          {item.byWeight ? <div className="mt-2">{chips}</div> : null}
          <p className="mt-1 font-black text-crimson">
            {item.byWeight ? `${lei(item.price)} / 100g · ~${lei(price)}` : lei(price)}
          </p>
        </div>
        {addButton}
      </article>
    );
  }

  return (
    <article data-drop className={cn("group card flex flex-col overflow-hidden", className)}>
      <div ref={photo} className="relative">
        <FoodImage item={item} preload={preload} className="aspect-[4/3] border-b-[2.5px] border-ink" />
        {item.tag ? (
          <span className="type-label absolute top-3 left-3 -rotate-3 rounded-full border-2 border-ink bg-yolk px-3 py-1.5 text-[0.72rem] shadow-hard-sm">
            {item.tag}
          </span>
        ) : null}
        {item.serves ? (
          <span className="absolute top-3 right-3 rotate-3 rounded-full border-2 border-ink bg-mujdei px-3 py-1 text-xs font-black shadow-hard-sm">
            {item.serves}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
        <div>
          <h3 className="type-h3">{item.name}</h3>
          {item.description ? <p className="mt-1.5 text-[0.95rem] leading-snug text-ink/70">{item.description}</p> : null}
        </div>
        {item.options || item.byWeight ? <div className="space-y-2">{chips}</div> : null}
        <div className="mt-auto flex items-end justify-between gap-3 pt-1">
          <p className="type-price text-crimson">
            {lei(price)}
            {item.portion ? <span className="ml-1.5 font-sans text-sm font-bold text-ink/55">/ {item.portion}</span> : null}
          </p>
          {addButton}
        </div>
      </div>
    </article>
  );
}
