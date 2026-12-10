alter table public.products
  add column if not exists quantity integer not null default 0;

alter table public.orders
  alter column payment_method set default 'online';
