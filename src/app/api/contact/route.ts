import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { validateContact } from "@/lib/validation";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmail(data: {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  service?: string;
  message: string;
}) {
  const rows: [string, string | undefined][] = [
    ["Ime", data.name],
    ["Telefon", data.phone],
    ["Email", data.email],
    ["Mesto / grad", data.city],
    ["Vrsta radova", data.service],
  ];
  const html = `
    <div style="font-family:Helvetica,Arial,sans-serif;color:#1a1714;background:#fbf8f3;padding:24px">
      <h2 style="font-family:Georgia,serif;color:#4a3522;margin:0 0 16px">Novi upit — Ambiento</h2>
      <table style="border-collapse:collapse;width:100%;max-width:560px">
        ${rows
          .filter(([, v]) => v)
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 12px;background:#f5efe5;font-weight:600;width:140px">${k}</td><td style="padding:8px 12px;background:#fff">${escapeHtml(v!)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="font-family:Georgia,serif;color:#4a3522;margin:24px 0 8px">Poruka</h3>
      <p style="white-space:pre-wrap;background:#fff;padding:12px 16px;border-radius:8px">${escapeHtml(
        data.message,
      )}</p>
    </div>
  `;
  const text = [
    `Novi upit — Ambiento`,
    ``,
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    ``,
    `Poruka:`,
    data.message,
  ].join("\n");
  return { html, text };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Neispravan zahtev." },
      { status: 400 },
    );
  }

  const input = (body ?? {}) as Record<string, unknown>;

  // Honeypot — silently accept and discard
  if (typeof input.website === "string" && input.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Rate limit per IP (best-effort)
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const rl = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 60_000 });
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, message: "Previše pokušaja. Sačekajte trenutak i pokušajte ponovo." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec ?? 30) } },
    );
  }

  const result = validateContact({
    name: typeof input.name === "string" ? input.name : "",
    phone: typeof input.phone === "string" ? input.phone : "",
    email: typeof input.email === "string" ? input.email : "",
    city: typeof input.city === "string" ? input.city : "",
    service: typeof input.service === "string" ? input.service : "",
    message: typeof input.message === "string" ? input.message : "",
  });

  if (!result.ok || !result.data) {
    return NextResponse.json(
      { ok: false, errors: result.errors, message: "Molimo proverite obavezna polja." },
      { status: 422 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  // Dev fallback — keep site functional before email is wired up
  if (!apiKey || !to || !from) {
    console.log("[contact] Resend not configured — payload:", result.data);
    return NextResponse.json({ ok: true, dev: true });
  }

  try {
    const resend = new Resend(apiKey);
    const { html, text } = buildEmail(result.data);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: result.data.email,
      subject: `Ambiento — novi upit: ${result.data.name}`,
      html,
      text,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json(
        { ok: false, message: "Došlo je do greške pri slanju. Molimo pokušajte ponovo ili nas kontaktirajte telefonom." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] unexpected:", err);
    return NextResponse.json(
      { ok: false, message: "Došlo je do greške pri slanju. Molimo pokušajte ponovo ili nas kontaktirajte telefonom." },
      { status: 500 },
    );
  }
}
