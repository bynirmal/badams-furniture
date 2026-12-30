-- BADAM'S Furniture Store — Showroom Catalogue & Enquiry Schema
-- Applied to Supabase project: vihar (qcyooaxsupohywnuipyo)
-- Namespaced with `badams_` to keep existing project tables untouched.

create table if not exists public.badams_categories (
  id text primary key,
  name text not null,
  short_name text not null,
  tagline text not null,
  description text not null,
  image_url text not null,
  featured_label text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.badams_products (
  id text primary key,
  name text not null,
  category_id text not null references public.badams_categories(id) on delete restrict,
  category_label text not null,
  description text not null,
  full_description text not null,
  price_inr numeric(12, 2) check (price_inr is null or price_inr >= 0),
  price_note text,
  image_url text not null,
  angles jsonb not null default '[]'::jsonb,
  material text not null,
  dimensions text not null,
  warranty text not null,
  delivery_time text not null,
  badge text,
  finishes jsonb not null default '[]'::jsonb,
  highlights jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  in_stock boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.badams_enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 120),
  phone text not null check (char_length(trim(phone)) between 7 and 32),
  interest text not null check (char_length(trim(interest)) between 2 and 160),
  message text not null default '' check (char_length(message) <= 2000),
  product_id text references public.badams_products(id) on delete set null,
  preferred_finish text check (preferred_finish is null or char_length(preferred_finish) <= 80),
  source text not null default 'contact_form' check (source in ('contact_form', 'product_modal')),
  created_at timestamptz not null default now()
);

create index if not exists idx_badams_categories_sort
  on public.badams_categories (sort_order);

create index if not exists idx_badams_products_category_id
  on public.badams_products (category_id, sort_order);

create index if not exists idx_badams_products_featured
  on public.badams_products (featured, sort_order)
  where featured = true;

create index if not exists idx_badams_enquiries_created_at
  on public.badams_enquiries (created_at desc);

create index if not exists idx_badams_enquiries_product_id
  on public.badams_enquiries (product_id)
  where product_id is not null;

create or replace function public.badams_set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_badams_products_updated_at on public.badams_products;
create trigger trg_badams_products_updated_at
  before update on public.badams_products
  for each row execute function public.badams_set_updated_at();

alter table public.badams_categories enable row level security;
alter table public.badams_products enable row level security;
alter table public.badams_enquiries enable row level security;

revoke all on public.badams_categories from anon, authenticated;
revoke all on public.badams_products from anon, authenticated;
revoke all on public.badams_enquiries from anon, authenticated;

grant select on public.badams_categories to anon, authenticated;
grant select on public.badams_products to anon, authenticated;
grant insert on public.badams_enquiries to anon, authenticated;

drop policy if exists "Public can read badams categories" on public.badams_categories;
create policy "Public can read badams categories"
  on public.badams_categories
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read badams products" on public.badams_products;
create policy "Public can read badams products"
  on public.badams_products
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can submit badams enquiries" on public.badams_enquiries;
create policy "Public can submit badams enquiries"
  on public.badams_enquiries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(customer_name)) between 2 and 120
    and char_length(trim(phone)) between 7 and 32
    and char_length(trim(interest)) between 2 and 160
  );
