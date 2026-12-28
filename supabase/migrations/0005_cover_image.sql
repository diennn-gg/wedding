-- Separate background photo for the opening screen so it differs from the hero photo.
alter table site_settings add column cover_image_url text;
