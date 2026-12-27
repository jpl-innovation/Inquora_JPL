-- DRAFT, never run on a real database yet. Run supabase/tests/rules.sql on the test project before anything else uses it.
-- Accounts and saved work. The site's public key is visible to everyone, so nothing here trusts the page: students can only read their
-- own rows, and every change goes through a function that checks who is asking.

-- Nothing new is open by itself.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated;
alter default privileges revoke execute on functions from public;

create schema if not exists app; -- never listed under "Exposed schemas"
revoke all on schema app from public, anon, authenticated;

create table public.accounts (
  id uuid primary key references auth.users on delete cascade,
  nickname text not null check (nickname = btrim(nickname) and char_length(nickname) between 3 and 20),
  age_group text not null check (age_group in ('under-16', '16-17', 'adult')),
  permission text not null default 'needed' check (permission in ('needed', 'given', 'not-needed')), -- a parent's or guardian's yes
  language text not null default 'vi' check (language in ('vi', 'en')),
  paused_until timestamptz,
  created_at timestamptz not null default now()
);
create unique index accounts_nickname on public.accounts (lower(nickname));

create table public.consents (
  id bigint generated always as identity primary key,
  owner uuid not null references public.accounts on delete cascade,
  what text not null check (what in ('rules', 'keep-my-work', 'team-reads-my-work')),
  version text not null check (char_length(version) <= 40),
  given_at timestamptz not null default now(),
  withdrawn_at timestamptz
);
create unique index one_yes on public.consents (owner, what) where withdrawn_at is null;
create index consents_owner on public.consents (owner);

create table public.items (
  owner uuid not null references public.accounts on delete cascade,
  key text not null check (key ~ '^(me|(draft|progress|saved|feedback|versions|highlights)(:[A-Za-z0-9_-]{1,80}){1,2})$'),
  data jsonb,
  rev bigint not null default 1,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (owner, key)
);

-- Filled in by hand by the owner of the database. No page can change it.
create table app.staff (id uuid primary key references auth.users on delete cascade, role text not null check (role in ('grader', 'admin')));
-- Which wording of each text is the current one. A yes to any other wording is refused. Change it together with the page; everybody is then asked again.
create table app.wording (what text primary key, version text not null);
insert into app.wording values ('rules', 'draft'), ('keep-my-work', 'draft'), ('team-reads-my-work', 'draft');
-- One line for each thing sent, only to count them. Emptied after a day.
create table app.sends (who text not null, what text not null, at timestamptz not null default now());
create index sends_who on app.sends (who, what, at);

create function app.is_staff(need text default 'grader') returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from app.staff s where s.id = (select auth.uid()) and (s.role = 'admin' or s.role = need));
$$;
create function app.said_yes(who uuid, thing text) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.consents c join app.wording w on w.what = c.what and w.version = c.version where c.owner = who and c.what = thing and c.withdrawn_at is null);
$$;
/* The same, and it cannot change until this is done. */
create function app.hold_yes(who uuid, thing text) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  perform 1 from public.accounts a where a.id = who for share;
  return app.said_yes(who, thing);
end $$;
/* A finished account that is not paused. */
create function app.ready(who uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select app.said_yes(who, 'rules') and app.said_yes(who, 'keep-my-work')
    and exists (select 1 from public.accounts a where a.id = who and a.permission in ('given', 'not-needed') and coalesce(a.paused_until, now()) <= now());
$$;
/* Who is asking, or an error. Every function of a student starts with it. The lock makes a send and a change of mind wait for each other. */
create function app.me() returns uuid language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid();
begin
  if who is null then raise exception 'sign-in' using errcode = '28000'; end if;
  perform 1 from public.accounts a where a.id = who for share;
  if not app.ready(who) then raise exception 'account-not-ready' using errcode = '42501'; end if;
  return who;
end $$;
create function app.staff_only(need text default 'grader') returns uuid language plpgsql stable security definer set search_path = '' as $$
begin
  if not app.is_staff(need) then raise exception 'staff-only' using errcode = '42501'; end if;
  return auth.uid();
end $$;
/* Counts one more send, or stops it. The lock makes ten requests at the same moment wait for each other. */
create function app.count_send(who text, thing text, most int) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(who || thing, 0));
  delete from app.sends s where s.at < now() - interval '1 day';
  if (select count(*) from app.sends s where s.who = count_send.who and s.what = thing) >= most then raise exception 'too-many' using errcode = '54000'; end if;
  insert into app.sends (who, what) values (count_send.who, thing);
