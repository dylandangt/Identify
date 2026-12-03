-- tables

create table playlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

create table playlist_songs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  playlist_id uuid not null
    references playlists (id) on delete cascade,
  song_id text not null
);

create table liked_songs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  song_id text not null,
  liked_at timestamptz not null default now(),
  unique (user_id, song_id)
);


-- 2 · only the signed in users can see the songs

grant select, insert, update, delete on playlists to authenticated;
grant select, insert, update, delete on playlist_songs to authenticated;
grant select, insert, update, delete on liked_songs to authenticated;


-- 3 · row level security on

alter table playlists enable row level security;
alter table playlist_songs enable row level security;
alter table liked_songs enable row level security;


-- the policies. Four per table, each comparing (select auth.uid()) = user_id

create policy "Read your own playlists"
on playlists for select to authenticated
using ( (select auth.uid()) = user_id );

create policy "Add playlists as yourself"
on playlists for insert to authenticated
with check ( (select auth.uid()) = user_id );

create policy "Change your own playlists"
on playlists for update to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );

create policy "Remove your own playlists"
on playlists for delete to authenticated
using ( (select auth.uid()) = user_id );


create policy "Read your own playlist songs"
on playlist_songs for select to authenticated
using ( (select auth.uid()) = user_id );

create policy "Add playlist songs as yourself"
on playlist_songs for insert to authenticated
with check ( (select auth.uid()) = user_id );

create policy "Change your own playlist songs"
on playlist_songs for update to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );

create policy "Remove your own playlist songs"
on playlist_songs for delete to authenticated
using ( (select auth.uid()) = user_id );


create policy "Read your own liked songs"
on liked_songs for select to authenticated
using ( (select auth.uid()) = user_id );

create policy "Add liked songs as yourself"
on liked_songs for insert to authenticated
with check ( (select auth.uid()) = user_id );

create policy "Change your own liked songs"
on liked_songs for update to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );

create policy "Remove your own liked songs"
on liked_songs for delete to authenticated
using ( (select auth.uid()) = user_id );