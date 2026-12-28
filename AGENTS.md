# AGENTS.md

Guidance for AI coding agents and contributors working in this repository.

## Project at a glance

- Personal portfolio of **Konstantinos Platias**, Full-Stack Software Engineer.
- Live site: **https://platias318.github.io** (GitHub Pages, repo `platias318/platias318.github.io`).
- React 19 + TypeScript 5.9 + Vite 8 + Material UI 7 + i18next; Vitest + Testing Library; ESLint.
- Dark-only, bilingual (English / Greek), single-page site with anchor navigation and dialogs.
- Keep it simple: no Redux, React Router, Axios, toast library, auth, API layer or contact form.

## Commands

Use `npm` (on Windows PowerShell use `npm.cmd`; `npm.ps1` is blocked by the execution policy).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run lint` | ESLint, including `simple-import-sort` (errors) |
| `npm run typecheck` | TypeScript project build check |
| `npm test` | Full Vitest suite once |
| `npm run test:coverage` | Tests with V8 coverage |

Before committing a change, run `npm run lint`, `npm test` and `npm run build` and make sure all three pass. The production build prints a known chunk-size warning (>500 kB) — that is expected.

## Repository map

- `src/pages/Portfolio/PortfolioPage.tsx` — page order: Header → Hero → Selected Work → More Projects → About & Stack → CV → Contact → Footer, plus the project detail dialog.
- `src/pages/Portfolio/components/<Name>/` — one folder per section or shared piece (`Hero`, `Header`, `About`, `Cv`, `Contact`, `Footer`, `SelectedWork`, `MoreProjects`, `ProjectDialog`, `BrandMark`). Each has `Name.tsx` and `Name.styles.ts`; subcomponents get their own subfolder.
- `src/data/projects.ts` — the 8 projects (`projects`, `featuredProjects`, `moreProjects`, `getProjectById`). `src/data/cv.ts` — CV content and the six skill groups reused by About and Skills.
- `src/locales/en/translation.json`, `src/locales/el/translation.json` — all UI copy. `src/types/i18next.d.ts` types translation keys.
- `src/config/site.ts` — name, initials, email, phone, GitHub, LinkedIn, CV path, repository. `toPublicUrl()` prefixes `BASE_URL`.
- `src/theme/theme.ts` — palette, fonts, MUI component overrides (`SURFACES`, `FONT_FAMILY`, `MONO_FONT_FAMILY`).
- `src/i18n/index.ts` — i18next init, language normalization, `portfolio-language` persistence, document `lang` / title / description / Open Graph / Twitter meta sync. `src/i18n/usePortfolioTranslation.ts` returns `t`, `i18n` and the normalized `language` for localized components.
- `public/` — `cv/Konstantinos-Platias-CV.pdf`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `og-image.png`, `site.webmanifest`, `robots.txt`, `sitemap.xml`.
- `index.html` — base meta tags, canonical URL, Open Graph / Twitter tags, Person JSON-LD.

## Code conventions

- **Components:** function components with named `const` exports; props interfaces named `I<Component>Props`. Use MUI components and `sx` only through a sibling `*.styles.ts` file: export a typed `I<Component>Styles` interface (`SxProps<Theme>`) and apply with `sx={...Styles.key}`. Theme-dependent rules use `(theme: Theme) => ({ ... })`.
- **Theme tokens:** use `SURFACES` (`ink950`, `ink900`, `ink800`, `line`), `primary` (amber), `secondary` (cyan), `text.*`, `divider`, and `alpha()` from `@mui/material` instead of inventing new colors. Font families come from `FONT_FAMILY` (UI) and `MONO_FONT_FAMILY` (eyebrows, labels, technical tags).
- **TypeScript:** strict; use `import type` for type-only imports; prefer literal unions/`readonly` data in `src/types`. No `any`.
- **Imports:** `@/` alias points to `src/`. `simple-import-sort` is enforced by ESLint (`npx eslint . --fix` or `npx eslint <file> --fix` to auto-sort).
- **Data:** project IDs are a union in `src/types/project.types.ts`. `ProjectId` must stay in sync with `projects`.
- **No new global state or routing.** Page-level dialog state lives in `PortfolioPage`; local UI state uses `useState` (e.g. `CvTabId`).

## Content rules

- **Projects:** exactly 8 — featured: Job Trackr, LLM/BDD Thesis, Restaurant Smartphone Application, Dungeon Escape; more: 2.5D Platform Runner, Football Monopoly, Ad Searcher, Rubik's Cube Solver. Do not add other projects (Galla is deliberately excluded and a test guards the lineup). 2.5D Platform Runner must stay credited as a Computer Graphics course project by a 2-person team (contributor). Only Job Trackr has a live demo link.
- **CV:** web CV data lives in `src/data/cv.ts`; the original PDF at `public/cv/Konstantinos-Platias-CV.pdf` is hosted **unchanged** — never regenerate or edit it.
- **Phone number:** `+30 698 226 2680` appears only inside CV content, never as a standalone contact button or in Contact/Footer/JSON-LD.
- **Contact:** email `platiaskostas318@gmail.com`, LinkedIn `https://www.linkedin.com/in/konstantinos-platias-310a65252/`, GitHub `https://github.com/platias318`. Read them from `siteConfig`.
- **Hero facts:** the hero mentions a React/TypeScript/Redux frontend with a C++/WebAssembly backend for the web remote connectivity application.

