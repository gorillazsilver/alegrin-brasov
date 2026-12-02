"use client";

import gsap from "gsap";

/**
 * Sends a little round copy of the food photo from `source` to whichever cart
 * button is visible ([data-cart-target]), on an arc. Resolves when it lands.
 * Skipped under reduced motion.
 */
export function flyToCart(source: HTMLElement | null, image?: string) {
  return new Promise<void>((resolve) => {
    if (!source || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return resolve();
    const target = Array.from(document.querySelectorAll<HTMLElement>("[data-cart-target]")).find(
      (el) => el.offsetParent !== null && el.getBoundingClientRect().width > 0,
    );
    if (!target) return resolve();

    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const size = 72;
    const blob = document.createElement("div");
    Object.assign(blob.style, {
      position: "fixed",
      left: `${from.left + from.width / 2 - size / 2}px`,
      top: `${from.top + from.height / 2 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: "999px",
      border: "3px solid var(--ink)",
      background: image ? `var(--crust) url(${image}) center/cover` : "var(--yolk)",
      boxShadow: "3px 3px 0 var(--ink)",
      zIndex: "100",
      pointerEvents: "none",
    });
    document.body.appendChild(blob);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    gsap
      .timeline({
        onComplete: () => {
          blob.remove();
          resolve();
        },
      })
      .fromTo(blob, { scale: 0.3, rotation: -30 }, { scale: 1.15, rotation: 0, duration: 0.22, ease: "back.out(3)" })
      .to(blob, { x: dx, duration: 0.6, ease: "power1.inOut" }, 0.18)
      .to(blob, { y: dy, duration: 0.6, ease: "back.in(1.6)" }, 0.18)
      .to(blob, { scale: 0.25, rotation: 260, duration: 0.6, ease: "power2.in" }, 0.18);
  });
}
