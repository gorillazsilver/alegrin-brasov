"use client";

import { Minus, Phone, Plus, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FoodImage } from "@/components/food-image";
import { lockScroll } from "@/components/smooth-scroll";
import { cartCount, cartTotal, lineDetail, lineTotal, orderMessage, useCart } from "@/lib/cart";
import { findItem } from "@/lib/menu";
import { site, telHref, whatsappHref } from "@/lib/site";
import { cn, lei } from "@/lib/utils";

const WHEN = ["Cât mai repede", "În 30 de minute", "În 1 oră"] as const;

/** Loads the saved cart after mount, so server and client agree on first paint. */
export function CartHydrator() {
  useEffect(() => {
    void useCart.persist.rehydrate();
  }, []);
  return null;
}

/**
 * The cart, as a sheet: from the right on desktop, from the bottom on
 * phones. Lines with steppers, then name / phone / pickup time, then one big
 * button that opens WhatsApp with the order written out. No payment: the
 * guest pays on pickup.
 */
export function CartDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const clear = useCart((s) => s.clear);
  const pickup = useCart((s) => s.pickup);
  const setPickup = useCart((s) => s.setPickup);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [customTime, setCustomTime] = useState(!WHEN.includes(pickup.when as (typeof WHEN)[number]));

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      document.documentElement.classList.add("sheet-open");
      lockScroll(true);
    } else if (!open && el.open) el.close();
  }, [open]);

  const count = cartCount(lines);
  const total = cartTotal(lines);
  const weighed = lines.some((line) => line.grams);
  const preorder = lines.some((line) => findItem(line.itemId)?.preorder);

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (pickup.name.trim().length < 2) next.name = "Spune-ne cum te cheamă.";
    if (pickup.phone.replace(/\D/g, "").length < 10) next.phone = "Avem nevoie de un număr de telefon valid.";
    setErrors(next);
    if (Object.keys(next).length) return;
    window.open(whatsappHref(orderMessage(lines, pickup)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Coșul tău"
      onClose={() => {
        document.documentElement.classList.remove("sheet-open");
        lockScroll(false);
        setOpen(false);
        setSent(false);
      }}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current?.close();
      }}
      className="sheet fixed inset-0 h-dvh w-full"
    >
      <div
        data-lenis-prevent
        className="sheet-panel absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-[2rem] border-[3px] border-b-0 border-ink bg-cream sm:inset-y-3 sm:right-3 sm:left-auto sm:max-h-none sm:w-[440px] sm:rounded-[2rem] sm:border-b-[3px] sm:shadow-hard-lg"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b-[2.5px] border-ink px-5 py-4">
          <h2 className="type-h3 flex items-center gap-2">
            <ShoppingBag aria-hidden="true" className="size-6" strokeWidth={2.5} />
            Comanda ta
          </h2>
          <button type="button" onClick={() => dialog.current?.close()} className="btn btn-cream h-11 min-h-0 px-3" aria-label="Închide coșul">
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {sent ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="type-script text-5xl text-crimson">Mersi!</p>
            <p className="type-lead max-w-xs">
              S-a deschis WhatsApp cu comanda ta. Trimite mesajul și îți confirmăm noi ora de ridicare.
            </p>
            <p className="text-sm text-ink/70">Nu s-a deschis? Sună-ne la {site.phoneDisplay}.</p>
            <div className="mt-2 flex w-full flex-col gap-3">
              <button
                type="button"
                className="btn btn-ink"
                onClick={() => {
                  clear();
                  dialog.current?.close();
                }}
              >
                Am trimis, golește coșul
              </button>
              <button type="button" className="btn btn-cream" onClick={() => setSent(false)}>
                Înapoi la comandă
              </button>
            </div>
          </div>
        ) : count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="type-script text-5xl text-crimson">Ups!</p>
            <p className="type-lead">Coșul e gol. Puiul e cald.</p>
            <Link href="/meniu" onClick={() => dialog.current?.close()} className="btn btn-crimson">
              Vezi meniul
            </Link>
          </div>
        ) : (
          <form onSubmit={send} className="flex min-h-0 flex-1 flex-col" noValidate>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
              <ul className="space-y-3">
                {lines.map((line) => {
                  const item = findItem(line.itemId);
                  if (!item) return null;
                  return (
                    <li key={line.key} className="flex gap-3 rounded-2xl border-2 border-ink bg-mujdei p-2.5">
                      <FoodImage item={item} className="size-16 shrink-0 rounded-xl border-2 border-ink" sizes="64px" />
                      <div className="min-w-0 flex-1">
                        <p className="leading-tight font-extrabold">{item.name}</p>
                        {lineDetail(line) ? <p className="text-sm text-ink/70">{lineDetail(line)}</p> : null}
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <div className="flex items-center rounded-full border-2 border-ink bg-cream">
                            <button
                              type="button"
                              onClick={() => setQty(line.key, line.qty - 1)}
                              className="grid size-9 place-items-center rounded-full hover:bg-yolk"
                              aria-label={`Scade ${item.name}`}
                            >
                              <Minus className="size-4" strokeWidth={3} aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center font-black tabular-nums" aria-live="polite">
                              {line.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(line.key, line.qty + 1)}
                              className="grid size-9 place-items-center rounded-full hover:bg-yolk"
                              aria-label={`Adaugă încă un ${item.name}`}
                            >
                              <Plus className="size-4" strokeWidth={3} aria-hidden="true" />
                            </button>
                          </div>
                          <span className="font-black tabular-nums">{lei(lineTotal(line))}</span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <fieldset className="mt-6 space-y-3">
                <legend className="type-label mb-2">Ridicare din rotiserie</legend>
                <Field label="Nume" error={errors.name}>
                  <input
                    value={pickup.name}
                    onChange={(e) => setPickup({ name: e.target.value })}
                    autoComplete="name"
                    className="input"
                    placeholder="Cum te cheamă?"
                  />
                </Field>
                <Field label="Telefon" error={errors.phone}>
                  <input
                    value={pickup.phone}
                    onChange={(e) => setPickup({ phone: e.target.value })}
                    autoComplete="tel"
                    inputMode="tel"
                    type="tel"
                    className="input"
                    placeholder="07xx xxx xxx"
                  />
                </Field>
                <div>
                  <span className="mb-1.5 block text-sm font-extrabold">Când vii?</span>
                  <div className="flex flex-wrap gap-2">
                    {WHEN.map((when) => (
                      <Chip
                        key={when}
                        active={!customTime && pickup.when === when}
                        onClick={() => {
                          setCustomTime(false);
                          setPickup({ when });
                        }}
                      >
                        {when}
                      </Chip>
                    ))}
                    <Chip
                      active={customTime}
                      onClick={() => {
                        setCustomTime(true);
                        setPickup({ when: "La ora 13:00" });
                      }}
                    >
                      La o oră anume
                    </Chip>
                  </div>
                  {customTime ? (
                    <input
                      type="time"
                      min="10:00"
                      max="20:00"
                      step={900}
                      defaultValue={pickup.when.match(/\d{2}:\d{2}/)?.[0] ?? "13:00"}
                      onChange={(e) => setPickup({ when: `La ora ${e.target.value}` })}
                      className="input mt-2"
                      aria-label="Ora ridicării"
                    />
                  ) : null}
                </div>
                <Field label="Mențiuni (opțional)">
                  <textarea
                    value={pickup.notes}
                    onChange={(e) => setPickup({ notes: e.target.value })}
                    rows={2}
                    className="input min-h-20 py-2.5"
                    placeholder="Fără varză, sos în plus..."
                  />
                </Field>
              </fieldset>
            </div>

            <div className="shrink-0 border-t-[2.5px] border-ink bg-mujdei px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="flex items-baseline justify-between">
                <span className="font-extrabold">Total{weighed ? " estimat" : ""}</span>
                <span className="type-price text-crimson">{lei(total)}</span>
              </div>
              <p className="mt-1 text-xs text-ink/65">
                Plata la ridicare. {weighed ? "Puiul întreg se cântărește, prețul final poate varia puțin. " : ""}
                {preorder ? "Platoul Muncitoresc se face doar cu precomandă. " : ""}
              </p>
              <button type="submit" className="btn mt-3 w-full bg-[#25d366] text-ink">
                <WhatsAppGlyph />
                Trimite comanda pe WhatsApp
              </button>
              <a href={telHref} className="mt-2 flex items-center justify-center gap-2 py-2 text-sm font-extrabold underline-offset-4 hover:underline">
                <Phone aria-hidden="true" className="size-4" />
                Sau sună: {site.phoneDisplay}
              </a>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-extrabold">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-1 block text-sm font-bold text-crimson">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-10 rounded-full border-2 border-ink px-3.5 text-sm font-extrabold transition-transform duration-150 active:scale-95",
        active ? "bg-ink text-yolk" : "bg-mujdei hover:bg-yolk",
      )}
    >
      {children}
    </button>
  );
}

export function WhatsAppGlyph({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.6A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.4-8.4Z"
      />
    </svg>
  );
}
