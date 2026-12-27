-- Tries to break the rules with two made-up students, a grader and an admin. Run it on an EMPTY test project only. Everything is undone at the end.
begin;
create schema t;
grant usage on schema t to anon, authenticated;
-- Runs one line as somebody and says whether it was refused.
create function t.be(who uuid) returns void language plpgsql as $$ begin
  perform set_config('request.jwt.claims', case when who is null then '' else json_build_object('sub', who, 'role', 'authenticated')::text end, true);
end $$;
-- True only when it is refused for this reason. Any other error stops the test. 42501: not allowed. 23505: already there. 23514 and 22023: wrong value. 40001: changed meanwhile.
create function t.refused(line text, why text default '42501') returns boolean language plpgsql as $$ begin
  execute line; return false;
exception when others then if sqlstate <> why then raise; end if; return true; end $$;
create function t.says(ok boolean, what text) returns void language plpgsql as $$ begin
  if ok is not true then raise exception 'NOT OK: %', what; end if;
  raise notice 'ok: %', what;
end $$;
grant execute on all functions in schema t to anon, authenticated;

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@example.test'), ('00000000-0000-0000-0000-00000000000b', 'b@example.test'),
  ('00000000-0000-0000-0000-00000000000c', 'c@example.test'), ('00000000-0000-0000-0000-00000000000d', 'd@example.test');
insert into app.staff values ('00000000-0000-0000-0000-00000000000c', 'grader'), ('00000000-0000-0000-0000-00000000000d', 'admin');

set local role authenticated;
select t.be('00000000-0000-0000-0000-00000000000a');
select t.says(t.refused($q$select public.save_item('me', '{}', 0)$q$), 'a half-finished sign-up saves nothing');
select public.create_account('Student A', '16-17', 'vi', 'draft', 'draft');
select t.says((select saved from public.save_item('draft:question:lesson', '{"a":1}', 0)), 'a finished account saves');
select t.says(not (select saved from public.save_item('draft:question:lesson', '{"a":2}', 7)), 'an old copy does not overwrite a newer one');
select t.says(not (select saved from public.save_item('draft:question:lesson', '{"a":3}', null)), 'no base does not overwrite either');
select t.says(t.refused($q$select public.agree('team-reads-my-work', '', true)$q$, '22023'), 'a yes to unknown words does not count');
select t.says(t.refused($q$select public.save_item('../secret', '{}', 0)$q$, '23514'), 'only known keys');
select t.says(t.refused($q$update public.accounts set permission = 'given'$q$), 'no direct change of an account');
select t.says(t.refused($q$insert into public.items (owner, key) values ('00000000-0000-0000-0000-00000000000b', 'me')$q$), 'no direct write of saved work');
select t.says(t.refused($q$select * from app.staff$q$), 'the list of staff is closed');
select t.says(t.refused($q$select public.send_work('r1', 'question-mission', 'My work', '[]')$q$), 'nothing is sent without the yes for it');
select public.agree('team-reads-my-work', 'draft', true);
select t.says(public.send_work('r1', 'question-mission', 'My work', '[["Question","Why?"]]') is not null, 'work is sent');
select t.says(t.refused($q$select public.send_work('r1', 'question-mission', 'My work', '[]')$q$, '23505'), 'a double click sends once');
select t.says(t.refused($q$select * from public.team_line()$q$), 'a student cannot open the team line');
select t.says(t.refused($q$select taken_by from public.submissions$q$), 'a student does not see who reads');
select public.write_to_team('Private words');
select public.ask_team('question', 'sleep', 'May I ask?', 'no');
select public.ask_team('question', 'sleep', 'Please publish', 'nickname');

select t.be('00000000-0000-0000-0000-00000000000b');
select public.create_account('Student B', 'under-16', 'vi', 'draft', 'draft');
select t.says(t.refused($q$select public.save_item('me', '{}', 0)$q$), 'under 16 waits for a parent');
select t.says((select count(*) from public.items) + (select count(*) from public.submissions) + (select count(*) from public.messages) + (select count(*) from public.questions) = 0, 'nobody reads another student');

