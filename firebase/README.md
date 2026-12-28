# The database

INQUORA uses the free plan of Google Firebase, project `inquora-d3747`. The database (Cloud Firestore) is in Singapore and cannot be moved.

| Collection | Holds | Who may do what through the website |
|---|---|---|
| `reports` | What people send from `/report/` | Anybody can add one. Nobody can read, change or delete |
| `answers` | The three first answers, only from people who ticked the box | The same |
| `people` | The work of one logged-in person, packed in one piece | Only that person |
| `team` | One empty document for each address that may log in during the test | Nobody. Edited in the console |

## Every day: read the reports

1. Open https://console.firebase.google.com with a Google account that is a member of the project, then the project, Firestore Database, Data.
2. Open `reports`. `unsafe` first: a student may be waiting for help.
3. When a report is dealt with, delete it. The privacy page promises that no report and no answer is older than 12 months. Nothing deletes them by itself.

Do not open somebody's work in `people` unless they ask, a fault cannot be found without it, or the law requires it. The privacy page promises that too.

## Who can log in

Now: only the addresses in `team`. Anybody else who tries is logged out again and their new account is deleted at once. That can fail when their connection breaks at that moment, so look at Authentication, Users now and then: an address there that is not in `team` can be deleted. To add somebody to the test, add a document to `team` whose ID is their full Google address in small letters. It needs no fields. They open `/settings/?login=team`.

To open login for everyone, in this order:

1. Have the privacy page and the age question read by the school or a lawyer: students under 16 need a parent's yes, and their data leaves Vietnam.
2. Use Google's own button with its logo in `src/components/settings/account.tsx`. Their branding rules ask for it.
3. Switch on App Check, so that only the real website can write.
4. In `firestore.rules`, let `isOpen()` return `true`, publish the rules, run the check below.
5. Change the sentences about the test in `src/content/legal.ts`, `legal.en.ts` and `src/i18n/vi-account.ts`, `en-account.ts`.
6. Set `LOGIN_OPEN = true` in `src/lib/account-state.ts` and publish the site.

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

- shortcut: anybody can send many reports, up to the free limit of 20,000 writes a day, and nothing stops them. App Check, when it happens.
- shortcut: the packed work of one person must fit in 900,000 bytes. When it does not, Settings says so and the newest work stays on the device only. Split it when somebody reaches it.
- The free plan makes no backups. The students' own devices hold their work too.
