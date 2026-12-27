-- DRAFT, never run on a real database yet.
-- Questions and ideas: nothing is public until a person on the team publishes it and the student agreed. And the report button.

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references public.accounts on delete cascade,
  kind text not null check (kind in ('question', 'idea')),
  topic text not null check (topic ~ '^[a-z-]{2,40}$'),
  text text not null check (char_length(btrim(text)) between 1 and 2000),
  may_publish text not null default 'no' check (may_publish in ('no', 'nickname', 'no-name')),
  state text not null default 'new' check (state in ('new', 'asks', 'answered', 'published', 'closed')), -- asks: the team changed the words and waits for the student's yes
  new_text text check (char_length(new_text) <= 2000),
  answer text check (char_length(answer) <= 4000),
  closed_why text check (char_length(closed_why) <= 1000),
  rev int not null default 1, -- one more at every change, so that an old screen cannot write over a newer one
  created_at timestamptz not null default now()
);
create index questions_owner on public.questions (owner);

create table public.published (
  id uuid primary key default gen_random_uuid(),
  question uuid unique references public.questions on delete cascade, -- empty for what the team wrote itself. Not readable
  kind text not null,
  topic text not null,
  text text not null,
  answer text not null,
  by_name text, -- empty: shown as "a student"
  hidden boolean not null default false, -- after a report. Only an admin who settles the report shows it again
  live boolean not null default true, -- false while new words wait for the student's yes
  at timestamptz not null default now()
);
create index published_at on public.published (at desc);

create table public.safety_reports (
  id uuid primary key default gen_random_uuid(),
  about uuid references public.published on delete set null,
  reason text not null check (reason in ('about-me', 'personal-details', 'rude', 'someone-bothers-me', 'other')),
  text text not null default '' check (char_length(text) <= 2000),
  sender uuid references public.accounts on delete set null,
  words text not null default '', -- what was reported, as it was then
  whose uuid references public.accounts on delete set null, -- who wrote it
  hide boolean not null default false, -- what the admin decided
  rev int not null default 1,
  state text not null default 'new' check (state in ('new', 'done')),
  created_at timestamptz not null default now()
);
create index reports_about on public.safety_reports (about);
create index reports_sender on public.safety_reports (sender);
create index reports_whose on public.safety_reports (whose);

alter table public.questions enable row level security;
alter table public.published enable row level security;
alter table public.safety_reports enable row level security; -- no rule at all: only the functions below reach it
revoke all on public.questions, public.published, public.safety_reports from anon, authenticated;
grant select on public.questions to authenticated;
grant select (id, kind, topic, text, answer, by_name, at) on public.published to anon, authenticated;
create policy "own questions" on public.questions for select to authenticated using (owner = (select auth.uid()));
create policy "what is published and not hidden" on public.published for select to anon, authenticated using (live and not hidden);

create function public.ask_team(kind text, topic text, text text, may_publish text) returns uuid language plpgsql security definer set search_path = '' as $$
declare who uuid := app.me(); made uuid;
begin
  perform app.count_send(who::text, 'question', 5);
  insert into public.questions (owner, kind, topic, text, may_publish) values (who, ask_team.kind, ask_team.topic, btrim(ask_team.text), ask_team.may_publish) returning questions.id into made;
  return made;
end $$;

create function app.publish(which uuid, words text) returns void language sql security definer set search_path = '' as $$
  insert into public.published (question, kind, topic, text, answer, by_name)
    select q.id, q.kind, q.topic, words, q.answer, case when q.may_publish = 'nickname' then a.nickname end from public.questions q join public.accounts a on a.id = q.owner where q.id = which and q.may_publish <> 'no'
    on conflict (question) do update set text = excluded.text, answer = excluded.answer, by_name = excluded.by_name, live = true;
  update public.questions q set state = 'published', rev = q.rev + 1 where q.id = which and q.may_publish <> 'no';
$$;
revoke execute on function app.publish from public, anon, authenticated;

/* The student says yes or no to the words the team changed, sent back as they were on the screen. No keeps the answer private. */
create function public.agree_words(id uuid, seen text, yes boolean) returns void language plpgsql security definer set search_path = '' as $$
declare words text;
begin
  if yes then perform app.me(); end if;
  select q.new_text into words from public.questions q where q.id = agree_words.id and q.owner = auth.uid() and q.state = 'asks' for update;
  if not found then raise exception 'not-yours' using errcode = '42501'; end if;
  if yes and words is distinct from agree_words.seen then raise exception 'changed' using errcode = '40001'; end if;
  if yes then perform app.publish(agree_words.id, words);
  else
    delete from public.published p where p.question = agree_words.id;
    update public.questions q set state = 'answered', may_publish = 'no', rev = q.rev + 1 where q.id = agree_words.id;
  end if;
end $$;