end $$;

alter table public.accounts enable row level security;
alter table public.consents enable row level security;
alter table public.items enable row level security;
alter table app.staff enable row level security;
alter table app.sends enable row level security;
alter table app.wording enable row level security;
revoke all on public.accounts, public.consents, public.items from anon, authenticated;
revoke all on app.staff, app.sends, app.wording from public, anon, authenticated;
grant select on public.accounts, public.consents, public.items to authenticated;
create policy "own account" on public.accounts for select to authenticated using (id = (select auth.uid()));
create policy "own consents" on public.consents for select to authenticated using (owner = (select auth.uid()));
create policy "own items" on public.items for select to authenticated using (owner = (select auth.uid()));

/* Who calls it is always taken from the login, never from what the page sends. */
create function public.create_account(nickname text, age_group text, language text, rules_version text, keep_version text) returns void language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid();
begin
  if who is null then raise exception 'sign-in' using errcode = '28000'; end if;
  if exists (select 1 from app.wording w where w.version is distinct from case w.what when 'rules' then create_account.rules_version when 'keep-my-work' then create_account.keep_version else w.version end) then raise exception 'old-wording' using errcode = '22023'; end if;
  if lower(nickname) ~ '(admin|inquora|teacher|giáo viên|thầy|quản trị|moderator)' then raise exception 'nickname-staff' using errcode = '22023'; end if;
  -- shortcut: younger students wait for a person to mark their parents' yes, until the school decides how that is asked
  insert into public.accounts (id, nickname, age_group, permission, language)
    values (who, btrim(create_account.nickname), create_account.age_group, case when create_account.age_group = 'under-16' then 'needed' else 'not-needed' end, create_account.language);
  insert into public.consents (owner, what, version) values (who, 'rules', create_account.rules_version), (who, 'keep-my-work', create_account.keep_version);
end $$;

/* Saves one item when nobody saved it in between. A new item has base 0. Otherwise nothing is written and what is there comes back, so that both can be kept. */
create function public.save_item(key text, data jsonb, base bigint, deleted boolean default false) returns table (saved boolean, rev bigint, current jsonb) language plpgsql security definer set search_path = '' as $$
declare who uuid := app.me(); there public.items;
begin
  if octet_length(coalesce(save_item.data, 'null')::text) > 400000 then raise exception 'too-big' using errcode = '54000'; end if;
  perform pg_advisory_xact_lock(hashtextextended(who::text || 'items', 0));
  select * into there from public.items i where i.owner = who and i.key = save_item.key;
  if save_item.base is distinct from coalesce(there.rev, 0) then
    return query select false, coalesce(there.rev, 0), there.data;
    return;
  end if;
  if not save_item.deleted and coalesce(there.deleted, true) and (select count(*) from public.items i where i.owner = who and not i.deleted) >= 1000 then
    raise exception 'too-many' using errcode = '54000';
  end if;
  if there.rev is null then
    insert into public.items (owner, key, data, deleted) values (who, save_item.key, case when save_item.deleted then null else save_item.data end, save_item.deleted);
    return query select true, 1::bigint, null::jsonb;
  else
    update public.items i set data = case when save_item.deleted then null else save_item.data end, deleted = save_item.deleted, rev = i.rev + 1, updated_at = now()
      where i.owner = who and i.key = save_item.key;
    return query select true, there.rev + 1, null::jsonb;
  end if;
end $$;

/* Everything goes with it: each table points at the account and is emptied when it goes. */
create function public.delete_my_account() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sign-in' using errcode = '28000'; end if;
  perform 1 from public.accounts a where a.id = auth.uid() for update;
  perform 1 from public.published p where p.question in (select q.id from public.questions q where q.owner = auth.uid()) order by p.id for update; -- first the posts, then the reports, as in team_settle
  delete from app.sends s where s.who = auth.uid()::text;
  -- the admins keep that something was reported, not this student's words
  update public.safety_reports r set text = case when r.sender = auth.uid() then '' else r.text end, words = case when r.whose = auth.uid() then '' else r.words end
    where r.sender = auth.uid() or r.whose = auth.uid();
  delete from auth.users u where u.id = auth.uid();
end $$;

revoke execute on all functions in schema app from public, anon, authenticated;
revoke execute on function public.create_account, public.save_item, public.delete_my_account from public, anon;
grant execute on function public.create_account, public.save_item, public.delete_my_account to authenticated;
