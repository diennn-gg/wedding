alter table sites alter column cover_style set default 'hy-do';
update sites set cover_style = 'hy-do';
