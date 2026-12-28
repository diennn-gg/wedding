-- iwedding schema + RLS. Run in Supabase SQL editor (or `supabase db push`).

create table site_settings (
  id int primary key default 1 check (id = 1),
  groom_name text not null default '',
  bride_name text not null default '',
  wedding_date timestamptz,
  hero_image_url text,
  music_url text,
  invitation_text text not null default '',
  theme_color text not null default '#b5838d',
  og_image_url text
);
insert into site_settings (id) values (1);

create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null default 'ceremony',
  starts_at timestamptz not null,
  venue_name text not null default '',
  address text not null default '',
  map_url text,
  note text,
  sort_order int not null default 0
);

create table story_items (
  id uuid primary key default gen_random_uuid(),
  date_label text not null default '',
  title text not null,
  content text not null default '',
  image_url text,
  sort_order int not null default 0
);

create table photos (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  caption text,
  sort_order int not null default 0
);

create table bank_accounts (
  id uuid primary key default gen_random_uuid(),
  owner_role text not null check (owner_role in ('groom','bride')),
  bank_name text not null,
  account_number text not null,
  account_holder text not null,
  qr_url text
);

create table guests (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  display_name text not null,
  group_tag text
);

create table rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid references guests(id) on delete set null,
  name text not null check (char_length(name) between 1 and 100),
  attending boolean not null,
  party_size int not null default 1 check (party_size between 1 and 20),
  message text check (char_length(message) <= 1000),
  created_at timestamptz not null default now()
);

create table wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  message text not null check (char_length(message) between 1 and 1000),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Admin = authenticated user whose email is listed here.
create table admins (email text primary key);
create function is_admin() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where email = auth.jwt() ->> 'email');
$$;

-- RLS
alter table site_settings enable row level security;
alter table events        enable row level security;
alter table story_items   enable row level security;
alter table photos        enable row level security;
alter table bank_accounts enable row level security;
alter table guests        enable row level security;
alter table rsvps         enable row level security;
alter table wishes        enable row level security;
alter table admins        enable row level security;

-- public read content; admin write
do $$
declare t text;
begin
  foreach t in array array['site_settings','events','story_items','photos','bank_accounts','guests'] loop
    execute format('create policy "%1$s public read" on %1$I for select using (true)', t);
    execute format('create policy "%1$s admin write" on %1$I for all using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;

-- rsvps: anyone inserts, only admin reads/changes
create policy "rsvps anon insert" on rsvps for insert with check (true);
create policy "rsvps admin all"   on rsvps for all using (is_admin()) with check (is_admin());

-- wishes: anyone inserts unapproved; public reads approved; admin all
create policy "wishes anon insert" on wishes for insert with check (approved = false);
create policy "wishes public read approved" on wishes for select using (approved = true);
create policy "wishes admin all" on wishes for all using (is_admin()) with check (is_admin());

-- admins table: no policies => unreadable by clients (is_admin is security definer)

-- Storage bucket
insert into storage.buckets (id, name, public) values ('media','media', true);
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "media admin write" on storage.objects for all
  using (bucket_id = 'media' and is_admin()) with check (bucket_id = 'media' and is_admin());

-- After first signup run:  insert into admins (email) values ('you@example.com');
