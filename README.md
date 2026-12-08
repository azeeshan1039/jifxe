# JIFXE

Editorial fashion storefront and admin CMS, rebuilt from the [JIFXE Figma design](https://swoop-angel-51874823.figma.site/) in Next.js.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Supabase Postgres + Storage (with a local JSON fallback for development)
- Credential login for `/admin` (HMAC-signed session cookie)

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

Default login:

- `admin@jifxe.com`
- `jifxe-admin`

## Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Put URL, anon key, and service role key in `.env.local`.
3. Run `supabase/migrations/001_init.sql` in the SQL editor (creates tables, RLS, and the `product-images` bucket).
4. Seed the Figma catalog:

```bash
npx tsx scripts/seed.ts
```

Without Supabase keys the app still runs using `.data/store.json`, so you can develop the store and admin locally first.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run seed` — write catalog into Supabase
