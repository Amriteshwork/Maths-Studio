# Maths Studio: interactive Class 9 mathematics

Interactive lessons for teaching in the classroom and for students to use on their own. Each concept starts from first principles and comes with
animations, graphs, real-life examples, "Think and Reflect" prompts with hidden answers, and questions that are checked automatically, with hints and
step-by-step solutions.

Chapter 1, **Orienting Yourself: The Use of Coordinates**, is complete: five lessons with a floor plan and points you can drag, Exercise Sets 1.1
and 1.2, the end-of-chapter exercises, worked solutions, practice and a summary. One extra lesson covers midpoints, which the exercises need.

Chapter 2, **Introduction to Linear Polynomials**, is complete: sections 2.1–2.6, every exercise set, the end-of-chapter exercises, full worked solutions to every textbook problem, an unlimited
practice generator and a printable summary.

Chapter 3, **The World of Numbers**, is complete: seven lessons from pebbles to real numbers, with number lines, a square root spiral and a long
division lab, Exercise Sets 3.1–3.5, the end-of-chapter exercises, worked solutions, practice and a summary.

Chapter 4, **Exploring Algebraic Identities**, is complete: seven lessons with area models, algebra tiles and a cube that comes apart.
Typed answers are read as algebra, so any order of terms and factors is accepted.

Chapter 5, **I’m Up and Down, and Round and Round**, is complete: seven lessons on circles with points to drag, Exercise Sets 5.1–5.6, the
end-of-chapter exercises, and full proofs of all twelve theorems.

Chapter 6, **Measuring Space: Perimeter and Area**, is complete: seven lessons (π, arcs and tracks, areas, Heron and Brahmagupta, squaring, circles),
Exercise Sets 6.1–6.3, the end-of-chapter exercises, and full proofs of all formulas, including those that the book postpones.

Chapter 7, **The Mathematics of Maybe: Introduction to Probability**, is complete: seven lessons with coins, dice, samples and trees that run in the browser,
Exercise Sets 7.1–7.4, the end-of-chapter exercises, and proofs of the rules for trees and of the Law of Large Numbers for a coin.

Chapter 8, **Predicting What Comes Next: Exploring Sequences and Progressions**, is complete: seven lessons (sequences, explicit and recursive rules,
arithmetic progressions, sums, geometric progressions, fractals), Exercise Sets 8.1–8.3, the exercises inside the text, the end-of-chapter exercises,
and full proofs, including the sum formulas for every AP and GP that the book leaves out.

Chapter 9, **Propositions and their Converses**, is complete in the same format: four lessons, Exercise Set 9.1, worked solutions, practice and a
summary.

Chapter 10, **How Quantities Combine: Understanding Data**, is complete too: five lessons, Exercise Sets 10.1–10.5, the end-of-chapter exercises,
worked solutions, practice and a summary. Its charts come from `src/components/Charts.tsx`.

Chapter 11, **The World of Algorithms**, is complete: five lessons with algorithms that run step by step, Exercise Sets 11.1–11.3, the end-of-chapter
exercises, worked solutions, practice and a summary.

Chapter 12, **Quadrilaterals**, is complete: five lessons with figures you can drag, Exercise Sets 12.1–12.4, the end-of-chapter exercises, the nine
theorems with proofs, worked solutions, practice and a summary.

Chapter 13, **Two Variables, One Line**, is complete: five lessons, a solver that shows every step for any pair of equations, Exercise Sets 13.1–13.5,
the end-of-chapter exercises, worked solutions, practice and a summary.

Chapter 14, **Math of Space: Surface Area and Volume**, is complete: six lessons with solids that can be turned, folded and sliced, Exercise Sets
14.1–14.4, the end-of-chapter exercises, worked solutions, practice and a summary.

In every chapter the solutions also have a “Gaps filled” tab, and proof questions end with a complete written proof (`proofs` in the solution data).

## Run locally

```bash
cd app
npm install
npm run dev        # http://localhost:5173
```

