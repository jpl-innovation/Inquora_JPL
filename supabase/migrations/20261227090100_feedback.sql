-- DRAFT, never run on a real database yet.
-- Sending work to the team, grades, and the private box.

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references public.accounts on delete cascade,
  record text not null check (char_length(record) <= 80), -- which saved piece it is a copy of
  kind text not null check (kind ~ '^[a-z-]{3,40}$'),
  title text not null check (char_length(title) between 1 and 300),
  content jsonb not null, -- a frozen copy, as rows of label and text. Shown as plain text, never as page code
  round int not null,
  state text not null default 'waiting' check (state in ('waiting', 'reading', 'returned')),
  urgent boolean not null default false,
  taken_by uuid references auth.users on delete set null,
  taken_at timestamptz,
  created_at timestamptz not null default now()
);
create unique index one_open_round on public.submissions (owner, record) where state <> 'returned';
create index submissions_line on public.submissions (state, urgent desc, created_at);
create index submissions_taker on public.submissions (taken_by);

create table public.reviews (
  submission uuid primary key references public.submissions on delete cascade,
  rev int not null default 1,
  scores jsonb not null default '{}',
  good text not null default '' check (char_length(good) <= 4000),
  improve text not null default '' check (char_length(improve) <= 4000),
  returned_at timestamptz
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references public.accounts on delete cascade,
  text text not null check (char_length(btrim(text)) between 1 and 4000),
  reply text check (char_length(reply) <= 4000),
  state text not null default 'new' check (state in ('new', 'answered', 'closed')),
  urgent boolean not null default false,
  created_at timestamptz not null default now(),
  replied_at timestamptz
);
create index messages_owner on public.messages (owner);

alter table public.submissions enable row level security;
alter table public.reviews enable row level security;
alter table public.messages enable row level security;
revoke all on public.submissions, public.reviews, public.messages from anon, authenticated;
-- A student sees everything about their own work except who read it and that it was marked urgent.
grant select (id, owner, record, kind, title, content, round, state, created_at) on public.submissions to authenticated;
grant select on public.reviews to authenticated;
grant select (id, owner, text, reply, state, created_at, replied_at) on public.messages to authenticated;
create policy "own submissions" on public.submissions for select to authenticated using (owner = (select auth.uid()));
create policy "own reviews, once returned" on public.reviews for select to authenticated
  using (returned_at is not null and exists (select 1 from public.submissions s where s.id = submission and s.owner = (select auth.uid())));
create policy "own messages" on public.messages for select to authenticated using (owner = (select auth.uid()));

