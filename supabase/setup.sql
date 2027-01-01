create table if not exists public.site_content (key text primary key, value jsonb not null);
alter table public.site_content enable row level security;
grant select, insert, update on public.site_content to service_role;
insert into storage.buckets (id, name, public) values ('project-images', 'project-images', true)
on conflict (id) do nothing;
