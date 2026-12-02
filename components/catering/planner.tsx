"use client";

import { Briefcase, Cake, Minus, PartyPopper, Plus, ShoppingBag, Trophy, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { WhatsAppGlyph } from "@/components/cart/cart-drawer";
import { FoodImage } from "@/components/food-image";
import { useCart } from "@/lib/cart";
import { findItem } from "@/lib/menu";
import { whatsappHref } from "@/lib/site";
import { cn, lei } from "@/lib/utils";

const OCCASIONS = [
  { id: "Aniversare", icon: Cake },
  { id: "Meci", icon: Trophy },
  { id: "Birou", icon: Briefcase },
  { id: "Petrecere", icon: PartyPopper },
] as const;

/**
 * Rough platter maths, on the generous side: Platoul Alegrin feeds 6–8 (we
 * count 7), Platoul Nehotărâtului 2–3 (we count 2.5) for what is left.
 */
function suggest(people: number) {
  const big = Math.floor(people / 7);
  const rest = people - big * 7;
  const small = rest > 0 ? Math.ceil(rest / 2.5) : 0;
  return [
    { id: "platou-alegrin", qty: big },
    { id: "platou-nehotarat", qty: small },
  ].filter((row) => row.qty > 0);
}

export function CateringPlanner() {
  const [people, setPeople] = useState(10);
  const [occasion, setOccasion] = useState<string>("Aniversare");
  const [date, setDate] = useState("");
  const [rows, setRows] = useState(() => suggest(10));
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);

  const changePeople = (value: number) => {
    const next = Math.min(80, Math.max(2, value));
    setPeople(next);
    setRows(suggest(next));
  };

  const total = useMemo(() => rows.reduce((sum, row) => sum + (findItem(row.id)?.price ?? 0) * row.qty, 0), [rows]);

  const message = [
    "Salut, Alegrin! Aș vrea o comandă pentru un eveniment:",
    `• Ocazie: ${occasion}`,
    `• Persoane: ${people}`,
    date ? `• Data: ${new Date(date).toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" })}` : "",
    ...rows.map((row) => `• ${row.qty} × ${findItem(row.id)?.name}`),
    `Total estimat: ${lei(total)}`,
    "Mă puteți ajuta să confirm?",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="card grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-7 border-b-[2.5px] border-ink bg-yolk p-6 md:p-9 lg:border-r-[2.5px] lg:border-b-0">
        <div>
          <p className="type-label">1 · Câți sunteți?</p>
          <div className="mt-3 flex items-center gap-3">
            <button type="button" onClick={() => changePeople(people - 1)} className="btn btn-cream size-14 min-h-0 p-0" aria-label="Mai puține persoane">
              <Minus className="size-6" strokeWidth={3} aria-hidden="true" />
            </button>
            <p className="flex-1 text-center" aria-live="polite">
              <span className="type-h1 tabular-nums">{people}</span>
              <span className="block text-sm font-extrabold">persoane</span>
            </p>
            <button type="button" onClick={() => changePeople(people + 1)} className="btn btn-cream size-14 min-h-0 p-0" aria-label="Mai multe persoane">
              <Plus className="size-6" strokeWidth={3} aria-hidden="true" />
            </button>
          </div>
          <input
            type="range"
            min={2}
            max={80}
            value={people}
            onChange={(e) => changePeople(Number(e.target.value))}
            aria-label="Număr de persoane"
            className="mt-4 w-full accent-[var(--crimson)]"
          />
        </div>

        <div>
          <p className="type-label">2 · Ce sărbătoriți?</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {OCCASIONS.map(({ id, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={occasion === id}
                onClick={() => setOccasion(id)}
                className={cn(
                  "flex min-h-12 items-center gap-2 rounded-2xl border-[2.5px] border-ink px-3 font-extrabold transition-transform active:scale-95",
                  occasion === id ? "bg-ink text-yolk" : "bg-mujdei hover:-rotate-1",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {id}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="type-label">3 · Când? (opțional)</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input mt-3" />
        </label>
      </div>

      <div className="flex flex-col gap-5 p-6 md:p-9">
        <p className="type-label flex items-center gap-2 text-crimson">
          <Users className="size-4" aria-hidden="true" /> Propunerea noastră
        </p>
        <ul className="space-y-3">
          {rows.map((row) => {
            const item = findItem(row.id);
            if (!item) return null;
            return (
              <li key={row.id} className="flex items-center gap-4 rounded-[1.4rem] border-[2.5px] border-ink bg-cream p-3">
                <FoodImage item={item} className="size-20 shrink-0 rounded-2xl border-2 border-ink" sizes="80px" />
                <div className="min-w-0 flex-1">
                  <p className="leading-tight font-black">{item.name}</p>
                  <p className="text-sm text-ink/65">
                    {item.serves} · {lei(item.price)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="grid size-9 place-items-center rounded-full border-2 border-ink bg-mujdei"
                    aria-label={`Mai puține ${item.name}`}
                    onClick={() => setRows((r) => r.map((x) => (x.id === row.id ? { ...x, qty: Math.max(0, x.qty - 1) } : x)))}
                  >
                    <Minus className="size-4" strokeWidth={3} aria-hidden="true" />
                  </button>
                  <span className="type-script w-8 text-center text-2xl">{row.qty}</span>
                  <button
                    type="button"
                    className="grid size-9 place-items-center rounded-full border-2 border-ink bg-mujdei"
                    aria-label={`Mai multe ${item.name}`}
                    onClick={() => setRows((r) => r.map((x) => (x.id === row.id ? { ...x, qty: x.qty + 1 } : x)))}
                  >
                    <Plus className="size-4" strokeWidth={3} aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
          {rows.every((row) => row.id !== "platou-suflet-pereche") ? (
            <li>
              <button
                type="button"
                onClick={() => setRows((r) => [...r, { id: "platou-suflet-pereche", qty: 1 }])}
                className="text-sm font-extrabold underline decoration-2 underline-offset-4 hover:text-crimson"
              >
                + Adaugă și un Platou Suflet-Pereche
              </button>
            </li>
          ) : null}
        </ul>

        <div className="mt-auto rounded-[1.4rem] border-[2.5px] border-dashed border-ink/40 p-4">
          <div className="flex items-baseline justify-between">
            <span className="font-extrabold">Total estimat</span>
            <span className="type-price text-3xl text-crimson">{lei(total)}</span>
          </div>
          <p className="mt-1 text-sm text-ink/65">
            ≈ {people ? lei(Math.round(total / people)) : "0 lei"} de persoană. Cantități orientative, le ajustăm împreună.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25d366] text-ink">
            <WhatsAppGlyph />
            Cere pe WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-crimson"
            onClick={() => {
              rows.forEach((row) => row.qty > 0 && add(row.id, {}, undefined, row.qty));
              setOpen(true);
            }}
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            Pune în coș
          </button>
        </div>
      </div>
    </div>
  );
}
