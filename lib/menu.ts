/*
 * The whole menu. Prices are in bani (3700 = 37 lei). Copied from the old
 * alegrin.ro/meniu in December 2026: edit prices and items here only.
 *
 * `photo` points at public/food. An item without a photo shows a drawn
 * placeholder (components/food-image.tsx) until the new photo shoot.
 */

export type Choice = { id: string; label: string };
export type OptionGroup = { id: string; label: string; choices: Choice[] };

export type MenuItem = {
  id: string;
  name: string;
  /** One line on what is in it. */
  description?: string;
  /** Grams or pieces as printed on the old menu. */
  portion?: string;
  /** Price per portion, in bani. */
  price: number;
  /**
   * Sold by weight. `price` is per 100 g and the guest picks an estimated
   * weight; the shop weighs it on pickup.
   */
  byWeight?: { grams: number[] };
  options?: OptionGroup[];
  serves?: string;
  /** Needs a pre-order (Platoul Muncitoresc). */
  preorder?: boolean;
  photo?: string;
  placeholder?: Placeholder;
  tag?: string;
  /** Shown in the homepage best-sellers. */
  featured?: boolean;
};

export type Placeholder = "fries" | "salad" | "pickles" | "sauce" | "bread" | "cutlery" | "sandwich" | "ribs" | "chicken";

export type Category = {
  id: string;
  title: string;
  /** The shouty line under the title. */
  kicker: string;
  items: MenuItem[];
};

const SAUCE: OptionGroup = {
  id: "sos",
  label: "Sos",
  choices: [
    { id: "alegrin", label: "Sos Alegrin" },
    { id: "mujdei", label: "Mujdei" },
  ],
};

