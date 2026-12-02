import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CombEdge, Sticker } from "@/components/comb-edge";
import { FlipText } from "@/components/flip-text";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { StoryTimeline } from "@/components/story/story-timeline";
import { Tape } from "@/components/tape";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Povestea",
  description:
    "De la o fermă de familie la cea mai iubită rotiserie din Brașov: povestea Alegrin, din 2002, și a sloganului „O pui de-un pui”.",
};

export default function StoryPage() {
  return (
    <PageShell>
      <PageIntro
        label="Povestea noastră"
        title="De la fermă la rotisor"
        script="o pui de-un pui"
        lead={`O afacere de familie din Brașov, din ${site.founded}. Ne-a crescut pe noi și pe mulți dintre voi. Uite cum a început.`}
      >
        <Sticker tone="ink" className="ml-auto w-36 md:w-44" rotate={8}>
          <span>
            <span className="type-script block text-3xl text-yolk md:text-4xl">24+</span>
            <span className="text-xs font-black text-mujdei uppercase">ani, aceeași rețetă</span>
          </span>
        </Sticker>
      </PageIntro>

      <StoryTimeline />

      <section aria-label="Citat" className="relative mt-24">
        <CombEdge color="var(--yolk)" />
        <div className="bg-yolk">
          <figure className="mx-auto max-w-4xl px-5 py-20 text-center md:py-28">
            <Quote aria-hidden="true" className="mx-auto size-14 text-crimson" strokeWidth={2.5} />
            <blockquote>
              <FlipText as="p" text="Gustul mâncării e altul atunci când pui suflet." className="type-script mt-6 text-[clamp(2.4rem,1.4rem+4vw,4.8rem)] leading-[1.05]" />
            </blockquote>
            <figcaption data-reveal className="type-label mt-8">
              Alexandru Crețu, Alegrin
            </figcaption>
            <a
              data-reveal
              href={site.pressUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 font-extrabold underline decoration-2 underline-offset-4 hover:text-crimson"
            >
              Povestea pe larg, în fwdBV
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={3} />
            </a>
          </figure>
        </div>
        <CombEdge color="var(--yolk)" flip />
      </section>

      <Tape tone="crimson" className="mt-16" words={["Oaspeți, nu clienți", "o pui de-un pui", "din 2002", "2 ore în rotisor"]} />

      <section className="mx-auto max-w-4xl px-5 pt-24 text-center md:px-8">
        <FlipText as="h2" text="Acum că știi povestea…" className="type-h2" />
        <p data-reveal className="type-lead mx-auto mt-4 max-w-lg text-ink/75">
          …e timpul să guști și puiul. Pe WhatsApp, cald, cu cartofi.
        </p>
        <Link data-reveal href="/meniu" className="btn btn-crimson mt-8 h-14 px-7 text-lg">
          Vezi meniul
          <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
        </Link>
      </section>
    </PageShell>
  );
}
