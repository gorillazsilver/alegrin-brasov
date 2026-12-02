import { FlipText } from "@/components/flip-text";
import { cn } from "@/lib/utils";

/**
 * Inner-page opening: a small label, the title in shouty caps with a script
 * tail, one lead line. Optional slot on the right for a sticker or photo.
 */
export function PageIntro({
  label,
  title,
  script,
  lead,
  children,
  className,
}: {
  label: string;
  title: string;
  script?: string;
  lead: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section id="hero" className={cn("grain relative overflow-hidden pt-[calc(var(--header-h)+3.5rem)] pb-12 md:pt-[calc(var(--header-h)+5rem)] md:pb-16", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[20%] -right-[20%] -z-0 aspect-square w-[70vw] rounded-full opacity-70 blur-2xl"
        style={{ background: "radial-gradient(circle, var(--yolk-soft) 0%, transparent 65%)" }}
      />
      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 md:grid-cols-[1.3fr_0.7fr] md:px-8">
        <div>
          <p data-reveal className="type-label text-crimson">
            {label}
          </p>
          <h1 className="mt-3">
            <FlipText text={title} className="type-h1 block" />
            {script ? <FlipText text={script} delay={0.3} className="type-script mt-2 block text-[clamp(2.4rem,1.4rem+4vw,5rem)] text-crimson [text-shadow:4px_4px_0_var(--yolk)]" /> : null}
          </h1>
          <p data-reveal className="type-lead mt-6 max-w-xl text-ink/80">
            {lead}
          </p>
        </div>
        {children ? <div className="relative">{children}</div> : null}
      </div>
    </section>
  );
}
