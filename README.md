# INQUORA

A free web app that teaches Vietnamese high school students to do research without a mentor. Release 1 holds the first milestone, The Question Builder.

## Run it

```
npm install
npm run dev      # while working, http://localhost:3000
npm run build    # writes the finished site to out/
npm start        # serves out/ at http://localhost:4173
```

`npm run check` runs the type check, lint, rule tests, build and every browser journey at 1280px and 360px. The journeys use the Chrome already on the computer.

The finished site in `out/` is plain files, so any static host can serve it.

## Where things are

| To change | Open |
|---|---|
| Interface words | `src/i18n/vi.ts` |
| Lesson text and the rubric | `src/content/question-builder/lesson.ts` |
| Topics and branches | `src/content/question-builder/topics.ts` |
| Words the class finds vague | `src/content/question-builder/vague-words.ts` |
| Milestones and their status | `src/content/milestones.ts` |
| Colours and type | `src/app/globals.css` |
| How work is stored | `src/lib/storage.ts` (the only file that touches localStorage) |

When the intro video is recorded, put the file in `public/` and set `video.recorded` in `lesson.ts` to its address.

## Good to know

- Student work stays in the browser it was written in. Nothing is sent anywhere.
- The class and its answers are made up, and the page says so.
- To add a language, copy `vi.ts` and pass the new words in; the lesson content needs its own copy too.
