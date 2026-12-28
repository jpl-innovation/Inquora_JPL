# INQUORA

A free web app that teaches Vietnamese high school students to do research without a mentor. It has four parts:

- **Home**, the learning dashboard. Stage 1 is five lessons: The Question Builder, The Source Detective, The Evidence Challenge, The Citation Clinic and The Knowledge Brief. Stage 2 is one project the student carries through two pathways, Research Report and Research Poster.
- **Simulation**, the practice library: 16 tools, by skill or by search, without following the lessons.
- **Community**, peer review with INQUORA's rubrics. The work travels inside a link, and the feedback comes back in another one.
- **My Research**, the portfolio: what each lesson made, each project with its report and poster, feedback and older versions.

Around them: a notebook cover with three first questions that suggest a lesson, a list of research words (`/words/`), and a page to report a problem (`/report/`). Anybody can log in with Google to keep a copy of their work in an account. Nobody has to. `firebase/README.md` explains the database and what the team has to do for it.

Not built yet: topic groups, posts and comments (they need somebody to look after them every day), filtering the library by research field, and the lessons' intro videos.

## Run it

```
npm install
npm run dev      # while working, http://localhost:3000
npm run build    # writes the finished site to out/
npm start        # serves out/ at http://localhost:4173
```

`npm run check` runs the type check, lint, unit tests, build and every browser journey at 1280px and 360px. The journeys use the Chrome already on the computer.

The finished site in `out/` is plain files, so any static host can serve it.

## Whose work this is

© 2026 JPL Innovation for the parts the team created. No licence is given to reuse the code. The study, the CRAAP Test, the fonts and the programs belong to others: `src/content/legal.ts` (the page `/credits/`) names them and `public/licences.txt` holds the licences. Add a line there whenever something new by somebody else is used.

## Publish it

Every push to `main` checks, builds and publishes the site to GitHub Pages (`.github/workflows/publish.yml`). If a check fails, the site that is already online stays as it is.

To run the browser journeys against the published site: `SITE=https://jpl-innovation.github.io/Inquora_JPL npm run test:e2e`.

## Where things are

| To change | Open |
|---|---|
| Interface words | `src/i18n/vi.ts` and the `vi-….ts` files beside it: tools, missions, settings, first questions, reports, account |
| Lesson text and the rubrics | `lesson.ts` in the lesson's folder in `src/content/` |
| The sample report, poster and data of Stage 2 | `src/content/stage-two/sample.ts` |
| The short guide of each Stage 2 step, and the questions judges ask | `src/content/stage-two/guide.ts` |
| The Stage 2 rubric | `src/content/stage-two/rubric.ts` |
| What the practice library lists | `src/content/simulations.ts` |
| Topics and branches | `src/content/question-builder/topics.ts` |
| Words the class finds vague | `src/content/question-builder/vague-words.ts` |
| The five sources, their clues and INQUORA's reading | `src/content/source-detective/sources.ts` |
| Milestones and their status | `src/content/milestones.ts` |
| Colours and type | `src/app/globals.css`, and the parts in `src/styles/` |
| What a peer-review link holds, and how one is checked | `src/lib/share.ts` |
| How work is stored | `src/lib/storage.ts` |
| How work goes to an account, and how two devices are brought together | `src/lib/account.ts`, `src/lib/sync.ts` |
| Which lesson the first questions suggest | `src/lib/start.ts` |
| The study the missions use, and the pages of its PDF | `src/content/paper.ts` |
| Reports, answers and accounts: the database, its rules, who reads them | `firebase/README.md` |
| Privacy, terms and credits | `src/content/legal.ts`. Change it before the site stores or sends anything more |

When a lesson's intro video is recorded, put the file in `public/` and set `video.recorded` in that lesson's `lesson.ts` to its full web address, starting with `https://`.

## Good to know

- Student work stays in the browser it was written in. Nothing is sent by itself: only a report, the first answers (if the student ticks the box) and, for somebody who logs in, their work. A peer-review link holds the work itself, after the `#`, so whoever has the link can read it.
- The class, its answers, all five sources, the survey data, and the sample report and poster are made up, and the pages say so. When real ones arrive, with their authors' permission, they replace `sample.ts`.
- To add a language, copy `vi.ts` and pass the new words in; the lesson content needs its own copy too.
