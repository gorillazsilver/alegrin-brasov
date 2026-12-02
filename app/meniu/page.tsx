import type { Metadata } from "next";
import { Sticker } from "@/components/comb-edge";
import { CategoryBar } from "@/components/menu/category-bar";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { Tape } from "@/components/tape";
import { MENU } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Meniu",
  description:
    "Meniul Alegrin: jumătate de pui la rotisor 37 lei, fingers, aripioare, platouri pentru 2–8 persoane, cartofi prăjiți în coajă, sos Alegrin și mujdei. Comandă pe WhatsApp, ridici din Cristian.",
};

const STEPS = [
  { n: "1", title: "Alegi", text: "Pui în coș ce-ți face poftă." },
  { n: "2", title: "Trimiți", text: "Comanda pleacă pe WhatsApp, gata scrisă." },
  { n: "3", title: "Ridici cald", text: "Confirmăm ora, plătești la ridicare." },
];

export default function MenuPage() {
  return (
    <PageShell>
      <PageIntro
        label="Meniul nostru"
        title="Meniul"
        script="o pui de-un pui?"
        lead="Rețete neschimbate de 24 de ani, ingrediente românești, gătite cu drag. Alegi aici, trimiți pe WhatsApp, ridici cald."
      >
        <div className="flex justify-end gap-4 md:block">
          <Sticker className="w-32 md:ml-auto md:w-40" rotate={-10}>
            <span>
              <span className="type-script block text-3xl md:text-4xl">37</span>
              <span className="text-[0.7rem] font-black uppercase">lei · ½ pui cu cartofi</span>
            </span>
          </Sticker>
        </div>
      </PageIntro>

      <ol className="mx-auto mb-10 grid max-w-7xl gap-3 px-5 sm:grid-cols-3 md:px-8">
        {STEPS.map((step) => (
          <li key={step.n} data-reveal className="flex items-center gap-4 rounded-[1.4rem] border-[2.5px] border-ink bg-mujdei p-4 shadow-hard-sm">
            <span className="type-script grid size-12 shrink-0 place-items-center rounded-full bg-yolk text-2xl">{step.n}</span>
            <span>
              <span className="type-h3 block text-xl">{step.title}</span>
              <span className="text-sm font-semibold text-ink/70">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>

      <CategoryBar categories={MENU.map((c) => ({ id: c.id, title: c.title, count: c.items.length }))} />

      {MENU.map((category, index) => (
        <section key={category.id} id={category.id} aria-labelledby={`${category.id}-titlu`} className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 pt-16 pb-6 md:px-8 md:pt-24">
            <p className="type-script text-2xl text-crimson">{String(index + 1).padStart(2, "0")}</p>
            <h2 id={`${category.id}-titlu`} className="type-h2 mt-1">
              {category.title}
            </h2>
            <p className="type-lead mt-2 text-ink/70">{category.kicker}</p>
          </div>

          {category.id === "individuale" ? (
            <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-2 md:px-8">
              {category.items.map((item) => (
                <div key={item.id} data-reveal>
                  <ProductCard item={item} layout="row" />
                </div>
              ))}
            </div>
          ) : (
            <div className={`mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 md:px-8 ${category.id === "platouri" ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
              {category.items.map((item, i) => (
                <ProductCard key={item.id} item={item} preload={index === 0 && i < 2} />
              ))}
            </div>
          )}

          {index === 0 ? <Tape className="mt-20" words={["Cartofi incluși", "o pui de-un pui", "Sos Alegrin sau mujdei", "UMM!"]} tilt={1.5} /> : null}
        </section>
      ))}

      <p className="mx-auto mt-14 max-w-3xl px-5 text-center text-sm font-semibold text-ink/65">
        Puiul întreg se vinde la kilogram (4,9 lei / 100g) și se cântărește la ridicare, așa că prețul din coș e estimativ. Platoul Muncitoresc se face doar cu precomandă.
      </p>
    </PageShell>
  );
}
