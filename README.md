# Ambiento

Single-page marketing website for **Ambiento** — premium interior finishing services (molerski radovi, dekorativne tehnike, ukrasne lajsne) across Serbia.

Built with Next.js 15 (App Router), Tailwind CSS 4, TypeScript. Deployable to Vercel.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in Resend credentials when available
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — start dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint

## Configuration

Contact placeholders live in `src/lib/contact.ts`. Replace `PHONE_NUMBER_TBD`, `WHATSAPP_NUMBER_TBD`, `VIBER_NUMBER_TBD`, `CONTACT_EMAIL_TBD` with real values when finalized.

Form submissions go to `/api/contact`. If `RESEND_API_KEY` is unset, the route logs the payload and returns success (dev fallback) — so the site stays functional before email is wired up.

All user-facing copy is Serbian latinica only and is centralized under `src/content/`.
