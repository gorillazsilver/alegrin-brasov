"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToTarget } from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";

/**
 * Sticky chips for the menu's categories. Highlights the one on screen and
 * keeps the active chip scrolled into view on phones.
 */
export function CategoryBar({ categories }: { categories: { id: string; title: string; count: number }[] }) {
  const [active, setActive] = useState(categories[0]?.id);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = categories.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [categories]);

  useEffect(() => {
    const chip = list.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    chip?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Categorii meniu" className="sticky top-3 z-30 mx-auto max-w-7xl px-3 md:px-8">
      <ul
        ref={list}
        className="flex snap-x gap-2 overflow-x-auto rounded-full border-[2.5px] border-ink bg-mujdei/95 p-1.5 shadow-hard backdrop-blur [scrollbar-width:none] md:inline-flex"
      >
        {categories.map((category) => (
          <li key={category.id} className="snap-center">
            <a
              href={`#${category.id}`}
              data-id={category.id}
              aria-current={active === category.id ? "true" : undefined}
              onClick={(event) => {
                event.preventDefault();
                setActive(category.id);
                scrollToTarget(`#${category.id}`, -90);
                history.replaceState(null, "", `#${category.id}`);
              }}
              className={cn(
                "type-label flex h-11 items-center gap-2 rounded-full px-4 text-[0.9rem] whitespace-nowrap transition-colors duration-200",
                active === category.id ? "bg-crimson text-mujdei" : "hover:bg-yolk",
              )}
            >
              {category.title}
              <span className={cn("grid size-6 place-items-center rounded-full text-[0.7rem]", active === category.id ? "bg-mujdei text-crimson" : "bg-ink text-yolk")}>
                {category.count}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
