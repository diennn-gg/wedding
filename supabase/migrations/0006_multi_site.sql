-- Multi-tenant: every couple owns one site (invitation) at /<slug>.
create table sites (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$'),
  template text not null default 'trang-tho',
  groom_name text not null default '',
  bride_name text not null default '',
  wedding_date timestamptz,
  hero_image_url text,
  cover_image_url text,
  music_url text,
  invitation_text text not null default '',
  og_image_url text,
  created_at timestamptz not null default now()
);

insert into sites (owner_id, slug, template, groom_name, bride_name, wedding_date, hero_image_url, cover_image_url, music_url, invitation_text, og_image_url)
select (select id from auth.users order by created_at limit 1), 'minh-khang-quynh-chi', template, groom_name, bride_name, wedding_date,
       hero_image_url, cover_image_url, music_url, invitation_text, og_image_url
from site_settings where id = 1;

create function owns_site(sid uuid) returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from sites where id = sid and owner_id = auth.uid());
$$;

do $$
declare t text; p record;
begin
  foreach t in array array['events','story_items','photos','bank_accounts','guests','rsvps','wishes'] loop
    execute format('alter table %I add column site_id uuid references sites(id) on delete cascade', t);
    execute format('update %I set site_id = (select id from sites order by created_at limit 1)', t);
    execute format('alter table %I alter column site_id set not null', t);
    execute format('create index on %I (site_id)', t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t loop
      execute format('drop policy %I on %I', p.policyname, t);
    end loop;
    execute format('create policy "owner all" on %I for all using (owns_site(site_id)) with check (owns_site(site_id))', t);
  end loop;
  foreach t in array array['events','story_items','photos','bank_accounts'] loop
    execute format('create policy "public read" on %I for select using (true)', t);
  end loop;
end $$;

create policy "wishes public read approved" on wishes for select using (approved = true);

alter table guests drop constraint guests_slug_key;
alter table guests add constraint guests_site_slug_key unique (site_id, slug);

alter table sites enable row level security;
create policy "sites public read" on sites for select using (true);
create policy "sites owner insert" on sites for insert with check (owner_id = auth.uid());
create policy "sites owner update" on sites for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "sites owner delete" on sites for delete using (owner_id = auth.uid());

grant select on sites to anon;
grant select, insert, update, delete on sites to authenticated;
grant all on sites to service_role;

-- Storage: users may only write inside their own folder  media/<uid>/...
do $$ declare p record; begin
  for p in select policyname from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname like 'media%' loop
    execute format('drop policy %I on storage.objects', p.policyname);
  end loop;
end $$;
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "media owner write" on storage.objects for all to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);

drop table site_settings;
drop function is_admin();
drop table admins;
