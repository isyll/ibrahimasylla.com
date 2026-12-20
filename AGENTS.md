# Agent guide

Single source of truth for AI coding agents (Claude Code, GitHub Copilot,
Codex, and others) working in this repository. `CLAUDE.md` and
`.github/copilot-instructions.md` are symbolic links to this file; edit only
`AGENTS.md`. Humans are welcome to read it too.

## What this is

The personal website of Ibrahima Sylla, a static, bilingual (English and
French), single-page site deployed at <https://www.ibrahimasylla.com>. It is
intentionally small, calm, and structural. Keep it that way.

## Tech stack

- **Next.js 16** (App Router) exported as a fully static site
  (`output: "export"`)
- **TypeScript 7** in strict mode
- **Tailwind CSS v4**, no component library
- **Phosphor** (light weight) for interface icons, **Simple Icons** for
  technology logos, original SVG illustrations for everything else
- **next-themes** for light/dark
- **pnpm 12** as the package manager (pinned via `packageManager`), **Node 26** (LTS)
- **Biome** for linting, formatting and import sorting
- **Vitest** + Testing Library, **cspell**, **markdownlint**

## Commands

```bash
pnpm dev            # start the dev server
pnpm build          # produce the static export in ./out
pnpm start          # serve ./out locally
pnpm check          # typecheck + Biome + spell + markdown + test
pnpm fix            # Biome: apply safe lint fixes and formatting
pnpm test           # run the test suite
```

Run `pnpm check` before considering any change complete.

## Project layout

No `src/` directory; code lives at the repository root.

- `app/`: App Router. `app/[lang]/` is the root layout of the localized
  routes (it owns `<html lang>`); `app/global-not-found.tsx` is the bilingual
  404. `/` is redirected to a locale by `vercel.json` (Accept-Language), with
  `public/index.html` as the fallback on other static hosts.
- `components/`: `sections/` (page sections), `layout/` (header, footer,
  section primitives), `illustrations/` (original SVG art), `brand/`
  (logo mark).
- `content/`: structured data (experience, projects, education, skills,
  technologies).
- `i18n/`: locale config, dictionaries (`en`, `fr`), and helpers.
- `config/site.ts`: site constants, driven by `NEXT_PUBLIC_*` env vars.
- `lib/`: fonts, metadata, isometric projection helpers, utilities.
- `public/`: `index.html` (locale fallback), `images/` (portrait and
  illustration), `icons/`, résumés.

## Conventions

- **Bilingual by construction.** Every user-facing string lives in
  `i18n/dictionaries/{en,fr}.ts`, or as a `Localized<T>` (`{ en, fr }`) value
  in `content/`. Never hard-code copy in components. `en.ts` is the typed
  source of truth; `fr.ts` must match its shape.
- **Server components by default.** Add `"use client"` only when a component
  needs interactivity (theme toggle, locale redirect).
- **Static-export safe.** No server actions, no runtime APIs. `next/image` is
  used with `unoptimized`. Routes that generate files need
  `export const dynamic = "force-static"`.
- **Technologies are data.** Add a logo once in `content/tech.ts` and refer to
  it by key everywhere else.
- **Motion is minimal.** One short entrance animation on the hero (`.rise`),
  disabled under `prefers-reduced-motion`. No scroll-triggered animation.
- **No decorative comments.** Write code that reads clearly on its own.
- **Conventional Commits.** e.g. `feat(ui): ...`, `fix: ...`, `chore: ...`.
  Do not add co-author trailers.

## Design intent

Sober, editorial, and mature. Warm off-white paper and deep ink-navy in dark
mode, one Atlantic-blue accent and a sparing ochre signal color. Newsreader
(serif display), Hanken Grotesk (text) and JetBrains Mono (labels), all open
licensed. Hairline rules, generous space, less copy and more visuals:
logos, diagrams and illustrations drawn for this site. A single portrait.
Avoid gradients, frosted-glass effects, emoji, decorative animation, stock
imagery, and anything that reads as a generic template or a sales pitch.
