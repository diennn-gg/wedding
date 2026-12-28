alter table sites alter column cover_style set default 'envelope';
update sites set cover_style = 'envelope';