Production build: `npm run build` writes static files to `dist/`. Preview them with `npm run preview`.

## Tech stack

| Piece | Choice | Why |
| --- | --- | --- |
| Framework | React 19 + TypeScript | Interactive widgets are components; types catch mistakes in maths content |
| Build | Vite | Fast dev server; outputs plain static files |
| Maths notation | KaTeX | Fast, textbook-quality formulas, works offline |
| Graphs & animations | Hand-written SVG + CSS (`src/components/Graph.tsx`) | Full control, sharp on projectors, no heavy charting library |
| Routing | React Router | One URL per lesson, so teachers can share links |
| Progress | `localStorage` | No server or login needed; stays on each device |

There is no backend, so the site can be hosted on any static host.

## Deploy

- **GitHub Pages**: push this folder to a repo with the branch `main`, then choose **Settings → Pages → Source: GitHub Actions**.
  `.github/workflows/deploy.yml` builds and publishes the site on every push. It takes the address prefix from the repo name.
- **Vercel**: import the repo, set the root directory to `app`. Vercel detects Vite (build `npm run build`, output `dist`). `vercel.json` sends
  every route to `index.html`.
- **Azure Static Web Apps**: app location `app`, output location `dist`. `public/staticwebapp.config.json` handles route fallback.
- **AWS**: either Amplify Hosting (root `app`, build `npm run build`, output `dist`, and add a rewrite `/<*>` → `/index.html` as 200), or upload
  `dist/` to S3 behind CloudFront and set the custom error response for 403/404 to `/index.html` with status 200.

## Project layout

```
src/
  components/      shared UI: Graph (coordinate plane), Question (answer checking,
                   hints, step-by-step solutions), Tex (KaTeX), callouts, sliders
  lib/             number/polynomial parsing, answer checkers, progress store
  pages/           home, chapter shell (sidebar + navigation), chapter overview
  chapters/
    index.ts       list of grades and chapters
    ch2/           Chapter 2: one file per section, widgets/, questions.tsx
    ch9/           Chapter 9: same structure
    ch10/          Chapter 10: same structure, with the textbook data in data.ts
    ch11/          Chapter 11: same structure, with the algorithms in algo.ts
    ch12/          Chapter 12: same structure; figures use components/G.tsx, draggable boards use components/DragBoard.tsx
    ch1/           Chapter 1: same structure; coordinate planes use components/Plane.tsx and lib/points.ts
    ch3/           Chapter 3: same structure; exact fractions use lib/rational.ts, number lines use components/NumLine.tsx
    ch4/           Chapter 4: same structure; typed algebra is checked with lib/expr.ts
    ch5/           Chapter 5: same structure; circle maths is in lib/circle.ts, points on a circle use components/CircleBoard.tsx
    ch6/           Chapter 6: same structure; curves are lists of points from lib/curve.ts, drawn with components/Pic.tsx
    ch7/           Chapter 7: same structure; tree diagrams and their probabilities come from lib/chance.ts
    ch8/           Chapter 8: same structure; typed formulas in n are read by lib/sequence.ts
    ch13/          Chapter 13: same structure; equations use lib/linear.ts
    ch14/          Chapter 14: same structure; 3D pictures use lib/solid.ts and components/Scene.tsx
```

## Adding a chapter

1. Create `src/chapters/chN/` with one component per section (copy the structure of `ch2`).
2. Put exercises in `questions.tsx` as `QuestionData` objects. Answer kinds:
   - `num`: numbers, and fractions like `3/4`
   - `custom`: free text, e.g. polynomials with `polyEquals` / `polyOfDegree`
   - `mcq`: multiple choice, with a reason shown for each option
   - `self`: the student reveals the solution and marks it as understood
3. Export a `Chapter` object from `chN/index.ts` and add it to `src/chapters/index.ts`.

## Classroom features

- **Projector mode** (top bar): larger text and no sidebar.
- **Teacher notes** toggle: shows or hides tips for running each activity.
- Progress is saved per device and shown on the home page and the chapter overview.