## Internationalization

- Every user-facing string lives in both `src/locales/en/translation.json` and `src/locales/el/translation.json`; no hardcoded UI copy in components. Keys, placeholders and non-empty values are checked by `src/i18n/locales.test.ts`.
- Only `en` and `el` are supported; `normalizeLanguage` maps any `el*` to `el`, everything else to `en`. The choice is stored in `localStorage` under `portfolio-language`. `applyDocumentLanguage` keeps `<html lang>`, title, description, `og:title`, `og:description`, `og:locale` and `twitter:title` / `twitter:description` in sync.
- **Greek copy is deliberately mixed English/Greek.** Tests in `src/i18n/locales.test.ts` and `src/data/projects.test.ts` pin specific terminology (English technical/gaming/workplace terms, English job titles, the Greek CV phrasing). Do not reword pinned Greek copy unless the change is explicitly requested; update the pinning tests only together with an intentional copy change.
- `Meta.title` / `Meta.description` are also mirrored as static defaults in `index.html` — keep them aligned.

## Design guidelines

- Palette: `ink950 #070C16`, `ink900 #0C1424`, `ink800 #13203A`, `line #243553`, amber `primary #F4B860` (light `#FFD28A`), cyan `secondary #7DD3E8`, text `#EEF3F8` / `#9FB0C6`. Dark mode only.
- Typography: IBM Plex Sans for UI, JetBrains Mono for overlines, labels and technical tags (self-hosted via Fontsource, Greek coverage).
- Feel: quiet, simple and polished. Sections alternate `ink950` / `ink900` bands, use `border: 1px solid divider` and 16px radius cards. Motion is limited to short (~160 ms) color/border/arrow transitions and must be disabled under `prefers-reduced-motion: reduce`. Avoid decorative diagrams, numbered markers, heavy animation or extra flourishes.
- Keep the single-page layout: anchor nav (`#work`, `#about`, `#cv`, `#contact`) and dialogs. Do not split sections into routed pages.
- Sections: `<Box component="section" id="..." aria-labelledby="...-title" sx={...}>` with `scrollMarginTop: "84px"` for the fixed header; a single `h2` per section.

## Accessibility and testing

- Dialogs (`ProjectDialog`, `CvPreviewDialog`): MUI `Dialog` with `aria-labelledby` (often a visually hidden span), `aria-describedby`, an icon close button with `aria-label`, Escape/backdrop close, and focus restoration (MUI default). Only render heavy iframe content when open.
- External links: `target="_blank"` + `rel="noopener noreferrer"`, and an accessible name that mentions the new tab where the visible text does not. Buttons that open UI use `type="button"`.
- Tests are intentionally lean: content/config guards live in `src/config/site.test.ts`, `src/data/*.test.ts` and `src/i18n/*.test.ts`; UI behavior and accessibility are covered by the integration suite in `src/pages/Portfolio/PortfolioPage.test.tsx`. Query by role and accessible name (Testing Library); use `resetLanguage` and `requireProject` from `src/test/helpers.ts`, and clear `localStorage` in `beforeEach`/`afterEach` (`src/test/setup.ts` runs `cleanup()` after each test).
- Adding a section usually means: component folder + locale keys in both languages, mount in `PortfolioPage.tsx`, and integration coverage in `PortfolioPage.test.tsx`; only add a separate test file when behavior cannot be covered there.

## Deployment and commits

- Pushing to `main` triggers `.github/workflows/deploy.yml`: Node 24, `npm ci` → lint → test → build → deploy `dist/` to GitHub Pages. Never commit `dist/`, `coverage/` or `node_modules/`.
- Keep commits small, self-contained and scoped; use conventional prefixes (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).
- Social/meta assets: `og-image.png` is a 1200×630 screenshot of the homepage hero (rendered at 1200px wide with scrollbars hidden and 0.885 zoom). Icons derive from `public/favicon.svg`.