create function public.take_down(id uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.questions q set may_publish = 'no', state = case when q.state in ('asks', 'published') then 'answered' else q.state end, rev = q.rev + 1 where q.id = take_down.id and q.owner = auth.uid();
  if not found then raise exception 'not-yours' using errcode = '42501'; end if;
  delete from public.published p where p.question = take_down.id;
end $$;

/* Works without an account, so that nobody has to sign up to ask for help. */
create function public.report(about uuid, reason text, text text) returns void language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid();
  -- shortcut: the address can be made up by the sender, so the limit only slows people down. Add Turnstile in front when it is misused
  sender text := coalesce(who::text, md5(coalesce(split_part(nullif(current_setting('request.headers', true), '')::json ->> 'x-forwarded-for', ',', 1), 'unknown')));
begin
  perform 1 from public.accounts a where a.id = who for share;
  perform app.count_send(sender, 'report', 10);
  insert into public.safety_reports (about, words, whose, reason, text, sender)
    select p.id, coalesce(p.text || E'\n\n' || p.answer, ''), q.owner, report.reason, btrim(coalesce(report.text, '')), (select a.id from public.accounts a where a.id = who)
      from (select 1) always left join public.published p on p.id = report.about left join public.questions q on q.id = p.question;
  if report.reason in ('about-me', 'personal-details') then update public.published p set hidden = true where p.id = report.about; end if;
end $$;

-- ---- for admins ----

create function public.team_questions(skip int default 0) returns table (id uuid, nickname text, kind text, topic text, text text, may_publish text, state text, answer text, rev int, created_at timestamptz) language plpgsql stable security definer set search_path = '' as $$
begin
  perform app.staff_only('admin');
  return query select q.id, a.nickname, q.kind, q.topic, q.text, q.may_publish, q.state, q.answer, q.rev, q.created_at from public.questions q join public.accounts a on a.id = q.owner order by q.state = 'new' desc, q.created_at, q.id offset team_questions.skip limit 200;
end $$;

/* Answers a question. It becomes public only when the student said so, and changed words go back to the student first.
   `seen` is the `rev` that team_questions gave, so that two admins do not write over each other. */
create function public.team_answer(id uuid, answer text, publish boolean, words text, seen int) returns text language plpgsql security definer set search_path = '' as $$
declare q public.questions; result text; known text;
begin
  perform app.staff_only('admin');
  perform 1 from public.accounts a where a.id = (select x.owner from public.questions x where x.id = team_answer.id) for share; -- a change of mind waits, or comes first
  select * into q from public.questions x where x.id = team_answer.id for update;
  if not found then raise exception 'gone' using errcode = 'P0002'; end if;
  if q.state = 'closed' or q.rev is distinct from team_answer.seen then raise exception 'changed' using errcode = '40001'; end if;
  if btrim(coalesce(team_answer.answer, '')) = '' or (team_answer.publish and btrim(coalesce(team_answer.words, '')) = '') then raise exception 'empty' using errcode = '22023'; end if;
  known := coalesce((select p.text from public.published p where p.question = q.id), q.text); -- the words the student last agreed to
  result := case when team_answer.publish is not true or q.may_publish = 'no' or not app.ready(q.owner) then 'answered' when btrim(team_answer.words) = known then 'published' else 'asks' end;
  update public.questions x set answer = team_answer.answer, new_text = case when result = 'asks' then btrim(team_answer.words) end, state = result, rev = x.rev + 1 where x.id = q.id;
  if result = 'published' then perform app.publish(q.id, known); else update public.published p set live = false where p.question = q.id; end if;
  return result;
end $$;
create function public.team_close(id uuid, why text, seen int) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform app.staff_only('admin');
  update public.questions q set state = 'closed', closed_why = team_close.why, rev = q.rev + 1 where q.id = team_close.id and q.rev = team_close.seen;
  if not found then raise exception 'changed' using errcode = '40001'; end if;
  delete from public.published p where p.question = team_close.id;
end $$;
/* The first questions and answers, written by the team and shown as theirs. */
create function public.team_write(topic text, text text, answer text) returns uuid language plpgsql security definer set search_path = '' as $$
declare made uuid;
begin
  perform app.staff_only('admin');
  insert into public.published (kind, topic, text, answer, by_name) values ('question', team_write.topic, team_write.text, team_write.answer, 'INQUORA') returning published.id into made;
  return made;
end $$;
create function public.team_reports(skip int default 0) returns table (id uuid, about uuid, reason text, text text, words text, words_now text, hidden boolean, state text, rev int, created_at timestamptz) language plpgsql stable security definer set search_path = '' as $$
begin
  perform app.staff_only('admin');
  return query select r.id, r.about, r.reason, r.text, r.words, p.text, p.hidden, r.state, r.rev, r.created_at from public.safety_reports r left join public.published p on p.id = r.about order by r.state = 'new' desc, r.created_at, r.id offset team_reports.skip limit 200;
end $$;
/* A post is shown again only when no admin decided to hide it and no serious report is waiting. To take a decision back, settle the same report again. */
create function public.team_settle(id uuid, hide boolean, seen int) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform app.staff_only('admin');
  perform 1 from public.published p join public.safety_reports r on r.about = p.id where r.id = team_settle.id for update of p;
  update public.safety_reports r set state = 'done', hide = team_settle.hide, rev = r.rev + 1 where r.id = team_settle.id and r.rev = team_settle.seen;
  if not found then raise exception 'changed' using errcode = '40001'; end if;
  update public.published p set hidden = exists (select 1 from public.safety_reports o where o.about = p.id and (o.hide or (o.state = 'new' and o.reason in ('about-me', 'personal-details'))))
    from public.safety_reports r where r.id = team_settle.id and p.id = r.about;
end $$;

revoke execute on function public.ask_team, public.agree_words, public.take_down, public.report, public.team_questions, public.team_answer, public.team_close, public.team_write, public.team_reports, public.team_settle from public, anon;
grant execute on function public.ask_team, public.agree_words, public.take_down, public.report, public.team_questions, public.team_answer, public.team_close, public.team_write, public.team_reports, public.team_settle to authenticated;
grant execute on function public.report to anon;