export const MENU: Category[] = [
  {
    id: "meniuri",
    title: "Meniuri",
    kicker: "Totul într-o cutie. Cartofi incluși, evident.",
    items: [
      {
        id: "jumatate-pui",
        name: "Jumătate de pui la rotisor",
        description: "Pui rotisat 350g, cartofi prăjiți 150g, sos Alegrin sau mujdei 50g",
        price: 3700,
        options: [SAUCE],
        photo: "/food/pui-intreg.webp",
        tag: "Clasicul",
        featured: true,
      },
      {
        id: "fingers",
        name: "Fingers / Șnițel de pui",
        description: "Piept de pui 200g, cartofi prăjiți 200g, salată de varză 100g, sos Alegrin sau mujdei 50g",
        price: 3900,
        options: [SAUCE],
        photo: "/food/fingers.webp",
        featured: true,
      },
      {
        id: "aripioare",
        name: "Aripioare picante / natur",
        description: "Aripioare 200g, cartofi prăjiți 200g, salată de varză 100g, sos Alegrin sau mujdei 50g",
        price: 3700,
        options: [
          {
            id: "gust",
            label: "Aripioare",
            choices: [
              { id: "picante", label: "Picante" },
              { id: "natur", label: "Natur" },
            ],
          },
          SAUCE,
        ],
        photo: "/food/fingers.webp",
      },
      {
        id: "nehotaratul",
        name: "Nehotărâtul",
        description:
          "Fingers, aripioare natur, aripioare picante 200g, cartofi prăjiți 200g, salată de varză 100g, sos Alegrin sau mujdei 50g",
        price: 4000,
        options: [SAUCE],
        photo: "/food/nehotarat.webp",
        tag: "Puțin din toate",
      },
      {
        id: "sendvis",
        name: "Sendviș Alegrin",
        description: "Carne rotisată, mozzarella, salată de varză, sos Alegrin, ketchup",
        portion: "350g",
        price: 2400,
        placeholder: "sandwich",
        tag: "Din 2002",
      },
      {
        id: "costite",
        name: "Meniu Costițe de pui",
        description: "Costițe de pui ~150g, cartofi prăjiți 200g, salată de varză 100g, sos Alegrin sau mujdei",
        price: 3700,
        options: [SAUCE],
        placeholder: "ribs",
      },
      {
        id: "trenulet",
        name: "Meniu Trenuleț",
        description: "Sendviș Alegrin cu carne rotisată, cartofi prăjiți 150g, sos Alegrin sau mujdei",
        price: 3200,
        options: [SAUCE],
        placeholder: "sandwich",
      },
    ],
  },
  {
    id: "platouri",
    title: "Platouri",
    kicker: "Pentru când vine gașca. Sau doar foamea mare.",
    items: [
      {
        id: "platou-nehotarat",
        name: "Platoul Nehotărâtului",
        description:
          "Jumătate pui rotisat, fingers, aripioare picante, aripioare natur, costițe (câte 2 buc.), cartofi prăjiți 300g, sos Alegrin, mujdei",
        price: 8200,
        serves: "2–3 persoane",
        photo: "/food/nehotarat.webp",
        tag: "Best seller",
        featured: true,
      },
      {
        id: "platou-suflet-pereche",
        name: "Platoul Suflet-Pereche",
        description: "2 jumătăți de pui rotisat, 2 porții cartofi prăjiți 300g, sos Alegrin, mujdei",
        price: 8200,
        serves: "2–3 persoane",
        photo: "/food/suflet-pereche.webp",
      },
      {
        id: "platou-muncitoresc",
        name: "Platoul Muncitoresc",
        description: "Ciolan rotisat ~1kg, 2 porții cartofi prăjiți 300g, sos Alegrin, mujdei",
        price: 9200,
        serves: "2–3 persoane",
        preorder: true,
        photo: "/food/muncitoresc.webp",
        tag: "Doar cu precomandă",
      },
      {
        id: "platou-alegrin",
        name: "Platoul Alegrin",
        description: "Fingers, aripioare picante, aripioare natur, costițe ~800g, 1 pui rotisat · ~2kg",
        price: 14900,
        serves: "6–8 persoane",
        photo: "/food/pui-platou-lemn.webp",
        tag: "Pentru petreceri",
      },
    ],
  },
  {
    id: "individuale",
    title: "Produse individuale",
    kicker: "Fă-ți singur combinația perfectă.",
    items: [
      {
        id: "pui-rotisor",
        name: "Pui la rotisor",
        description: "Întreg, gătit 2 ore. Se cântărește la ridicare.",
        portion: "100g",
        price: 490,
        byWeight: { grams: [1000, 1200, 1400] },
        photo: "/food/rotisor.webp",
        tag: "Vedeta",
      },
      { id: "cartofi", name: "Cartofi prăjiți", description: "Cartofi proaspeți, prăjiți în coajă", portion: "150g", price: 900, placeholder: "fries" },
      { id: "salata-varza", name: "Salată de varză", portion: "150g", price: 600, placeholder: "salad" },
      { id: "salata-muraturi", name: "Salată de murături", portion: "150g", price: 800, placeholder: "pickles" },
      { id: "sos-alegrin", name: "Sos Alegrin", description: "Rețeta casei, făcut de la zero", portion: "50g", price: 600, placeholder: "sauce" },
      { id: "mujdei", name: "Mujdei", description: "Usturoi serios. Ai fost avertizat.", portion: "50g", price: 600, placeholder: "sauce" },
      { id: "paine", name: "Pâine", portion: "250g", price: 600, placeholder: "bread" },
      { id: "tacamuri", name: "Tacâmuri", portion: "1 buc", price: 100, placeholder: "cutlery" },
    ],
  },
];

export const ALL_ITEMS = MENU.flatMap((category) => category.items);

export function findItem(id: string) {
  return ALL_ITEMS.find((item) => item.id === id);
}

/** Line price in bani for a chosen weight, or the plain price. */
export function unitPrice(item: MenuItem, grams?: number) {
  return item.byWeight && grams ? Math.round((item.price * grams) / 100) : item.price;
}
