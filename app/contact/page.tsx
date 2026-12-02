import { MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppGlyph } from "@/components/cart/cart-drawer";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { SocialLinks } from "@/components/social-links";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Sună la Alegrin: ${site.phoneDisplay}. Scrie-ne pe WhatsApp, Facebook, Instagram sau TikTok. ${site.address.street}, ${site.address.city}.`,
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageIntro label="Contact" title="Hai, zi!" script="te ascultăm" lead="Comenzi, întrebări, laude pentru sos. Cel mai repede ne prinzi la telefon sau pe WhatsApp." />

      <section aria-label="Cum ne contactezi" className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 md:px-8">
        <a href={telHref} data-drop className="card group flex flex-col gap-6 bg-crimson p-7 text-mujdei transition-transform hover:-rotate-1">
          <Phone className="size-10" strokeWidth={2.5} aria-hidden="true" />
          <div>
            <p className="type-label text-yolk">Telefon</p>
            <p className="type-h2 mt-2 text-[clamp(2rem,1.5rem+2vw,3rem)] tabular-nums">{site.phoneDisplay}</p>
            <p className="mt-2 font-bold text-mujdei/80">Atinge ca să suni.</p>
          </div>
        </a>
        <a
          href={whatsappHref("Salut, Alegrin! ")}
          target="_blank"
          rel="noopener noreferrer"
          data-drop
          className="card flex flex-col gap-6 bg-[#25d366] p-7 transition-transform hover:rotate-1"
        >
          <WhatsAppGlyph className="size-10" />
          <div>
            <p className="type-label">WhatsApp</p>
            <p className="type-h2 mt-2 text-[clamp(2rem,1.5rem+2vw,3rem)]">Scrie-ne</p>
            <p className="mt-2 font-bold text-ink/75">Sau fă comanda din meniu, se scrie singură.</p>
          </div>
        </a>
        <Link href="/locatie" data-drop className="card flex flex-col gap-6 bg-yolk p-7 transition-transform hover:-rotate-1">
          <MapPin className="size-10" strokeWidth={2.5} aria-hidden="true" />
          <div>
            <p className="type-label">Adresă</p>
            <p className="type-h3 mt-2">{site.address.street}</p>
            <p className="font-bold">
              {site.address.city}, {site.address.county} {site.address.postalCode}
            </p>
          </div>
        </Link>
      </section>

      <section aria-labelledby="mesaj-titlu" className="mx-auto mt-16 grid max-w-7xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
        <div>
          <h2 id="mesaj-titlu" className="type-h2">
            Lasă un mesaj
          </h2>
          <p className="type-lead mt-3 text-ink/75">Îl trimiți tot pe WhatsApp, ca să-ți răspundem repede, de la om la om.</p>
          <p className="type-label mt-8">Ne găsești și aici</p>
          <SocialLinks tone="light" className="mt-3" />
        </div>
        <div data-reveal>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
