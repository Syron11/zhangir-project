# Beyond Words — Exploring Culture Through English

A complete React + TypeScript educational website for university learners in Kazakhstan, aged 18–22, at B1–B2. Six modules connect linguistic form, cultural interpretation and practical communication. All learning interactions run in the browser without a backend, paid service or API key.

**Website:** https://syron11.github.io/zhangir-project/

**Repository:** https://github.com/Syron11/zhangir-project

## Run locally

Use Node.js 24.15+ (recommended) or 22.22.2+ and npm. The package engine field records the supported release ranges; the development checks were run with Node 24.18.0.

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite. To validate and build:

```sh
npm test
npm run build
npm run preview
```

The production output is `dist/`. `npm run build` runs TypeScript checks before the Vite build. Dependencies are pinned through `package-lock.json`; use `npm ci` for a reproducible installation.

## What is included

- Home, Methodology, six fully developed modules, searchable Glossary, Teacher Resources and References.
- 36 original activities (six per module), 18 automatically checked objective questions, six written assessments and six reflections.
- 40 situation-specific pragmatic cases, including ten professor-contact cases, with response choices, follow-up turns, explanations and changed-context versions.
- Two additional worked examples in every input, decoding and comparison subsection.
- Guided resources for every module, stating purpose, reading focus, linked task and source limitations.
- A short authentic extract and side-by-side B1–B2 adaptation in every module, with source attribution and explicit adaptation decisions.
- A repair concept map with learner extension, cultural decoding cards, colour-context selector, branching rehearsal dialogue and academic claim builder.
- Automatic browser-local writing and quiz storage, module completion, per-module reset and teacher-mode preference.
- Teacher lesson sequences, answer keys, task-specific criteria, open-writing samples and a 10-point written portfolio rubric.
- A printable all-six-module lesson pack. Open **Teacher resources → Print lesson pack**. The print view includes input, analysis, comparisons, original tasks, authentic extracts/adaptations, quizzes, assessment, reflection and keys.
- Text journal export and JSON progress backup on the Teacher Resources page.
- Responsive navigation, semantic controls, labelled inputs, keyboard-operated tabs, reduced-motion support and native reset confirmation dialogs.

## Learning progress

The app stores `beyond-words:v1` in LocalStorage. Each module stores activity writing, assessment, reflection, quiz selections and a completion flag; teacher mode is stored at course level. Written work is never automatically marked for academic quality.

Completion requires all six activity responses, assessment and reflection to contain at least 20 non-whitespace characters each, plus correct answers to the three objective questions. The learner then self-marks the module after reviewing the samples and criteria. This is a record of self-review, **not a teacher grade or evidence of mastered competence**. Editing a required response below that minimum or changing a correct quiz choice removes completion.

Earlier writing and quiz choices are retained after the module expansion. Previously complete modules reopen if the three new practical responses are missing; no old answers are erased. Situation-explorer selections and notes also persist.

The character minimum only prevents empty submissions; teachers should use the rubric for actual assessment. All module content is accessible in any order. Teacher mode reveals notes and is not a security boundary.

Storage is specific to this browser profile and site origin. Clearing browser data removes it; another device, localhost port or GitHub Pages origin has a separate journal. Use exports to retain your work. If storage is blocked or full, an alert explains that work is only in the current session. JSON backup is an export, not a built-in import feature. Never put sensitive personal details into an ethnographic observation.

## GitHub Pages

The Vite configuration uses `base: './'`. Hash-based navigation (`#/module/1`) allows refreshes and deep links on GitHub Pages without server rewrites.

The project is connected to `Syron11/zhangir-project`, and Pages is configured to use **GitHub Actions**. The included `.github/workflows/deploy.yml` installs dependencies, runs tests and the production build, then publishes `dist/` on pushes to `main`. It can also be run manually from the repository’s Actions tab. No secrets or environment variables are required.

To publish updates after editing:

```sh
git add .
git commit -m "Update Beyond Words"
git push
```

Check the **Deploy Beyond Words to GitHub Pages** run under Actions for its result. For a fork or another repository, enable Pages with GitHub Actions in that repository’s Settings.

You can also upload `dist/` to any static host. Private lecture files, installed dependencies and temporary test output are excluded from Git.

## Project structure

```text
src/
  App.tsx                 # Application shell, hash routes and learning dashboard
  content.ts              # Typed modules, activities, references and glossary
  progress.ts             # Storage validation and completion rules
  components/
    Visuals.tsx           # Original local SVG illustrations
    ui.tsx                # Shared forms, headings and source links
    InteractiveTools.tsx  # Concept map, decoder, scenarios and claim builder
    TeacherNotes.tsx      # Reusable lesson notes and written-work rubric
    Pragmatics.tsx       # Situation explorer and guided module resources
  data/
    pragmatics.ts        # 40 original cases with contextual variants
    moduleExtensions.ts  # Practical activities and worked examples
    learningResources.ts # Verified sources and task-specific reading guides
  pages/
    ModulePage.tsx        # Seven module components and source/adaptation view
    CoursePages.tsx       # Methodology, glossary, references and teacher resources
  utils/download.ts      # Local journal and progress downloads
  main.tsx
  styles.css              # Tailwind import, visual system, responsive and print styles
tests/
  interface.test.mjs       # Rendered React interaction checks with a DOM environment
  progress.test.mjs        # Content completeness and persistence/completion tests
research/
  SOURCE_REVIEW.md         # Assignment extraction, lecture coverage and research decisions
ASSESSMENT_CHECKLIST.md
DEFENCE_GUIDE.md
```

The project uses React, TypeScript, Vite, Tailwind CSS v4 and Lucide React. No external fonts, image hotlinks or third-party script embeds are needed. All illustrations are original SVG/CSS. The delivered build includes the authentic micro-extracts; opening external reference pages still requires internet. This is not an installed offline/PWA app.

## Academic source policy

`MIdterm 2.docx` was located in Downloads and read as the primary assessment source. All eleven supplied lecture files, including Lecture 4 under its historical-development filename and Lecture 12 as PPTX, were extracted and reviewed. Instructions in lecture exercises were treated as material to analyse, not instructions to execute. The explicit user brief sets the higher minimum of three activities per module.

The six principal cases are REPAIR, Dig for Victory, Apollo 13/Houston, context-dependent celebration colours, campus clarification, and academic claim calibration. Authentic sources were checked on 3 December 2026. The References page and `src/content.ts` contain direct source URLs, available publication information and the purpose of each source. Missing dates are marked n.d.; unpublished lectures do not have invented authors or publication details.

The sources supply short authentic quotations, while teaching explanations, scenarios, samples and B1–B2 adaptations are newly written. The project distinguishes established meaning from uncertain etymology and institutional interpretations from individual beliefs. Kazakh/Russian explanatory translations are teaching formulations; they are not invented traditional proverbs. The real/quasi-heortonym distinction is explicitly the course’s working classification.

Previous assignments were not available. Originality against them cannot be fully verified. Principal examples and activities were selected to avoid those supplied in the lectures. A teacher can review the chosen cases against any unavailable previous work before submission.

## Verification

See `ASSESSMENT_CHECKLIST.md` for requirement mapping and the final QA record. DOM-based interaction tests verify rendered behaviour; they do not replace a visual browser review. The browser preview host was unavailable in this environment, so desktop/mobile visual inspection, real browser print pagination and assistive-technology testing remain manual checks. Responsive breakpoints and print styles are implemented. The local server returned HTTP 200.
