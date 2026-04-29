"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CheckIcon, ArrowIcon } from "@/components/ui/Icons";
import { formServiceOptions } from "@/content/services";
import type { FieldErrors } from "@/lib/validation";

const labelCls = "block text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-bronze-600)]";
const inputCls =
  "mt-2 w-full rounded-xl border border-[var(--color-stone-300)] bg-[var(--color-cream-50)] px-4 py-3 text-sm text-[var(--color-charcoal-900)] placeholder-[var(--color-charcoal-800)]/40 focus:border-[var(--color-walnut-700)] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold-500)]/40 transition";
const errCls = "mt-1.5 text-xs text-[#a4341d]";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});
    setServerMessage("");

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      city: String(fd.get("city") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: FieldErrors;
        message?: string;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
        return;
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("error");
        setServerMessage("Molimo proverite obavezna polja.");
        return;
      }
      if (res.status === 429) {
        setStatus("error");
        setServerMessage("Previše pokušaja. Sačekajte trenutak i pokušajte ponovo.");
        return;
      }
      setStatus("error");
      setServerMessage(
        data.message ??
          "Došlo je do greške pri slanju. Molimo pokušajte ponovo ili nas kontaktirajte telefonom.",
      );
    } catch {
      setStatus("error");
      setServerMessage(
        "Došlo je do greške pri slanju. Molimo pokušajte ponovo ili nas kontaktirajte telefonom.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-[var(--color-stone-300)] bg-[var(--color-cream-50)] p-8 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-gold-500)] text-[var(--color-charcoal-900)]">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl text-[var(--color-charcoal-900)]">
          Hvala!
        </h3>
        <p className="mt-2 text-sm text-[var(--color-charcoal-800)]/80">
          Vaš upit je poslat. Kontaktiraćemo vas u najkraćem roku.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm text-[var(--color-walnut-700)] underline-offset-4 hover:underline"
        >
          Pošaljite još jedan upit
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-[var(--color-stone-300)]/70 bg-[var(--color-cream-50)] p-6 sm:p-8"
      aria-describedby={serverMessage ? "form-status" : undefined}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className={labelCls}>
            Ime i prezime <span aria-hidden className="text-[var(--color-gold-500)]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={inputCls}
            placeholder="Vaše ime"
          />
          {errors.name && <p id="err-name" className={errCls}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelCls}>
            Telefon <span aria-hidden className="text-[var(--color-gold-500)]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className={inputCls}
            placeholder="+381 …"
          />
          {errors.phone && <p id="err-phone" className={errCls}>{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={inputCls}
            placeholder="(opciono)"
          />
          {errors.email && <p id="err-email" className={errCls}>{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="city" className={labelCls}>Mesto / grad</label>
          <input
            id="city"
            name="city"
            type="text"
            autoComplete="address-level2"
            className={inputCls}
            placeholder="npr. Beograd"
          />
        </div>

        <div>
          <label htmlFor="service" className={labelCls}>Vrsta radova</label>
          <select id="service" name="service" defaultValue="" className={`${inputCls} appearance-none`}>
            <option value="">Izaberite</option>
            {formServiceOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelCls}>
            Poruka <span aria-hidden className="text-[var(--color-gold-500)]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "err-message" : undefined}
            className={inputCls}
            placeholder="Ukratko opišite prostor, obim radova i željeni stil."
          />
          {errors.message && <p id="err-message" className={errCls}>{errors.message}</p>}
        </div>

        {/* honeypot — hidden from users, detected on server */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && serverMessage && (
        <p id="form-status" role="alert" className="mt-5 rounded-xl bg-[#fbe9e3] px-4 py-3 text-sm text-[#7a2515]">
          {serverMessage}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[var(--color-charcoal-800)]/55">
          Slanjem upita pristajete da vas kontaktiramo radi odgovora.
        </p>
        <Button type="submit" variant="primary" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Slanje…" : "Pošaljite upit"} <ArrowIcon />
        </Button>
      </div>
    </form>
  );
}
