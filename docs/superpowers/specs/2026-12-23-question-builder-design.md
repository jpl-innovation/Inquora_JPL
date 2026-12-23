# INQUORA Release 1: design

Approved by the owner on 23 December 2026. Two sources: the team's document "INQUORA final" and the owner's written brief. Where they disagree, the team's document wins.

## Why

Vietnamese high school students often start research with a topic, not a question, and have nobody to tell them so. One lesson should end with a question they wrote themselves and a page that shows how they got there.

## The idea

**Ask the class.** A made-up class of 40 hears the question. Each vague part (what, which result, who, where or when) keeps ten of them asking. When every part is clear, the dots fly into a chart of made-up answers. It is simple rules, no AI, and it always says it is made up.

Rejected: scoring the question like a contest judge (feels like another test), and only making the type bolder (pretty, explains nothing).

## Goals

- A new student can finish the lesson, then save, reopen, edit and delete an Inquiry Profile, on desktop and at 360px.
- Lessons in Vietnamese with English key terms. Section and milestone names stay in English, as in the team's document.
- The question can be written in English or Vietnamese.

## Not in Release 1

Accounts, a server, Community, AI scoring, milestones 2 to 5, Stage 2, the annotated report and poster (waiting for the original files).

## Constraints

- Static site: no server. Work stays in localStorage, only through `src/lib/storage.ts`.
- Report success only after a write succeeds. A failed write keeps the work on screen and offers a retry.
- Never overwrite the student's own question. After a branch change, ask them to review it.
- Damaged saved records are kept, not deleted, and never break the other records.
- Text contrast 4.5:1 or better, controls at least 44px, full keyboard use, reduced motion respected.
- No invented statistics, people or testimonials. Examples and made-up answers are labelled. The survey percentages in the team's document stay off the site until their source is known.

## Look

Paper #F7F9F8, ink #14231F, green #1F6B52, yellow #FFE45C, coral #F0644B. Bricolage Grotesque for headings and questions, Be Vietnam Pro for text.

One job per colour: green can be pressed, yellow is where you are or what is finished, coral is still unclear. Yellow and coral are never used for words. The question starts wide and thin and gets narrower and bolder with each choice.

## Changes from the brief, all approved

- The student's first question is kept and shown beside the final one.
- The tree has four levels: topic, area, factor, result.
- Profiles can be printed and copied as text, because Safari can delete stored work.
- Two extra prompts: who could use the answer, and what help was used.
- Motion for React is left out. CSS does the movement.
