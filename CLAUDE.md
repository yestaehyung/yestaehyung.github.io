# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Deploy Commands

- `npm start` — local dev server at http://localhost:3000
- `npm run build` — production build to `build/`
- `npm test` — run tests (Jest 27 can't resolve react-router v7's exports, so `package.json` `jest.moduleNameMapper` points it at the built files and `src/setupTests.js` polyfills `TextEncoder`) (interactive watch mode); `npm test -- --testPathPattern=pretext` runs a single suite, `CI=true npm test` runs once non-interactively
- `npm run deploy` — builds and publishes `build/` to the `gh-pages` branch via the `gh-pages` package (manual fallback for the legacy GitHub Pages site at yestaehyung.github.io)

## Deployment

Primary host is **Vercel** at https://taehyungnoh.com (configured by `homepage` in `package.json` and `vercel.json`). Vercel auto-builds from `main`.

The `gh-pages` branch holds an old GitHub Pages snapshot at https://yestaehyung.github.io and is no longer auto-updated — refresh it manually with `npm run deploy` if needed.

## Architecture

Single-page React app (Create React App, React 19) — academic personal website.

### Routing (`src/App.js`)
Uses **BrowserRouter** with clean URLs. SPA fallback: `vercel.json` rewrites all paths to `/index.html` on Vercel; a `postbuild` script copies `index.html` to `404.html` for the legacy GitHub Pages snapshot. `public/index.html` contains a small script that redirects legacy `/#/path` hash URLs to `/path`.
- `/` — `HomePage`: two-column top (`Profile` / `Introduction`), then full-width `ResearchGraph` and `Publications`
- `/projects` — `ProjectsList` (`src/components/ProjectsList.js`): a research-article index styled like the paper pages (warm palette from `public/paper-kit/paper.css`). One card per project with a plain-language headline linking to its static page, filterable by topic (`?topic=um`). `?project=<slug>` scrolls to and flashes a card; older desktop links (`?folder=…&project=…`) still work because `folder` is ignored. Publications entries link there via a "Details" badge

The blog was removed; `vercel.json` permanently redirects `/blog` and `/blog/*` to `/` so old links don't land on a blank SPA shell.

### Data sources
- **Projects**: `src/data/projectsData.js`; topic helpers in `src/lib/projectFolders.js`. A project with `publicationId` inherits that paper's `topics`; one without a paper sets its own `topics`. `page` is its static page path and `headline` copies that page's `<h1>`. Adding a project = editing this file.
- **Publications**: `src/data/publicationsData.js`, consumed by `Publications` and `ResearchGraph`. Each entry has `short` (graph node label) and `topics` (ids from `src/data/researchTopics.js`). Bold author = this author.

### Notable subsystems
- **Filter pills** (`src/styles/filters.css`) — the segmented `.filter-button` control used by `Publications`.
- **Typography balancing** (`src/lib/pretextLayout.js` + `src/components/PretextBalancedText.js`) wraps `@chenglou/pretext` to balance multi-line headings/cards. Tests live next to the source. Currently **unused** — its only consumer was the blog; kept for future use.
- **Research graph** (`src/lib/researchGraph.js` + `src/components/ResearchGraph.js`): radial topic→paper map above Publications, laid out deterministically with no dependency. Clicking a paper node scrolls to and flashes that entry in `Publications`. Topic order in `researchTopics.js` sets the clockwise order around the circle.
- **Easter egg**: triple-clicking the `Publications` title triggers a "chaos mode" animation.
- **Motion**: page sections fade up on mount with a staggered delay (`src/App.css`); all motion is disabled under `prefers-reduced-motion: reduce`.

### Standalone project sub-sites
Each paper page lives in `public/<venue><yy>-<name>/index.html` (e.g. `public/neurips26-dycon/`) as a static research-article page with no React integration. They share `public/paper-kit/paper.css` and `paper.js` (copy-BibTeX button, TOC scroll-spy). Keep the `<h1>` plain and declarative, and keep `projectsData.js` `headline` in sync with it. Each page's back link points to `/projects?folder=<topic>&project=<slug>`.

### Paper videos
Sources live in `video/<name>/` (HTML scenes drawn by `video/engine/engine.js`; shared pieces such as chat bubbles, bars, and line charts in `video/engine/kit.js`). Render with `python3 video/engine/render.py <name> --out public/<page>/static/video/<name>.mp4 --workers 8`, or `--stills <dir> --times …` to check frames. Each page embeds its video above FIG. 01. Use absolute asset paths (`/<page>/static/…`) in paper pages: relative ones break when the URL has no trailing slash.

### Static assets
Profile image at `public/images/profile.jpg`, project images at `public/images/projects/`, CV PDF at `public/CV_Taehyung/main.pdf`. Reference via `process.env.PUBLIC_URL`. Each component has a matching CSS file in `src/styles/`.

## Git Conventions

- `main` is the only working branch (Vercel deploys from it). `gh-pages` is generated by the hourly workflow.
- Commit messages: do not attribute commits to Claude Code.
