import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FlipText } from "@/components/flip-text";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { Stats } from "@/components/home/stats";
import { CateringTeaser, LocationStrip, StoryTeaser } from "@/components/home/teasers";
import { UmmTasty } from "@/components/home/umm-tasty";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { Tape } from "@/components/tape";
import { ALL_ITEMS } from "@/lib/menu";

export default function HomePage() {
  const featured = ALL_ITEMS.filter((item) => item.featured);
  return (
    <PageShell>
      <Hero />
      <Tape />
      <UmmTasty />
      <Tape tone="ink" tilt={2} reverse words={["Cartofi în coajă", "o pui de-un pui", "Sos Alegrin", "Mujdei serios", "Pâine caldă", "UMM!"]} />
      <Stats />

      <section aria-labelledby="favorite-titlu" className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal className="type-label text-crimson">
              Cele mai cerute
            </p>
            <FlipText as="h2" text="Favoritele Brașovului" className="type-h2 mt-2" />
          </div>
          <Link data-reveal href="/meniu" className="btn btn-cream">
            Tot meniul
            <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <Process />
      <StoryTeaser />
      <CateringTeaser />
      <LocationStrip />
    </PageShell>
  );
}
