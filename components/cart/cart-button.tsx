"use client";

import { ShoppingBag } from "lucide-react";
import { useEffect, useRef } from "react";
import { cartCount, cartTotal, useCart } from "@/lib/cart";
import { cn, lei } from "@/lib/utils";

/** Bounce the element whenever the cart's pulse changes. */
function useBump(pulse: number) {
  const ref = useRef<HTMLButtonElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (!el) return;
    el.classList.remove("cart-bump");
    void el.offsetWidth;
    el.classList.add("cart-bump");
  }, [pulse]);
  return ref;
}

/** Header cart: bag icon with a crimson counter that pops on every add. */
export function CartButton() {
  const lines = useCart((s) => s.lines);
  const pulse = useCart((s) => s.pulse);
  const setOpen = useCart((s) => s.setOpen);
  const count = cartCount(lines);
  const ref = useBump(pulse);

  return (
    <button
      ref={ref}
      type="button"
      data-cart-target
      onClick={() => setOpen(true)}
      aria-label={count ? `Coșul tău: ${count} produse, ${lei(cartTotal(lines))}` : "Coșul tău este gol"}
      className="btn btn-yolk relative h-12 min-h-0 px-4 text-base"
    >
      <ShoppingBag aria-hidden="true" className="size-5" strokeWidth={2.5} />
      <span className="hidden sm:inline">Coș</span>
      <span
        key={pulse}
        className={cn(
          "absolute -top-2 -right-2 grid min-w-6 place-items-center rounded-full border-2 border-ink bg-crimson px-1.5 text-xs font-black text-mujdei motion-safe:animate-[cart-bump_480ms_var(--ease-bounce)]",
          !count && "hidden",
        )}
      >
        {count}
      </span>
    </button>
  );
}

/**
 * Phones: a fat bottom bar with the count and total once the cart has
 * something in it. The thumb's natural target.
 */
export function CartFab() {
  const lines = useCart((s) => s.lines);
  const pulse = useCart((s) => s.pulse);
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const count = cartCount(lines);
  const ref = useBump(pulse);

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 transition-[transform,opacity] duration-500 ease-[var(--ease-bounce)] md:hidden",
        count && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0",
      )}
      style={{ viewTransitionName: "cart-fab" }}
    >
      <button
        ref={ref}
        type="button"
        data-cart-target
        onClick={() => setOpen(true)}
        className="btn btn-crimson h-14 w-full justify-between px-5 text-lg"
      >
        <span className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full bg-mujdei text-sm font-black text-crimson">{count}</span>
          Vezi comanda
        </span>
        <span className="type-script text-xl normal-case">{lei(cartTotal(lines))}</span>
      </button>
    </div>
  );
}
