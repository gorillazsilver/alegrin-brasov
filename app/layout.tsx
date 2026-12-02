import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Nunito, Shrikhand } from "next/font/google";
import "./globals.css";
import { CartFab } from "@/components/cart/cart-button";
import { CartDrawer, CartHydrator } from "@/components/cart/cart-drawer";
import { Header } from "@/components/header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { HOURS } from "@/lib/hours";
import { site } from "@/lib/site";

/*
 * Three voices (docs/brand-brief.md). latin-ext on all three for ă â î ș ț.
 *   Bricolage Grotesque  shouty condensed caps (wdth axis, run at 75%)
 *   Shrikhand            fat retro italic: the motto, "UMM", prices
 *   Nunito               rounded body, like the logo's wordmark
 */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth", "opsz"],
});

const shrikhand = Shrikhand({
  variable: "--font-shrikhand",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Alegrin · o pui de-un pui · Pui la rotisor în Cristian, Brașov",
    template: "%s · Alegrin, o pui de-un pui",
  },
  description:
    "Rotiseria Alegrin din Cristian, Brașov: pui românesc gătit 2 ore la rotisor, cartofi prăjiți în coajă și sosuri făcute în casă. Din 2002. Comandă pe WhatsApp și ridici cald.",
  keywords: ["pui la rotisor Brașov", "rotiserie Cristian", "Alegrin", "o pui de-un pui", "pui rotisat Brașov", "platouri petrecere Brașov"],
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: "Alegrin",
    images: [{ url: "/food/pui-platou-lemn.webp", width: 1400, height: 933, alt: "Pui la rotisor Alegrin cu cartofi și sosuri" }],
  },
  icons: { icon: "/brand/logo.jpeg", apple: "/brand/logo.jpeg" },
};

export const viewport: Viewport = {
  themeColor: "#fff3df",
  width: "device-width",
  initialScale: 1,
};

/** Restaurant structured data, for Google's local results. */
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.legalName,
  alternateName: "Alegrin, o pui de-un pui",
  url: site.url,
  telephone: site.phoneE164,
  image: `${site.url}/food/pui-platou-lemn.webp`,
  servesCuisine: ["Pui la rotisor", "Românească"],
  priceRange: "$",
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.county,
    postalCode: site.address.postalCode,
    addressCountry: "RO",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: HOURS.map(([open, close], day) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: DAYS[day],
    opens: `${open}:00`,
    closes: `${close}:00`,
  })),
  sameAs: Object.values(site.socials),
  hasMenu: `${site.url}/meniu`,
};

/* Runs before paint: hide animated elements only when motion is allowed and JS runs. */
const motionGate = `(function(){var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('m');setTimeout(function(){if(!window.__motion)d.classList.add('m-off')},3000)}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${bricolage.variable} ${shrikhand.variable} ${nunito.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <SmoothScroll />
        <CartHydrator />
        <Header />
        {children}
        <CartFab />
        <CartDrawer />
      </body>
    </html>
  );
}
