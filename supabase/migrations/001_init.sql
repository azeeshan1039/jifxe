create extension if not exists "pgcrypto";

create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  name text not null,
  price integer not null,
  badge text,
  category text not null default 'Coats & Cardigans',
  description text not null default '',
  material text not null default '',
  fit text not null default '',
  care text not null default '',
  shipping_note text not null default '',
  featured boolean not null default false,
  is_new boolean not null default false,
  published boolean not null default true,
  colors jsonb not null default '[]'::jsonb,
  sizes jsonb not null default '["S","M","L","XL"]'::jsonb,
  images jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id text primary key,
  product_id text references public.products(id) on delete set null,
  author text not null,
  city text not null default '',
  rating integer not null default 5,
  body text not null,
  verified boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.pages (
  slug text primary key,
  title text not null,
  eyebrow text not null default '',
  body text not null default '',
  sections jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.settings (
  id text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id text primary key,
  email text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id text primary key,
  order_number text unique not null,
  full_name text not null,
  phone text not null,
  email text not null default '',
  address text not null,
  city text not null,
  postal_code text not null default '',
  instructions text not null default '',
  payment_method text not null default 'cod',
  status text not null default 'pending',
  subtotal integer not null,
  shipping integer not null,
  total integer not null,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.reviews enable row level security;
alter table public.pages enable row level security;
alter table public.settings enable row level security;
alter table public.subscribers enable row level security;
alter table public.orders enable row level security;

drop policy if exists "public read products" on public.products;
create policy "public read products" on public.products
  for select using (published = true);

drop policy if exists "public read reviews" on public.reviews;
create policy "public read reviews" on public.reviews
  for select using (published = true);

drop policy if exists "public insert reviews" on public.reviews;
create policy "public insert reviews" on public.reviews
  for insert with check (true);

drop policy if exists "public read pages" on public.pages;
create policy "public read pages" on public.pages
  for select using (true);

drop policy if exists "public read settings" on public.settings;
create policy "public read settings" on public.settings
  for select using (true);

drop policy if exists "public insert subscribers" on public.subscribers;
create policy "public insert subscribers" on public.subscribers
  for insert with check (true);

drop policy if exists "public insert orders" on public.orders;
create policy "public insert orders" on public.orders
  for insert with check (true);

drop policy if exists "public read own orders" on public.orders;
create policy "public read own orders" on public.orders
  for select using (true);

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "public upload product images" on storage.objects;
create policy "public upload product images" on storage.objects
  for insert with check (bucket_id = 'product-images');
