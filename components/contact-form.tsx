"use client";

import { useState } from "react";
import { WhatsAppGlyph } from "@/components/cart/cart-drawer";
import { whatsappHref } from "@/lib/site";

/** A short message that opens in WhatsApp, already written. Nothing is stored. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  return (
    <form
      noValidate
      className="card space-y-4 p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        if (text.trim().length < 3) return setError("Scrie-ne câteva cuvinte.");
        setError("");
        const body = `Salut, Alegrin!${name ? ` Sunt ${name.trim()}.` : ""}\n\n${text.trim()}`;
        window.open(whatsappHref(body), "_blank", "noopener,noreferrer");
      }}
    >
      <label className="block">
        <span className="mb-1.5 block text-sm font-extrabold">Nume (opțional)</span>
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="input" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-extrabold">Mesaj</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} className="input py-3" placeholder="Salut! Aș vrea să întreb..." />
        {error ? (
          <span role="alert" className="mt-1 block text-sm font-bold text-crimson">
            {error}
          </span>
        ) : null}
      </label>
      <button type="submit" className="btn w-full bg-[#25d366] text-ink">
        <WhatsAppGlyph />
        Trimite pe WhatsApp
      </button>
    </form>
  );
}
