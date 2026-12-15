# Progress notes

Facts for later sessions that the code does not show.

- Repo is `NikitaBerezhnyj/QuickCV`; the GitHub Pages path is `/QuickCV`.
- Community files (CODE_OF_CONDUCT, CONTRIBUTING, SECURITY) stay in the root on purpose; README links them.
- Work in progress before the plan was committed as `chore: save work in progress` (templates and types were uncommitted).
- PDF fonts are loaded from `${NEXT_PUBLIC_BASE_PATH}/fonts`; when basePath `/QuickCV` is enabled, set NEXT_PUBLIC_BASE_PATH to it in next.config (env) or the fonts 404 on Pages.
- Preview renders pages with pdfjs-dist onto canvases (PdfPreview); canvases only, no text/link layer. No blob URLs are created for the preview; only the download makes one and revokes it.
- Design context: PRODUCT.md and DESIGN.md (root) were written without an interview (no one could answer). UI font is IBM Plex Sans (latin + cyrillic subsets via next/font/google); `layout.tsx` still loads Montserrat latin-only and `lang="uk"` until the global-styles task. `.impeccable/design.json` sidecar was not written (no components implemented yet); re-run `impeccable document` after the redesign.
- `globals.css` now holds the DESIGN.md tokens (`--paper`, `--ink`, `--accent`, ...). Old names (`--color-*`, `--gradient-*`, `--fs-*`, `--space-*`, `--radius-*`) are kept as aliases to the new values so `home.module.css`, `generator.module.css` and PdfPreview still work; remove the aliases once those pages are redesigned. `--gradient-primary` is now a flat accent colour.
- Generator UI lives in `src/components/Generator/` (one component per section, shared `Section`/`Field` in `Section.tsx`, styles in `Generator.module.css`); `generator/page.tsx` only holds state and localStorage. `npm run build` sometimes fails on a fresh `.next` with a Turbopack Google-font "module not found" (network fetch of IBM Plex); re-running passes. Legacy `--color-*` aliases are still used by `home.module.css`, not by the generator any more.
- Home page is redesigned; the legacy `--color-*`/`--gradient-*`/old shadow aliases are removed from `globals.css`. The hero shows an HTML mock sheet, not the real templates (no thumbnails exist yet). `.impeccable/design.json` is still not written.
- Final polish: next.config.ts has no static export/basePath and no .github/workflows exist yet; README's Deployment section describes the intended setup.
- Static export is on (`trailingSlash: true` so `out/generator/index.html` exists); next.config.ts sets `NEXT_PUBLIC_BASE_PATH=/QuickCV`, so `npm run dev` also serves under `/QuickCV`. Deploy workflow is `.github/workflows/deploy.yml`; the repo's Pages source must be set to "GitHub Actions" by the user.
- Modern sidebar overlap: react-pdf flex items shrink by default, so a long unbreakable name shrank the 186pt sidebar under the grey `sidebarBg`; sidebar now has `flexShrink: 0`, main `minWidth: 0`.
- Long unbreakable words (emails, URLs) overflowed the page because the hyphenation callback in fonts.ts returned whole words; it now splits words over 24 chars into 8-char chunks. Minimal rows need `flex: 1, minWidth: 0` on the text column and `flexShrink: 0` on fixed-width siblings.
