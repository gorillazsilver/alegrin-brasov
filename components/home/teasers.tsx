import { ArrowRight, Navigation, Phone, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CombEdge, Sticker } from "@/components/comb-edge";
import { FlipText } from "@/components/flip-text";
import { OpenStatus } from "@/components/open-status";
import { HOURS_ROWS } from "@/lib/hours";
import { site, telHref } from "@/lib/site";

/** Crimson band: the family story in three lines, then a door to /povestea. */
export function StoryTeaser() {
  return (
    <section aria-labelledby="poveste-titlu" className="relative mt-10">
      <CombEdge color="var(--crimson)" />
      <div className="bg-crimson text-mujdei">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div>
            <p data-reveal className="type-label text-yolk">
              Povestea noastră
            </p>
            <FlipText as="h2" text="Am început din poartă în poartă." className="type-h2 mt-3" />
            <div data-reveal className="type-lead mt-6 max-w-lg space-y-4 text-mujdei/90">
              <p>
                În {site.founded}, când am deschis prima rotiserie, am dus pui din partea casei la toți vecinii. Fără reclame pe telefon, doar miros de pui la rotisor.
              </p>
              <p>De atunci, aceeași rețetă, aceeași familie. Și un slogan pe care tot Brașovul îl știe pe de rost.</p>
            </div>
            <Link data-reveal href="/povestea" className="btn btn-yolk mt-8">
              Citește povestea
              <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
            </Link>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div data-parallax="10" className="relative aspect-[3/4] -rotate-3 overflow-hidden rounded-[2rem] border-[3px] border-ink shadow-hard-lg">
              <Image src="/food/local.webp" alt="Rotiseria Alegrin din Cristian, cu logo-ul pe fațadă" fill sizes="(min-width: 768px) 28rem, 90vw" quality={70} className="object-cover" />
            </div>
            <Sticker className="absolute -bottom-6 -left-4 w-32 md:w-36" rotate={-10}>
              <span className="type-script text-xl leading-tight">o pui de-un pui</span>
            </Sticker>
          </div>
        </div>
      </div>
      <CombEdge color="var(--crimson)" flip />
    </section>
  );
}

/** Ink card for parties and offices. */
export function CateringTeaser() {
  return (
    <section aria-labelledby="catering-titlu" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div data-drop className="card relative grid overflow-hidden bg-ink text-mujdei shadow-[8px_8px_0_var(--crimson)] md:grid-cols-[1.1fr_0.9fr]">
        <div className="p-7 md:p-12">
          <p className="type-label flex items-center gap-2 text-yolk">
            <Users aria-hidden="true" className="size-4" /> Catering & petreceri
          </p>
          <h2 id="catering-titlu" className="type-h2 mt-3">
            Vine gașca? <span className="type-script block text-yolk normal-case">Vine și puiul.</span>
          </h2>
          <p className="type-lead mt-5 max-w-md text-mujdei/80">
            Platoul Alegrin hrănește 6–8 persoane cu ~2 kg de pui, fingers, aripioare și costițe. Pentru aniversări, meciuri, ședințe lungi.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/catering" className="btn btn-yolk">
              Calculează platourile
              <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
            </Link>
          </div>
        </div>
        <div className="relative min-h-72">
          <Image src="/food/pui-platou-lemn.webp" alt="Platou cu pui întreg, cartofi și sosuri" fill sizes="(min-width: 768px) 40vw, 90vw" quality={70} className="object-cover" />
          <Sticker tone="crimson" className="absolute top-5 right-5 w-28" rotate={12}>
            <span>
              <span className="type-script block text-2xl">149</span>
              <span className="text-[0.65rem] font-black uppercase">lei · 6–8 pers.</span>
            </span>
          </Sticker>
        </div>
      </div>
    </section>
  );
}

/** Where, when, and two buttons: navigate and call. */
export function LocationStrip() {
  return (
    <section aria-labelledby="locatie-titlu" className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
      <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
        <div data-drop className="card flex flex-col gap-6 bg-yolk p-7 md:p-10">
          <div>
            <p className="type-label">Ne găsești aici</p>
            <h2 id="locatie-titlu" className="type-h2 mt-2">
              Cristian, <span className="type-script normal-case text-crimson">lângă Brașov</span>
            </h2>
          </div>
          <address className="type-lead not-italic">
            {site.address.street}
            <br />
            {site.address.city} {site.address.postalCode}, {site.address.county}
          </address>
          <ul className="space-y-1 font-extrabold">
            {HOURS_ROWS.map((row) => (
              <li key={row.days} className="flex justify-between gap-4 border-b-2 border-dashed border-ink/25 pb-1">
                <span>{row.days}</span>
                <span className="tabular-nums">{row.time}</span>
              </li>
            ))}
          </ul>
          <OpenStatus className="self-start" />
          <div className="mt-auto flex flex-wrap gap-3">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              <Navigation aria-hidden="true" className="size-5" />
              Navighează
            </a>
            <a href={telHref} className="btn btn-cream">
              <Phone aria-hidden="true" className="size-5" />
              Sună
            </a>
          </div>
        </div>
        <Link
          href="/locatie"
          data-drop
          className="card group relative min-h-80 overflow-hidden"
          aria-label="Vezi harta și cum ajungi la Alegrin"
        >
          <Image src="/food/local.webp" alt="" fill sizes="(min-width: 768px) 55vw, 90vw" quality={70} className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full border-[2.5px] border-ink bg-mujdei py-2 pr-2 pl-5 font-extrabold shadow-hard">
            Hartă și cum ajungi
            <span className="grid size-11 place-items-center rounded-full bg-crimson text-mujdei transition-transform duration-300 group-hover:rotate-[-45deg]">
              <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
