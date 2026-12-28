-- Tables created via SQL are not auto-exposed to the API roles on newer Supabase projects.
-- RLS policies (0001/0002) still decide which rows each role can touch.
grant usage on schema public to anon, authenticated, service_role;

-- anon: read-only on public content (+ approved wishes via RLS). No access to rsvps/guests/admins.
grant select on site_settings, events, story_items, photos, bank_accounts, wishes to anon;

-- admin session (authenticated) – RLS limits writes to is_admin().
grant select, insert, update, delete on site_settings, events, story_items, photos,
  bank_accounts, guests, rsvps, wishes to authenticated;

grant all on all tables in schema public to service_role;
