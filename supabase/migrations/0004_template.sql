-- Visual template is chosen per site; colours now come from the template.
alter table site_settings add column template text not null default 'trang-tho';
alter table site_settings drop column theme_color;
