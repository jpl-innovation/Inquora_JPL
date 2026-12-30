# The database

INQUORA uses the free plan of Google Firebase, project `inquora-d3747`. The database (Cloud Firestore) is in Singapore and cannot be moved.

| Collection | Holds | Who may do what through the website |
|---|---|---|
| `reports` | What people send from `/report/` | Anybody can add one. Nobody can read, change or delete |
| `answers` | The three first answers, only from people who ticked the box | The same |
| `people` | The work of one logged-in person, packed in one piece, and who agreed to that | Only that person |
| `posts`, `comments`, `profiles` | What members write in Community, with `status` `pending` or `approved` | While Community is closed: only the team, and everybody their own. Once it is open: logged-in people read what is approved |
| `banned` | One empty document for each User UID that may not write in Community | Nobody. Edited in the console |
| `team` | One empty document for each address that can still save while login is closed, and that approves what is written in Community | Nobody. Edited in the console |

## Every day: read the reports

1. Open https://console.firebase.google.com with a Google account that is a member of the project, then the project, Firestore Database, Data.
2. Open `reports`. `unsafe` first: a student may be waiting for help.
3. When a report is dealt with, delete it. The privacy page promises that no report and no answer is older than 12 months. Nothing deletes them by itself.

Do not open somebody's work in `people` unless they ask, a fault cannot be found without it, or the law requires it. The privacy page promises that too.

## Who can log in

Everybody with a Google account. Under 16, the login asks for a parent's yes first. Each document in `people` has `agreed`: who said yes, and the day of the privacy page they said yes to, for example `parent 2026-12-28`. When that page changes, change the date in `src/content/legal.ts`, `legal.en.ts` and `NOTICE` in `src/lib/account-state.ts` together. A test compares them.

**To close login in an emergency**, let `isOpen()` in `firestore.rules` return `false` and publish the rules. The site does not need an update. From then on only the addresses in `team` can save. Everybody else is logged out at their next save and reads that login is closed for now. Their work stays on their device and in their account, and they can log in again when `isOpen()` says `true`. A new account made in between is deleted again.

An address is in `team` when there is a document with that ID: the full Google address in small letters. It needs no fields.

## Community

Only addresses in `team` can use it now. They log in, open `/community/`, and find "Chờ duyệt" there: read each post, reply and profile, then approve or delete it. Nothing is seen by others before that. Contact details that are written in a tricky way get past the rules, so look for them. Names of real students, schools and classes do not belong there either.

**To open it to everybody**, let `isForumOpen()` in `firestore.rules` return `true`, publish the rules, set `OPEN` in `src/lib/forum.ts` to `true` (a test compares the two), and rewrite the Community part of the privacy page. Not before there is a written answer from a lawyer on Decree 147/2024, and somebody to read the queue every day.

**To stop somebody**, find their User UID on their posts, make an empty document with that ID in `banned`, and delete what they wrote.

The age behind the LinkedIn and Facebook links is what the person said when logging in. Nobody checks it.

## When somebody asks to see or delete their data

The law gives the team two working days for a first answer. After that it has 10 days to show or correct the data, 15 to stop using it and 20 to delete it (Decree 356/2025, article 5). So somebody has to read the INQUORA mailbox every working day.

1. The quickest way is in Settings: there they download everything themselves, or delete the account with everything in it.
2. If that does not work for them, make sure it is really them: the message has to come from the address of the account. When a parent writes, ask for a short message from the child's address too.
3. Authentication, Users: find the address and copy the User UID. Delete the user first, then the document with that ID in Firestore, `people` and `profiles`, and everything in `posts` and `comments` with that `uid`.

## Change the rules

`firestore.rules` here and the rules in the console must be the same text. Paste the file into Firestore Database, Security, Rules, press Publish, wait a minute, then run:

```
node --no-warnings firebase/check-rules.mjs            tries what a stranger could try; leaves nothing behind
node --no-warnings firebase/check-rules.mjs --write    also sends real test documents. Delete them in the console
```

## Keys

The `apiKey` in `src/lib/firebase.ts` only names the project. Google makes it public on purpose, so a warning about a "public key" for exactly that one can be closed. What protects the data is the rules.
A **service account** key (a `.json` file with `private_key`) opens everything. Never create one for the website, never put one in this repository or in a chat.

## Known limits

- shortcut: anybody can send many reports, and anybody with a Google account can save often, up to the free limit of 20,000 writes a day. Then nobody can save until the next day, and the work waits on their devices. Firebase's App Check would stop scripts, but it loads Google's reCAPTCHA for every visitor and the privacy page promises no tracking. When somebody misuses the database, change that page first, then switch App Check on.
- shortcut: the packed work of one person must fit in 900,000 bytes. When it does not, Settings says so and the newest work stays on the device only. Split it when somebody reaches it.
- The free plan makes no backups. The students' own devices hold their work too.
