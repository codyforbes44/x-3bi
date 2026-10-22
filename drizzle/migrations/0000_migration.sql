create type public.app_role as enum ('admin', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create table public.resource_clicks (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  referrer_path text,
  created_at timestamptz not null default now()
);
create index resource_clicks_slug_created on public.resource_clicks (slug, created_at desc);
grant select on public.resource_clicks to authenticated;
grant all on public.resource_clicks to service_role;
alter table public.resource_clicks enable row level security;
create policy "Admins read clicks" on public.resource_clicks for select to authenticated using (public.has_role(auth.uid(), 'admin'));

create table public.affiliate_revenue (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  month date not null,
  amount_cents integer not null check (amount_cents >= 0),
  note text,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.affiliate_revenue to authenticated;
grant all on public.affiliate_revenue to service_role;
alter table public.affiliate_revenue enable row level security;
create policy "Admins manage revenue" on public.affiliate_revenue for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create or replace function public.resource_click_stats()
returns table (slug text, last_7 bigint, last_30 bigint, all_time bigint)
language sql stable security invoker set search_path = public
as $$
  select slug,
    count(*) filter (where created_at > now() - interval '7 days'),
    count(*) filter (where created_at > now() - interval '30 days'),
    count(*)
  from public.resource_clicks group by slug
$$;
grant execute on function public.resource_click_stats() to authenticated, service_role;