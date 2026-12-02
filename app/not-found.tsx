import Link from "next/link";
import { Mark } from "@/components/logo";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <section id="hero" className="mx-auto flex min-h-[85dvh] max-w-3xl flex-col items-center justify-center px-5 pt-[var(--header-h)] text-center">
        <Mark className="h-36 w-auto motion-safe:animate-[spin-wobble_2.4s_ease-in-out_infinite]" />
        <p className="type-mega mt-6 text-crimson">404</p>
        <h1 className="type-script mt-2 text-[clamp(2.2rem,1.5rem+3vw,3.8rem)]">Puiul ăsta a zburat.</h1>
        <p className="type-lead mt-4 text-ink/75">Pagina nu există. Dar puiul de la rotisor, da.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/meniu" className="btn btn-crimson">
            Vezi meniul
          </Link>
          <Link href="/" className="btn btn-cream">
            Acasă
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