create function public.send_work(record text, kind text, title text, content jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare who uuid := app.me(); made uuid;
begin
  if not app.said_yes(who, 'team-reads-my-work') then raise exception 'consent' using errcode = '42501'; end if;
  if jsonb_typeof(send_work.content) <> 'array' or octet_length(send_work.content::text) > 200000 then raise exception 'too-big' using errcode = '54000'; end if;
  perform app.count_send(who::text, 'work', 3);
  insert into public.submissions (owner, record, kind, title, content, round)
    values (who, send_work.record, send_work.kind, send_work.title, send_work.content, (select count(*) + 1 from public.submissions s where s.owner = who and s.record = send_work.record))
    returning id into made; -- a second open round of the same piece breaks the rule one_open_round, so a double click sends once
  return made;
end $$;

create function public.agree(what text, version text, yes boolean) returns void language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid();
begin
  perform 1 from public.accounts a where a.id = who for update;
  if not found then raise exception 'account-not-ready' using errcode = '42501'; end if;
  if agree.yes is null then raise exception 'empty' using errcode = '22023'; end if;
  if agree.yes and not exists (select 1 from app.wording w where w.what = agree.what and w.version = agree.version) then raise exception 'old-wording' using errcode = '22023'; end if;
  update public.consents c set withdrawn_at = now() where c.owner = who and c.what = agree.what and c.withdrawn_at is null;
  if agree.yes then insert into public.consents (owner, what, version) values (who, agree.what, agree.version);
  elsif agree.what = 'team-reads-my-work' then -- nobody goes on reading, and the student can take it back
    update public.submissions s set state = 'waiting', taken_by = null, taken_at = null where s.owner = who and s.state = 'reading';
  end if;
end $$;

create function public.take_back_work(id uuid) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  delete from public.submissions s where s.id = take_back_work.id and s.owner = auth.uid() and s.state = 'waiting';
  return found;
end $$;

create function public.write_to_team(text text) returns uuid language plpgsql security definer set search_path = '' as $$
declare who uuid := app.me(); made uuid;
begin
  perform app.count_send(who::text, 'message', 5);
  insert into public.messages (owner, text) values (who, btrim(write_to_team.text)) returning messages.id into made;
  return made;
end $$;

-- ---- for the team ----

/* The line, without names or text. A piece somebody took and left frees itself after two hours. */
create function public.team_line() returns table (id uuid, kind text, round int, urgent boolean, state text, created_at timestamptz, mine boolean) language plpgsql security definer set search_path = '' as $$
declare who uuid := app.staff_only();
begin
  update public.submissions s set state = 'waiting', taken_by = null, taken_at = null where s.state = 'reading' and (s.taken_by is null or s.taken_at < now() - interval '2 hours');
  return query select s.id, s.kind, s.round, s.urgent, s.state, s.created_at, s.taken_by = who from public.submissions s where s.state <> 'returned' and app.said_yes(s.owner, 'team-reads-my-work') order by s.urgent desc, s.created_at limit 200;
end $$;

/* Takes a piece. Two at the same moment: the second one gets nothing. */
create function public.team_take(id uuid) returns boolean language plpgsql security definer set search_path = '' as $$
declare who uuid := app.staff_only();
begin
  if not app.hold_yes((select s.owner from public.submissions s where s.id = team_take.id), 'team-reads-my-work') then return false; end if;
  update public.submissions s set state = 'reading', taken_by = who, taken_at = now()
    where s.id = team_take.id and s.owner <> who
      and (s.state = 'waiting' or (s.state = 'reading' and (s.taken_by is null or s.taken_by = who or s.taken_at < now() - interval '2 hours')));
  return found;
end $$;

/* The whole piece with earlier rounds' feedback, only for the one who has it now, or an admin. */
create function public.team_open(id uuid) returns table (kind text, title text, content jsonb, round int, scores jsonb, good text, improve text, rev int, before jsonb) language plpgsql stable security definer set search_path = '' as $$
declare who uuid := app.staff_only();
begin
  return query select s.kind, s.title, s.content, s.round, r.scores, r.good, r.improve, coalesce(r.rev, 0),
      (select jsonb_agg(jsonb_build_object('round', e.round, 'scores', er.scores, 'good', er.good, 'improve', er.improve) order by e.round)
        from public.submissions e join public.reviews er on er.submission = e.id where e.owner = s.owner and e.record = s.record and er.returned_at is not null and e.id <> s.id)
    from public.submissions s left join public.reviews r on r.submission = s.id
    where s.id = team_open.id and app.said_yes(s.owner, 'team-reads-my-work') and (app.is_staff('admin') or (s.state = 'reading' and s.taken_by = who and s.taken_at >= now() - interval '2 hours'));
end $$;

/* `seen` is the `rev` that team_open gave, so that an old tab does not write over newer words. */
create function public.team_review(id uuid, scores jsonb, good text, improve text, finish boolean, seen int) returns void language plpgsql security definer set search_path = '' as $$
declare who uuid := app.staff_only();
begin
  if not app.hold_yes((select s.owner from public.submissions s where s.id = team_review.id), 'team-reads-my-work') then raise exception 'consent' using errcode = '42501'; end if;
  update public.submissions s set taken_at = now(), state = case when finish then 'returned' else 'reading' end
    where s.id = team_review.id and s.state = 'reading' and s.taken_by = who and s.taken_at >= now() - interval '2 hours';
  if not found then raise exception 'not-yours' using errcode = '42501'; end if;
  if finish and (btrim(coalesce(team_review.good, '')) = '' or btrim(coalesce(team_review.improve, '')) = '') then raise exception 'empty' using errcode = '22023'; end if;
  if team_review.seen is distinct from coalesce((select r.rev from public.reviews r where r.submission = team_review.id), 0) then raise exception 'changed' using errcode = '40001'; end if;
  insert into public.reviews as r (submission, scores, good, improve, returned_at) values (team_review.id, team_review.scores, team_review.good, team_review.improve, case when finish then now() end)
    on conflict (submission) do update set rev = r.rev + 1, scores = excluded.scores, good = excluded.good, improve = excluded.improve, returned_at = excluded.returned_at;
end $$;

create function public.team_messages(skip int default 0) returns table (id uuid, nickname text, text text, reply text, state text, urgent boolean, created_at timestamptz) language plpgsql stable security definer set search_path = '' as $$
begin
  perform app.staff_only('admin');
  return query select m.id, a.nickname, m.text, m.reply, m.state, m.urgent, m.created_at from public.messages m join public.accounts a on a.id = m.owner order by m.state = 'new' desc, m.urgent desc, m.created_at, m.id offset team_messages.skip limit 200;
end $$;
/* `seen` is the reply that was on the admin's screen, so that two admins do not write over each other. */
create function public.team_reply(id uuid, reply text, seen text) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform app.staff_only('admin');
  update public.messages m set reply = team_reply.reply, state = 'answered', replied_at = now() where m.id = team_reply.id and m.reply is not distinct from team_reply.seen;
  if not found then raise exception 'changed' using errcode = '40001'; end if;
end $$;
create function public.team_urgent(what text, id uuid, urgent boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform app.staff_only('admin');
  if what = 'message' then update public.messages m set urgent = team_urgent.urgent where m.id = team_urgent.id;
  elsif what = 'work' then update public.submissions s set urgent = team_urgent.urgent where s.id = team_urgent.id;
  else raise exception 'what' using errcode = '22023'; end if;
end $$;

revoke execute on function public.send_work, public.agree, public.take_back_work, public.write_to_team, public.team_line, public.team_take, public.team_open, public.team_review, public.team_messages, public.team_reply, public.team_urgent from public, anon;
grant execute on function public.send_work, public.agree, public.take_back_work, public.write_to_team, public.team_line, public.team_take, public.team_open, public.team_review, public.team_messages, public.team_reply, public.team_urgent to authenticated;
