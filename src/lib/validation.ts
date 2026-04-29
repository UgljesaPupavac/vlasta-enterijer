import { formServiceOptions } from "@/content/services";

export type ContactPayload = {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  service?: string;
  message: string;
  website?: string; // honeypot
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const phoneRegex = /^[+()\d][\d\s\-().]{5,24}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(input: Partial<ContactPayload>): {
  ok: boolean;
  errors: FieldErrors;
  data?: ContactPayload;
} {
  const errors: FieldErrors = {};

  const name = (input.name ?? "").trim();
  if (!name) errors.name = "Unesite ime.";
  else if (name.length < 2) errors.name = "Ime mora imati najmanje 2 karaktera.";
  else if (name.length > 80) errors.name = "Ime je predugo.";

  const phone = (input.phone ?? "").trim();
  if (!phone) errors.phone = "Unesite broj telefona.";
  else if (!phoneRegex.test(phone)) errors.phone = "Unesite ispravan broj telefona.";

  const email = (input.email ?? "").trim();
  if (email && !emailRegex.test(email)) errors.email = "Unesite ispravnu email adresu.";

  const city = (input.city ?? "").trim();
  if (city.length > 80) errors.city = "Naziv mesta je predugačak.";

  const service = (input.service ?? "").trim();
  if (service && !formServiceOptions.includes(service as (typeof formServiceOptions)[number])) {
    errors.service = "Izaberite ponuđenu opciju.";
  }

  const message = (input.message ?? "").trim();
  if (!message) errors.message = "Napišite poruku.";
  else if (message.length < 5) errors.message = "Poruka je prekratka.";
  else if (message.length > 4000) errors.message = "Poruka je preduga.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: { name, phone, email: email || undefined, city: city || undefined, service: service || undefined, message },
  };
}
