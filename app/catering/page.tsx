import { Phone } from "lucide-react";
import type { Metadata } from "next";
import { CateringPlanner } from "@/components/catering/planner";
import { Sticker } from "@/components/comb-edge";
import { FlipText } from "@/components/flip-text";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { Tape } from "@/components/tape";
import { MENU } from "@/lib/menu";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Catering și platouri pentru petreceri",
  description:
    "Platouri cu pui la rotisor pentru aniversări, meciuri și birou, în Brașov: Platoul Alegrin pentru 6–8 persoane, 149 lei. Calculează câte platouri îți trebuie și comandă pe WhatsApp.",
};

const NOTES = [
  { title: "Anunță-ne din timp", text: "Pentru comenzi mari, scrie-ne cu o zi înainte, ca să fie puii gata exact când vii." },
  { title: "Platoul Muncitoresc", text: "Ciolanul rotisat de ~1 kg se face doar cu precomandă." },
  { title: "Ridici tu, cald", text: "Totul vine ambalat la pachet, din rotiseria din Cristian. Plata la ridicare." },
];

export default function CateringPage() {
  const platters = MENU.find((c) => c.id === "platouri")?.items ?? [];
  return (
    <PageShell>
      <PageIntro
        label="Catering & petreceri"
        title="Vine gașca?"
        script="Vine și puiul."
        lead="Aniversări, meciuri, ședințe care se lungesc. Spune-ne câți sunteți și îți spunem câte platouri îți trebuie."
      >
        <Sticker tone="crimson" className="ml-auto w-36 md:w-44" rotate={10}>
          <span>
            <span className="type-script block text-3xl md:text-4xl">~2 kg</span>
            <span className="text-xs font-black uppercase">Platoul Alegrin · 6–8 pers.</span>
          </span>
        </Sticker>
      </PageIntro>

      <section aria-labelledby="planner-titlu" className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="planner-titlu" className="sr-only">
          Calculator de platouri
        </h2>
        <div data-reveal>
          <CateringPlanner />
        </div>
      </section>

      <Tape className="mt-24" words={["Platouri pentru gașcă", "o pui de-un pui", "6–8 persoane", "UMM!"]} />

      <section aria-labelledby="platouri-titlu" className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <FlipText as="h2" text="Platourile" className="type-h2" />
        <p data-reveal className="type-lead mt-2 text-ink/70">
          Toate vin cu cartofi prăjiți și sosuri. Alegi, sau le combini.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {platters.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section aria-label="Bine de știut" className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <ul className="grid gap-5 md:grid-cols-3">
          {NOTES.map((note, i) => (
            <li key={note.title} data-drop className={`card p-6 ${i === 1 ? "bg-yolk" : ""}`}>
              <h3 className="type-h3">{note.title}</h3>
              <p className="type-body mt-2 text-ink/75">{note.text}</p>
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-4 text-center">
          <p className="type-lead">Preferi să vorbim?</p>
          <a href={telHref} className="btn btn-ink">
            <Phone aria-hidden="true" className="size-5" />
            {site.phoneDisplay}
          </a>
        </div>
      </section>
    </PageShell>
  );
}
