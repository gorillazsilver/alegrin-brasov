"use client";

import { Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/logo";
import { OpenStatus } from "@/components/open-status";
import { lockScroll } from "@/components/smooth-scroll";
import { nav, site, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const COLORS = ["var(--yolk)", "var(--crimson)", "var(--crust)", "var(--yolk-soft)", "var(--mujdei)", "var(--yolk)"];

/**
 * Phones and tablets: a "Meniu" button that opens the whole screen in ink,
 * with the pages as huge condensed lines that drop in one after another.
 * Native modal dialog: focus stays inside, Esc closes, the page is inert.
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const show = () => {
    dialog.current?.showModal();
    document.documentElement.classList.add("menu-open");
    lockScroll(true);
    setOpen(true);
  };
  const hide = () => dialog.current?.close();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const items = [{ href: "/", label: "Acasă", blurb: "o pui de-un pui" }, ...nav];

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="btn btn-ink h-12 min-h-0 px-4 text-base lg:hidden"
      >
        <span aria-hidden="true" className="flex w-5 flex-col gap-[4px]">
          <span className="h-[3px] w-5 rounded-full bg-yolk" />
          <span className="h-[3px] w-3.5 rounded-full bg-crimson" />
          <span className="h-[3px] w-4 rounded-full bg-mujdei" />
        </span>
        Meniu
      </button>

      <dialog
        ref={dialog}
        aria-label="Navigare"
        onClose={() => {
          document.documentElement.classList.remove("menu-open");
          lockScroll(false);
          setOpen(false);
        }}
        className="menu-dialog sheet h-dvh w-full bg-ink text-mujdei lg:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[calc(var(--header-h)+1.5rem)] shrink-0 items-center justify-between px-5 pt-3">
            <Link href="/" onClick={hide} aria-label="Alegrin, acasă">
              <Mark onDark className="h-11 w-auto" />
            </Link>
            <button type="button" onClick={hide} className="btn btn-yolk h-12 min-h-0 px-4 text-base">
              Închide
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <nav aria-label="Pagini" className="min-h-0 flex-1 overflow-y-auto px-5 py-2">
            <ul>
              {items.map((item, index) => {
                const current = pathname === item.href;
                return (
                  <li key={item.href} className="menu-item border-b border-mujdei/15" style={{ ["--i" as string]: index }}>
                    <Link
                      href={item.href}
                      onClick={hide}
                      aria-current={current ? "page" : undefined}
                      className="group flex items-baseline justify-between gap-4 py-3 outline-none focus-visible:bg-ink-2"
                    >
                      <span>
                        <span
                          className="type-h2 block text-[clamp(2.6rem,10vw,4rem)] transition-transform duration-300 group-hover:translate-x-2"
                          style={{ color: current ? COLORS[index] : undefined }}
                        >
                          {item.label}
                        </span>
                        <span className="text-sm font-bold text-mujdei/60">{item.blurb}</span>
                      </span>
                      <span aria-hidden="true" className={cn("type-script text-2xl", current ? "text-yolk" : "text-mujdei/30")}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 space-y-3 px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <OpenStatus />
            <a href={telHref} className="btn btn-crimson w-full">
              <Phone aria-hidden="true" className="size-5" />
              Sună: {site.phoneDisplay}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