select t.be('00000000-0000-0000-0000-00000000000c');
select t.says((select count(*) = 1 from public.team_line()), 'a grader sees the line');
select t.says((select count(*) = 0 from public.team_open((select id from public.team_line()))), 'not the text before taking it');
select t.says(public.team_take((select id from public.team_line())), 'takes it');
select t.says((select count(*) = 1 from public.team_open((select id from public.team_line()))), 'then the text');
select t.be('00000000-0000-0000-0000-00000000000a');
select public.agree('team-reads-my-work', 'draft', false);
select t.be('00000000-0000-0000-0000-00000000000c');
select t.says((select count(*) = 0 from public.team_line()), 'taking the yes back closes the work to the team');
select t.be('00000000-0000-0000-0000-00000000000a');
select public.agree('team-reads-my-work', 'draft', true);
select t.be('00000000-0000-0000-0000-00000000000c');
select t.says(public.team_take((select id from public.team_line())), 'and a new yes opens it again');
select public.team_review((select id from public.team_line()), '{}', 'Clear question', '', false, 0);
select t.says(t.refused($q$select public.team_review((select id from public.team_line()), '{}', 'Old tab', '', false, 0)$q$, '40001'), 'an old tab does not write over newer feedback');
select t.says(t.refused($q$select * from public.team_messages()$q$), 'a grader cannot open the private box');
select t.says(t.refused($q$select * from public.team_reports()$q$), 'a grader cannot open the reports');

select t.be('00000000-0000-0000-0000-00000000000d');
select t.says(not public.team_take((select id from public.team_line())), 'two people cannot take the same piece');
select t.says(public.team_answer((select id from public.team_questions() where may_publish = 'no'), 'An answer', true, 'May I ask?', 1) = 'answered', 'no tick is never published');
select t.says(public.team_answer((select id from public.team_questions() where may_publish = 'nickname'), 'An answer', true, 'Changed words', 1) = 'asks', 'changed words go back to the student');
select t.says(t.refused($q$select public.team_answer((select id from public.team_questions() where may_publish = 'nickname'), 'Another', true, 'Other words', 1)$q$, '40001'), 'an old screen does not write over a newer answer');

set local role anon;
select t.be(null);
select t.says((select count(*) = 0 from public.published), 'nothing is public yet');
select t.says(t.refused($q$select question from public.published$q$), 'the link to the student is closed');
select t.says(t.refused($q$select * from public.accounts$q$), 'visitors read no accounts');

set local role authenticated;
select t.be('00000000-0000-0000-0000-00000000000a');
select t.says(t.refused($q$select public.agree_words((select id from public.questions where state = 'answered'), 'x', true)$q$), 'only waiting words can be agreed to');
select t.says(t.refused($q$select public.agree_words((select id from public.questions where state = 'asks'), 'Older words', true)$q$, '40001'), 'only the words on the screen can be agreed to');
select public.agree_words((select id from public.questions where state = 'asks'), 'Changed words', true);
set local role anon;
select t.be(null);
select t.says((select text = 'Changed words' and by_name = 'Student A' from public.published), 'published after the student agreed');
select public.report((select id from public.published), 'about-me', '');
select t.says((select count(*) = 0 from public.published), 'a report about a person hides it at once');
select t.says(t.refused($q$select * from public.safety_reports$q$), 'visitors cannot read reports');

set local role authenticated;
select t.be('00000000-0000-0000-0000-00000000000d');
select public.team_answer((select id from public.team_questions() where may_publish = 'nickname'), 'A better answer', true, 'Changed words', (select rev from public.team_questions() where may_publish = 'nickname'));
select t.says((select count(*) = 0 from public.published), 'a new answer does not show a reported question again');
select public.team_settle((select id from public.team_reports()), false, 1);
select t.says(t.refused($q$select public.team_settle((select id from public.team_reports()), true, 1)$q$, '40001'), 'an old screen does not undo a newer decision');
select t.says((select text = 'Changed words' and answer = 'A better answer' from public.published), 'settling the report does');
select t.says(public.team_answer((select id from public.team_questions() where may_publish = 'nickname'), 'A better answer', true, 'Please publish', (select rev from public.team_questions() where may_publish = 'nickname')) = 'asks', 'words the student did not agree to last go back again');
select t.says((select count(*) = 0 from public.published), 'and nothing is public meanwhile');

set local role authenticated;
select t.be('00000000-0000-0000-0000-00000000000a');
select public.delete_my_account();
reset role;
select t.says((select count(*) from public.items) + (select count(*) from public.submissions) + (select count(*) from public.questions) + (select count(*) from public.published)
  + (select count(*) from app.sends where who like '%00000000000a') = 0, 'deleting the account takes everything with it');
rollback;
