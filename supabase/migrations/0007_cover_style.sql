-- Opening-screen style: flap | pocket | doors | flip
alter table sites add column cover_style text not null default 'flip';
