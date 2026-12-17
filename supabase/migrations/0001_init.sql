-- Fase de despliegue. No se ha aplicado a ningún proyecto remoto.
create table if not exists public.daily_metrics (
  day date not null,
  metric text not null,
  grp text not null default '',
  page text not null,
  total integer not null default 0,
  primary key (day, metric, grp, page)
);

create table if not exists public.leads (
  email text primary key,
  locale text not null check (locale in ('es','en')),
  source text not null,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

-- Solo el servidor (service_role) accede: RLS activada y sin políticas.
alter table public.daily_metrics enable row level security;
alter table public.leads enable row level security;

create or replace function public.count_event(p_metric text, p_group text, p_page text)
returns void language sql security definer set search_path = '' as $$
  insert into public.daily_metrics (day, metric, grp, page, total)
  values ((now() at time zone 'Europe/Madrid')::date, p_metric, p_group, p_page, 1)
  on conflict (day, metric, grp, page) do update set total = public.daily_metrics.total + 1;
$$;
revoke all on function public.count_event(text, text, text) from public, anon, authenticated;
grant execute on function public.count_event(text, text, text) to service_role;
