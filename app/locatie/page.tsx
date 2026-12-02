import { Navigation, Phone, ShoppingBag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { HoursTable, LazyMap } from "@/components/location/map-and-hours";
import { OpenStatus } from "@/components/open-status";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Locație și program",
  description: `Rotiseria Alegrin: ${site.address.street}, ${site.address.city}, ${site.address.county}. Luni–Vineri 10–20, Sâmbătă–Duminică 10–19. Mâncare la pachet.`,
};

const waze = `https://waze.com/ul?ll=${site.geo.lat},${site.geo.lng}&navigate=yes`;

export default function LocationPage() {
  return (
    <PageShell>
      <PageIntro
        label="Locație & program"
        title="Unde ne găsești"
        script="în Cristian, lângă Brașov"
        lead="O singură rotiserie, un singur rotisor care se învârte de dimineață până seara. Mâncarea se ia la pachet."
      >
        <OpenStatus className="md:ml-auto" />
      </PageIntro>

      <section aria-label="Hartă și program" className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-[1.2fr_0.8fr] md:px-8">
        <div data-reveal>
          <LazyMap />
        </div>

        <div className="flex flex-col gap-6">
          <div data-drop className="card bg-yolk p-6 md:p-7">
            <p className="type-label">Adresa</p>
            <address className="type-h3 mt-2 not-italic">
              {site.address.street}
              <br />
              {site.address.city} {site.address.postalCode}
            </address>
            <p className="mt-1 font-bold">
              Județul {site.address.county}, {site.address.country}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink px-3">
                <Navigation aria-hidden="true" className="size-5" />
                Google Maps
              </a>
              <a href={waze} target="_blank" rel="noopener noreferrer" className="btn btn-cream px-3">
                <Navigation aria-hidden="true" className="size-5" />
                Waze
              </a>
            </div>
          </div>

          <div data-drop className="card p-6 md:p-7">
            <p className="type-label mb-3">Program</p>
            <HoursTable />
          </div>
        </div>
      </section>

      <section aria-label="Comandă înainte să vii" className="mx-auto max-w-7xl px-5 pt-16 md:px-8">
        <div data-drop className="card flex flex-col items-start justify-between gap-6 bg-ink p-7 text-mujdei shadow-[8px_8px_0_var(--crimson)] md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="type-h2">
              Nu sta la coadă. <span className="type-script block text-yolk normal-case">Comandă înainte.</span>
            </h2>
            <p className="type-lead mt-3 max-w-lg text-mujdei/80">Trimite comanda pe WhatsApp și ți-o pregătim până ajungi.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/meniu" className="btn btn-yolk">
              <ShoppingBag aria-hidden="true" className="size-5" />
              Comandă acum
            </Link>
            <a href={telHref} className="btn btn-cream">
              <Phone aria-hidden="true" className="size-5" />
              Sună
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
