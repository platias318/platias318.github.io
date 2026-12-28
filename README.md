# Konstantinos Platias — Portfolio

Personal portfolio of **Konstantinos Platias**, Full-Stack Software Engineer.

**Live site:** [https://platias318.github.io](https://platias318.github.io)

A bilingual (English / Greek), dark-only single-page portfolio built with React 19, TypeScript, Vite and Material UI, deployed to GitHub Pages with GitHub Actions.

## Highlights

- **Selected work** — four featured projects (Job Trackr, LLM/BDD Thesis, Restaurant Smartphone Application, Dungeon Escape) with accessible detail dialogs, plus four more compact project rows.
- **About & stack** — short bio and skills grouped by area.
- **Interactive CV** — tabbed web CV, an inline preview dialog for the original PDF, and download / open-in-new-tab actions.
- **Contact** — direct email, LinkedIn and GitHub links. No forms, no backend.
- **English / Greek** — browser-detected language with a manual toggle, persisted in `localStorage`.

## Tech stack

React 19 · TypeScript 5.9 · Vite 8 · Material UI 7 · i18next / react-i18next · Fontsource (IBM Plex Sans, JetBrains Mono) · Vitest + Testing Library · ESLint

## Getting started

Requires Node.js 22.12+ or 24+.

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript project build check |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:coverage` | Run tests with V8 coverage |

## Project structure

```text
src/
  pages/Portfolio/         Page composition and one folder per section
    components/<Name>/     Component.tsx, Component.styles.ts, Component.test.tsx
  data/                    Project and CV content (English + Greek)
  config/site.ts           Name, links, CV path and repository URL
  i18n/                    i18next setup, document metadata sync and locale tests
  locales/{en,el}/         Translation JSON
  theme/theme.ts           Palette, typography and MUI overrides
  types/                   Shared TypeScript types and typed i18n keys
public/
  cv/                      Original CV PDF (hosted unchanged)
  favicon.svg, favicon.ico, apple-touch-icon.png, icon-*.png
  og-image.png             1200×630 social preview
  site.webmanifest, robots.txt, sitemap.xml
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml` (install → lint → test → build → deploy) and publishes `dist/` to GitHub Pages at [platias318.github.io](https://platias318.github.io).

## Contributing

Conventions, i18n rules, design guidelines and testing expectations live in [`AGENTS.md`](./AGENTS.md).
