# Question Builder implementation plan

**Goal:** a student can finish The Question Builder and keep an Inquiry Profile.

**Architecture:** a static Next.js export. Pure rules live in `src/lib`, words live in `src/content` and `src/i18n/vi.ts`, and one module touches localStorage. Exercise components take a draft and an `onChange`, so the lesson, the standalone simulation and the edit page share them.

**Tech stack:** Next.js 16, React 19, TypeScript, Tailwind 4, Node's test runner, Playwright with axe.

**Spec:** `docs/superpowers/specs/2026-12-23-question-builder-design.md`

## Review focus

1. Text a student types can hold markup, very long words or only spaces: shown as plain text, never spilling out.
2. Storage is blocked, full or damaged: the work stays on screen and the message says what to do.
3. A branch change after the question is written: the question stays and a review note appears.
4. A phone on plain http has no clipboard or `randomUUID`: copying falls back to selecting the text, saving still works.
5. The same draft saved twice: one record, not two.

## Tasks

- [x] **1. Rules.** `lib/path.ts` (`optionsAt`, `choose`), `lib/question.ts` (`ask`, `plain`, `hints`), `lib/class.ts` (`classAsks`), `lib/storage.ts`, `lib/profile.ts` (`missing`, `toProfile`, `profileText`), `lib/ai-prompt.ts`. Proof: `npm run test:unit`.
- [x] **2. Exercise.** `QuestionLine`, `PracticeClass`, `TopicTree`, `QuestionBuilder`.
- [x] **3. Lesson.** `LessonShell` and the eight steps, `SelfCheck`, `AiGuide`, `SaveBox`.
- [x] **4. Pages.** Landing, Home, Simulation, My Research, Community, 404.
- [x] **5. Proof.** `npm run check` runs types, lint, unit tests, the build and every journey at 1280px and 360px.
