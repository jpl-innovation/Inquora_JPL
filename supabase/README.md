# Accounts, feedback and questions: the database

**Not used.** Since 28 December 2026 INQUORA uses Google Firebase (`firebase/README.md`). These drafts stay only as notes for the feedback and question pages.

**Nothing here is switched on.** These files were written before there was a database to run them on, so they have never been run.
The website does not use them yet. No key, address or real data belongs in this folder.

## What the owner sets up

1. Two Supabase projects in Singapore, one for testing and one real. At least two adults can get in, both with two-step login.
2. A Google Cloud project for "Log in with Google". Its secret goes into Supabase's own settings, never into a file here.
3. The final web address of the site, because login returns to it.
4. In both projects, Settings, Data API: turn off "Automatically expose new tables". Exposed schemas: only `public`.
5. A written answer from the school on parents' permission, keeping data abroad, and who is responsible.

## Before anyone real can log in

- [ ] Run `migrations/` in order on the **test** project.
- [ ] Run `tests/rules.sql` on the **test** project while it is still empty. It undoes everything it does. Every line must say `ok`.
- [ ] Run Supabase's own security advisor. It will point at the functions that run with extra rights. That is on purpose: students cannot write to any
      table directly, and each of these functions first checks who is asking. Read each one again when it does.
- [ ] Add the first admins by hand to `app.staff`.
- [ ] Decide with the school how a parent says yes. Until then students under 16 can sign up, but no work is saved or sent
      for them. The sign-up itself keeps their nickname, age group and the two boxes they ticked. Ages are what students tell us; nobody checks them.
- [ ] Put the version of each final text in `app.wording`, the same one the page sends.
- [ ] Put Turnstile in front of the report button. Anyone can report, and some reports hide a question at once, so without it one person could hide them all.
- [ ] Set up the daily clean-up of sign-ups that were never finished, and of `app.sends`.

## Who may do what

| | Student | Grader | Admin | Not logged in |
|---|---|---|---|---|
| Own account, saved work, messages, questions | read, change through functions | own only | own only | nothing |
| Work sent for feedback | own, not who read it | the line without names; full text only while holding it | everything | nothing |
| Private box, questions, reports | own (reports: send only) | nothing | read and answer | send a report |
| Published questions | read | read | publish, take down | read |
