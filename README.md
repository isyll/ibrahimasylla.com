# ibrahimasylla.com

The personal website of **Ibrahima Sylla**, a static, bilingual, single-page
site built with Next.js and exported as plain HTML. Live at
**[ibrahimasylla.com](https://www.ibrahimasylla.com)**.

[![CI](https://github.com/isyll/ibrahimasylla.com/actions/workflows/ci.yml/badge.svg)](https://github.com/isyll/ibrahimasylla.com/actions/workflows/ci.yml)

## Overview

A small, structured single-page site: a vertical timeline runs through every
section, with real content only (experience, projects, code samples and
technology logos) and a single portrait.

- **Fully static**: exported to HTML/CSS/JS (`output: "export"`), deployable
  anywhere, with no server runtime.
- **Bilingual**: English and French, served from separate, indexable URLs
  (`/en`, `/fr`) with a correct `<html lang>` and `hreflang` alternates.
- **Light & dark themes**: system-aware, with no flash on load.
- **Concrete content**: a real before/after sample from `dart_modernize`,
  technology logos from Simple Icons, downloadable résumés.
- **SEO-complete**: per-locale metadata and keywords, canonical links,
  sitemap, robots, web manifest, JSON-LD (`Person`, `WebSite`,
  `ProfilePage`), generated OpenGraph images and a full favicon set.
- **Accessible & resilient**: keyboard-friendly, reduced-motion aware, and
  fully readable without JavaScript.
- **Open typefaces**: Source Sans 3 and JetBrains Mono.

## Tech stack

| Area            | Choice                                                         |
| --------------- | -------------------------------------------------------------- |
| Framework       | Next.js 16 (App Router, static export)                         |
| Language        | TypeScript 7 (strict)                                          |
| Styling         | Tailwind CSS v4                                                |
| Icons           | Phosphor (interface), Simple Icons (technology logos)          |
| Theming         | next-themes                                                    |
| Analytics       | Vercel Analytics & Speed Insights, Google Analytics (optional) |
| Tooling         | Biome, cspell, markdownlint, Vitest                            |
| Package manager | pnpm 12 on Node 26 (LTS)                                       |

## Getting started

Prerequisites: **Node.js** (see [`.nvmrc`](./.nvmrc)) and **pnpm** (enable via
`corepack enable`).

```bash
pnpm install      # install dependencies
pnpm dev          # start the dev server at http://localhost:3000
pnpm build        # build the static export into ./out
pnpm start        # serve ./out locally
```

## Scripts

| Script           | Description                                                 |
| ---------------- | ----------------------------------------------------------- |
| `pnpm dev`       | Start the development server                                |
| `pnpm build`     | Build the static export to `./out`                          |
| `pnpm start`     | Serve the static export locally                             |
| `pnpm check`     | Every quality gate: types, Biome, spelling, Markdown, tests |
| `pnpm fix`       | Apply Biome lint fixes, formatting and import sorting       |
| `pnpm test`      | Run the test suite                                          |
| `pnpm typecheck` | Type-check with TypeScript                                  |

## Configuration

Runtime configuration is provided through environment variables. Copy
[`.env.example`](./.env.example) to `.env.local` for local development.

| Variable                    | Required | Description                              |
| --------------------------- | -------- | ---------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | no       | Canonical site URL (no trailing slash)   |
| `NEXT_PUBLIC_CONTACT_EMAIL` | no       | Public contact email                     |
| `NEXT_PUBLIC_GA_ID`         | no       | Google Analytics 4 ID; disabled if unset |

All values fall back to sensible defaults, so the site builds without any
configuration.

## Project structure

```text
app/            App Router; localized routes live under app/[lang]
components/     sections, layout, brand mark, interactive pieces
content/        structured data: experience, projects, education, skills, tech
i18n/           locale config, dictionaries (en/fr), helpers
config/         site-wide configuration (env-driven)
lib/            fonts, metadata, syntax highlighting, utilities
public/         portrait, icons, résumés
tests/          Vitest + Testing Library specs
```

Content and copy are separated from presentation: edit the dictionaries in
`i18n/` and the data in `content/` to update the site.

## Quality

Every pull request, and every push to `main`, runs the full `pnpm check` suite
and a production build in CI. Commits follow
[Conventional Commits](https://www.conventionalcommits.org) and are validated
by Git hooks (Husky, commitlint, lint-staged).

## Conventions

- **Bilingual by construction**: every user-facing string lives in
  `i18n/dictionaries/{en,fr}.ts` or as a `Localized<T>` value in `content/`.
  `en.ts` is the typed source of truth; `fr.ts` must match its shape.
- **Server components by default**: `"use client"` only for interactive
  pieces (theme, navigation, copy buttons, code sample, scroll reveal).
- **Static-export safe**: no server actions or runtime APIs; routes that
  generate files use `export const dynamic = "force-static"`.
- **Technologies are data**: add a logo once in `content/tech.ts` and refer to
  it by key everywhere else.
- **Motion is functional**: the timeline fills as you read (CSS scroll-driven
  animations, progressive enhancement), sections reveal once, the navigation
  tracks the current section. Everything respects `prefers-reduced-motion`
  and the page is complete without JavaScript.
- **Design**: off-white and deep navy, one teal accent, orange reserved for
  the most recent item. Hairlines, a strict grid, no stock or generated
  imagery, no gradients.

## Deployment

The site deploys to [Vercel](https://vercel.com). Pushing to `main` runs the
[deploy workflow](./.github/workflows/deploy.yml), which verifies the project,
then builds and promotes a production deployment. Because the output is a
static export, the contents of `./out` can also be served by any static host.

## License

© Ibrahima Sylla. All rights reserved.
