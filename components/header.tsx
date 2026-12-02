"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CartButton } from "@/components/cart/cart-button";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { OpenStatus } from "@/components/open-status";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Fixed top bar. Transparent over the top of the page, then a cream pill
 * with an ink border once the page scrolls. Hides while scrolling down past
 * the first screen, comes back on any scroll up.
 *
 *   phones  logo · cart · "Meniu" button (full-screen menu)
 *   lg+     logo · pages · open status · cart
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > window.innerHeight * 0.9 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* A new page shows the bar again (state adjusted during render, not in an effect). */
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setHidden(false);
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-transform duration-500 ease-[var(--ease-bounce)] md:px-6",
        hidden && "-translate-y-[130%]",
      )}
      style={{ viewTransitionName: "site-header" }}
    >
      <a
        href="#continut"
        className="btn btn-yolk sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        Sari la conținut
      </a>
      <div
        className={cn(
          "mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-3 rounded-full border-[2.5px] pr-2 pl-4 transition-[background-color,border-color,box-shadow] duration-300",
          scrolled ? "border-ink bg-mujdei/95 shadow-hard backdrop-blur" : "border-transparent bg-transparent",
        )}
      >
        <Link href="/" aria-label="Alegrin, acasă" className="focus-ring shrink-0 rounded-xl">
          <Logo />
        </Link>

        <nav aria-label="Pagini" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "type-label focus-ring relative flex h-11 items-center rounded-full px-4 text-[0.95rem] transition-colors",
                      current ? "bg-ink text-yolk" : "text-ink hover:bg-yolk",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden xl:block">
            <OpenStatus short />
          </span>
          <CartButton />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
