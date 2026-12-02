import Link from "next/link";
import { CombEdge } from "@/components/comb-edge";
import { Mark, Wordmark } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { HOURS_ROWS } from "@/lib/hours";
import { nav, site, telHref } from "@/lib/site";

/** Ink footer under a crimson comb, with the giant wordmark at the bottom. */
export function Footer() {
  return (
    <footer className="relative mt-24">
      <CombEdge color="var(--ink)" />
      <div className="bg-ink pt-14 text-mujdei">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
          <div>
            <Mark onDark className="h-20 w-auto" />
            <p className="type-script mt-5 text-4xl text-yolk">{site.motto}</p>
            <p className="mt-3 max-w-xs text-mujdei/70">
              Rotiserie de familie din {site.founded}. Pui românesc, 2 ore în rotisor, sosuri făcute de la zero.
            </p>
          </div>
          <div>
            <h2 className="type-label text-yolk">Pagini</h2>
            <ul className="mt-4 space-y-2 font-bold">
              <li>
                <Link href="/" className="hover:text-yolk">
                  Acasă
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-yolk">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-label text-yolk">Unde</h2>
            <address className="mt-4 not-italic font-bold leading-relaxed">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.county}
            </address>
            <a href={telHref} className="mt-3 inline-block text-lg font-extrabold hover:text-yolk">
              {site.phoneDisplay}
            </a>
          </div>
          <div>
            <h2 className="type-label text-yolk">Program</h2>
            <ul className="mt-4 space-y-2 font-bold">
              {HOURS_ROWS.map((row) => (
                <li key={row.days}>
                  <span className="block text-mujdei/60">{row.days}</span>
                  {row.time}
                </li>
              ))}
            </ul>
            <SocialLinks className="mt-5" />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl overflow-hidden px-5 md:px-8">
          <Wordmark className="w-full text-yolk" />
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-6 text-sm text-mujdei/55 md:px-8">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Toate drepturile rezervate.
          </p>
          <p>Plata la ridicare. Comenzile se confirmă pe WhatsApp sau telefonic.</p>
        </div>
      </div>
    </footer>
  );
}
