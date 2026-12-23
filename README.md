# INQUORA

A free web app that teaches Vietnamese high school students to do research without a mentor. Two of its five milestones are open:

- **The Question Builder**: turn a broad topic into a research question a made-up class can answer.
- **The Source Detective**: read two made-up sources line by line, rate them with the CRAAP Test and choose one.

## Run it

```
npm install
npm run dev      # while working, http://localhost:3000
npm run build    # writes the finished site to out/
npm start        # serves out/ at http://localhost:4173
```

`npm run check` runs the type check, lint, rule tests, build and every browser journey at 1280px and 360px. The journeys use the Chrome already on the computer.

The finished site in `out/` is plain files, so any static host can serve it.

## Publish it

Every push to `main` checks, builds and publishes the site to GitHub Pages (`.github/workflows/publish.yml`). If a check fails, the site that is already online stays as it is.

To run the browser journeys against the published site: `SITE=https://jpl-innovation.github.io/Inquora_JPL npm run test:e2e`.

## Where things are

| To change | Open |
|---|---|
| Interface words | `src/i18n/vi.ts` |
| Lesson text and the rubrics | `lesson.ts` in `src/content/question-builder/` and `src/content/source-detective/` |
| Topics and branches | `src/content/question-builder/topics.ts` |
| Words the class finds vague | `src/content/question-builder/vague-words.ts` |
| The five sources, their clues and INQUORA's reading | `src/content/source-detective/sources.ts` |
| Milestones and their status | `src/content/milestones.ts` |
| Colours and type | `src/app/globals.css` |
| How work is stored | `src/lib/storage.ts` (the only file that touches localStorage) |

When a lesson's intro video is recorded, put the file in `public/` and set `video.recorded` in that lesson's `lesson.ts` to its full web address, starting with `https://`.

## Good to know

- Student work stays in the browser it was written in. Nothing is sent anywhere.
- The class, its answers and all five sources are made up, and the pages say so.
- To add a language, copy `vi.ts` and pass the new words in; the lesson content needs its own copy too.
