/*
 * Facts about the restaurant, in one place. Taken from the old alegrin.ro
 * (home, meniu, contact) in December 2026. Change them here, never in a page.
 */

export const site = {
  name: "Alegrin",
  legalName: "Rotiseria Alegrin",
  motto: "o pui de-un pui",
  url: "https://alegrin.ro",
  founded: 2002,
  phoneDisplay: "0762 739 052",
  phoneE164: "+40762739052",
  /** WhatsApp number in international format, digits only. */
  whatsapp: "40762739052",
  address: {
    street: "Str. I.C. Brătianu, nr. 2",
    city: "Cristian",
    county: "Brașov",
    postalCode: "507055",
    country: "România",
  },
  geo: { lat: 45.6283237, lng: 25.4682276 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Alegrin+O+pui+de-un+pui+Cristian+Brasov",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2790.120094224076!2d25.4682276!3d45.628323699999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b34593e9aa9f59%3A0xeeb179433b6db8d6!2sAlegrin%3B%20O%20pui%20de-un%20pui!5e0!3m2!1sro!2sro!4v1782471849218!5m2!1sro!2sro",
  socials: {
    facebook: "https://www.facebook.com/RotAlegrin/",
    instagram: "https://www.instagram.com/rotiseria_alegrin/",
    tiktok: "https://www.tiktok.com/@rotiseria_alegrin",
  },
  /** Source of the family story told on /povestea. */
  pressUrl: "https://fwdbv.ro/de-la-ferma-la-afacere-de-succes-pui-rotisat-brasov/",
} as const;

export const telHref = `tel:${site.phoneE164}`;

export function whatsappHref(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/meniu", label: "Meniu", blurb: "Pui, platouri, cartofi, sosuri" },
  { href: "/povestea", label: "Povestea", blurb: "De la fermă la rotisor, din 2002" },
  { href: "/catering", label: "Catering", blurb: "Platouri pentru petreceri și birou" },
  { href: "/locatie", label: "Locație", blurb: "Program, hartă, cum ajungi" },
  { href: "/contact", label: "Contact", blurb: "Telefon, WhatsApp, rețele" },
] as const;
