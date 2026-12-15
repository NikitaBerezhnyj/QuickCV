# QuickCV

Browser-only CV builder: the user fills in a form and downloads a real text PDF (selectable text, clickable links). Next.js static export, deployed to GitHub Pages. Product details are in docs/SPEC.md, the plan in docs/TODO.md, discoveries in docs/PROGRESS.md, terms in docs/GLOSSARY.md, decisions in docs/adr/.

## Commands

- Install: `npm install`
- Run: `npm run dev`
- Test: `npm test` (vitest, added by the first task)
- Typecheck: `npm run typecheck`
- Lint/build: `npm run lint`, `npm run build`
- All checks: `npm run verify` (lint, typecheck, test, build)
- Format: `npm run format` (not a check; run it before committing)

## Layout

- `src/app/` — pages (`/` home, `/generator`) and global styles
- `src/components/` — shared UI (Header, Footer, ...)
- `src/templates/` — CV templates as `@react-pdf/renderer` components
- `src/types/` — CV data types
- `public/fonts/` — fonts embedded in the PDF (Latin + Cyrillic)

## Conventions

- `main` is merged only by the user, or when the user asks. Work happens on `type/description` branches cut from `dev` and merged back into `dev`.
- Commits: Conventional Commits, subject line only; no body, no trailers, no AI attribution.
- No backend, no accounts, no analytics: all data stays in the browser (`localStorage`).
- UI text is English; CV content may be Latin or Cyrillic, so every PDF font must cover both.
- The PDF must contain real text and link annotations, never a rasterised image. Never bring back `html2canvas`.
- Design work uses the `impeccable` skill. Tone: professional, strict, useful; no decoration for its own sake.
- Code style: no comments unless the "why" is non-obvious; no speculative abstractions.
