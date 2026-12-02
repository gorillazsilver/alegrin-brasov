# Alegrin: brand brief for the new site

Rotiseria Alegrin: rotisserie chicken in Cristian, Brașov, family-run since 2002.
Motto (mandatory, everywhere): **o pui de-un pui**. Voice: **UMM, TASTYYYY.** Loud, warm, local, a bit cheeky.

## 1. How the big players build their look

| Brand | Colour system | Type system | The trick worth stealing |
|---|---|---|---|
| **KFC** | Red `#E4002B` + white, stripes from the bucket | Heavy condensed caps (National 2 Condensed) | One device (the stripes) repeated until it *is* the brand |
| **McDonald's** | Red `#DA291C` + golden yellow `#FFC72C` | Rounded geometric (Speedee) | Red + yellow = appetite and speed; yellow carries the logo, red carries the urgency |
| **Burger King** (2021) | Fiery red, flaming orange, BBQ brown, mayo cream `#F5EBDC` | Chunky retro rounded ("Flame") | Food-coloured palette and soft, "melty" type: the brand looks like the food |
| **Subway** | Yellow `#FFC600` + green `#008C15` | Custom grotesque, arrows | Green owns "fresh"; arrows give motion and direction |
| **Uncle John** (RO) | Cyan accent `#1BB0CE` on dark, orange highlights | Condensed display (Bebas Neue / Anton) + Montserrat | Tall condensed caps for menu boards and prices |
| **Dristor Kebap** (RO) | Red / warm, street-food | Poppins (geometric) | Volume, value, product close-ups; no frills |
| **Cartofserie** (RO) | Yellow-led (fries) | Playful display | Site did not load during research; based on public branding only |
| **FryDay** (RO) | Red `#E74C3C` | Rubik | Friendly rounded sans for a fried-food brand |

Patterns:
1. **Warm hues sell food.** Red for urgency and appetite, yellow/orange for warmth and fun. Almost every brand uses them.
2. **Display type is heavy and either condensed (KFC, Uncle John) or rounded (McDonald's, BK).** Body copy is a plain, friendly sans.
3. **One repeatable device** (stripes, arches, arrows) makes a small brand look big.
4. **Cream, not white,** reads "food" and "real" (BK's mayo, our mujdei).

## 2. Where Alegrin goes next

Same appetite colours as everyone, but **anchored by the logo's deep ink-teal**, which no competitor uses. That makes Alegrin recognisable in a sea of red.

### Palette (from the logo, pushed)

| Token | Hex | Name | Role |
|---|---|---|---|
| `--ink` | `#0F2A36` | Cerneală (logo head) | Text, dark sections, hard shadows |
| `--crimson` | `#E01E48` | Creastă (comb) | Urgency: CTAs, prices, the cart |
| `--yolk` | `#F6B73C` | Gălbenuș (beak) | Fun: stickers, tape, highlights |
| `--crust` | `#C8642B` | Crustă (roasted skin) | Warm accent, gradients behind food |
| `--cream` | `#FFF3DF` | Maioneză | Page ground |
| `--mujdei` | `#FFFAF0` | Mujdei | Cards |

Rules: food photos always sit on cream or crust, never on crimson. Crimson is for actions; if everything is red, nothing is.

### Type

- **Display: Bricolage Grotesque**, extra-bold, condensed axis. Shouty menu-board caps (KFC/Uncle John pattern) with a quirky, hand-made edge.
- **Accent: Shrikhand.** Fat retro italic for the motto, "UMM" moments and prices (BK's melty pattern, but ours).
- **Body: Nunito.** Rounded, like the logo's wordmark. Friendly and readable on phones.

All three load `latin-ext` for ă, â, î, ș, ț.

### The device: the comb and the spit

- **The comb (creasta):** a scalloped edge in crimson, used as section dividers and "drips".
- **The spit (rotisorul):** things *rotate* in. Headlines flip on a horizontal axis like a chicken on a spit; the 3D hero mark turns on a skewer.
- **Tape:** a yolk marquee tape with "UMM TASTYYYY ✦ O PUI DE-UN PUI", its speed tied to the scroll.
- **Stickers:** round yolk price stickers, slightly rotated, like a deli price gun.
- **Hard ink shadows** (`4px 4px 0`) on buttons and cards: punchy, print-like, fast to render.

## 3. Motion principles

1. **Fast in, bouncy settle.** Entrances use `back.out` / elastic settles; nothing slower than 0.7 s.
2. **Rotation = rotisor.** Flips around X, a slowly turning 3D mark on a spit.
3. **Food flies to the cart.** Add-to-cart sends the photo to the cart button, which bounces and pops its counter.
4. **Page changes are a sauce wipe:** native View Transitions, the new page sweeps up over the old one.
5. **Respect `prefers-reduced-motion`:** everything still works, nothing moves.
6. **Phones first:** native touch scroll (Lenis only smooths wheel), no scroll-jacking, a 3D lite mode on weak devices.
