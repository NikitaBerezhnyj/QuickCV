# TODO

## chore: tooling and checks

- [x] chore: add typecheck, vitest and a verify script
  - Do: add devDependency `vitest`; scripts `typecheck` (`tsc --noEmit`), `test` (`vitest run`) and `verify` (`npm run lint && npm run typecheck && npm test && npm run build`). Add a minimal `vitest.config.ts` with the `@/` alias from tsconfig and a node environment. Add `baseline-browser-mapping` as devDependency only if the build warning is trivial to silence. Run `npm run format` once. The test script must not fail only because there are no test files yet (use `--passWithNoTests` and remove it when the PDF test lands).
  - Done when: `npm run typecheck` and `npm run lint` pass and `npm test` exits 0.
  - Check: `npm run typecheck && npm run lint && npm test`

## feat: text-based PDF

- [x] feat: add links to CV data and the form
  - Do: add `links: ILink[]` (id, label, url) to `ICVData` with a new `src/types/ILink.ts`; add an add/remove list to the generator form in the style of languages; when loading from `localStorage`, merge saved data over defaults so old data without `links` works. Keep the existing form markup; the visual redesign comes later.
  - Done when: links can be added, edited, removed and survive a reload; old saved data does not crash.
  - Check: `npm run verify`
- [x] feat: build the CV as a text PDF with react-pdf
  - Do: add `@react-pdf/renderer`; fonts with Latin and Cyrillic in `public/fonts` registered with `Font.register` (pick one open-licence family, e.g. Inter or Source Sans 3, regular/semibold/bold, no CDN). Create the Classic template as a `@react-pdf` component in `src/templates/` taking `ICVData` (A4, text, `Link` for links, `mailto:`/`tel:` for email and phone, optional photo, all fields from the data, empty sections omitted); normalise URLs without a scheme to `https://`. Replace download in the generator with `pdf(<Doc/>).toBlob()` and a file name from the user's name. Remove `html2canvas`, `jspdf` and the old HTML Classic/Modern/Minimal template files, and reduce the template selector to the templates that exist (Classic only for now; the redesign adds Modern and Minimal). Show the preview using the same document (a simple iframe or viewer is enough here; cleaning it up is a later task). Follow docs/adr/0001-react-pdf-single-source.md.
  - Add one vitest test file next to the template: generate a PDF buffer from sample data containing Cyrillic and a link, then assert the extractable text contains the name and the buffer contains a `/Link` (or `/URI`) annotation. Remove `--passWithNoTests` from the test script.
  - Done when: the downloaded PDF has selectable text and clickable links; Cyrillic renders; the test passes.
  - Check: `npm run verify`
- [x] feat: one-page notice and logical page breaks
  - Do: determine the page count of the rendered document (from the generated PDF or react-pdf's render callback) and show a notice under the preview when it is more than 1: "Recruiters recommend keeping a CV to one page." (advice only, download still works). In the template, mark experience, education and language entries `wrap={false}` and keep section headings with their first entry (`minPresenceAhead`), so breaks are logical. Put the page-count logic where it can be unit tested and add a test with a long dataset (more than one page) and a short one (one page).
  - Done when: a short CV shows no notice; a long CV shows it and breaks between entries, never inside one.
  - Check: `npm run verify`
- [x] feat: clean in-app PDF preview
  - Do: the preview must not look like an embedded browser PDF viewer. First try the blob URL in an iframe with `#toolbar=0&navpanes=0&scrollbar=0&view=FitH` and no border/background chrome. If that cannot be made clean and consistent, render pages with `pdfjs-dist` onto canvases (plus text and link layers if feasible, otherwise canvases only) with a debounced update while the user types. The preview updates as the form changes without flicker (keep the previous render until the next one is ready) and revokes old blob URLs.
  - Done when: the preview shows only the pages of the CV on a neutral background, updates live, and leaks no blob URLs.
  - Check: `npm run verify`

## feat: professional redesign

- [x] docs: set up the design context with impeccable
  - Do: load the `impeccable` skill and use its teach/document flow non-interactively: derive the answers from docs/SPEC.md (audience: job seekers; tone: professional, strict, useful, no decoration for its own sake; light theme, high legibility, one restrained accent; Latin and Cyrillic). Write `PRODUCT.md` and `DESIGN.md` (tokens, type scale, spacing, components) and keep them in the root or where impeccable puts them. Choose UI font(s) with Cyrillic coverage.
  - Done when: PRODUCT.md and DESIGN.md exist and describe the direction.
- [x] feat: redesign global styles, header and footer
  - Do: use `impeccable` and DESIGN.md: design tokens in `globals.css`, typography, focus states, header and footer, responsive down to 360px, `prefers-reduced-motion`. Update the layout font loading to cover Cyrillic if needed.
  - Done when: header, footer and base styles follow DESIGN.md at desktop and mobile widths.
  - Check: `npm run verify`
- [x] feat: redesign the Classic template
  - Do: fully rework the Classic PDF template with `impeccable`: strict, single-column, ATS-friendly, great typographic hierarchy, fits one page for a typical CV. Keep the same data and the test passing.
  - Done when: a typical CV looks professional on one A4 page and text/links still extract.
  - Check: `npm run verify`
- [x] feat: add the Modern template
  - Do: a new `@react-pdf` template: two-column layout with a sidebar (contacts, links, skills, languages, photo) and a main column (summary, experience, education). Professional and restrained, not colourful. Register it in the selector, share section components with Classic where it removes real duplication.
  - Done when: selectable from the generator, renders on one page for a typical CV, tests pass.
  - Check: `npm run verify`
- [x] feat: add the Minimal template
  - Do: a new `@react-pdf` template: compact, type-led, almost no rules or colour, maximum content per page. Register it in the selector.
  - Done when: selectable from the generator, renders on one page for a typical CV, tests pass.
  - Check: `npm run verify`
- [x] feat: redesign the generator page
  - Do: use `impeccable`. Split the 700-line `generator/page.tsx` into focused section components (personal info, links, skills, experience, education, languages, template picker, preview) without adding abstractions beyond that. Redesign the layout: form on one side, preview on the other (stacked on mobile), clear sections, validation hints, usable add/remove controls, accessible labels and keyboard focus, polished empty states, the one-page notice and download button integrated into the design.
  - Done when: the generator follows DESIGN.md, works on mobile and desktop, behaviour is unchanged.
  - Check: `npm run verify`
- [x] feat: redesign the home page
  - Do: use `impeccable`. Clear value proposition (real text PDF, private, free, no sign-up), a short how-it-works, template previews or a sample, one primary call to action to `/generator`. Professional tone, no filler claims. Update metadata (title, description, `lang`).
  - Done when: the home page follows DESIGN.md and is responsive.
  - Check: `npm run verify`
- [x] chore: final design polish and README
  - Do: run the `impeccable` audit/polish on all pages, fix contrast, focus, spacing and responsive problems; remove dead CSS and unused files (`public/*.svg` from create-next-app, unused dependencies such as `lucide-react` icons not used); write a real `README.md` (what it is, features, stack, getting started, scripts, deployment, links to the community files) and run `npm run format`.
  - Done when: README is complete and no placeholder content remains.
  - Check: `npm run verify`

## chore: GitHub Pages deployment

- [x] chore: static export and GitHub Pages workflow
  - Do: in `next.config.ts` set `output: "export"`, `basePath: "/QuickCV"`, `assetPrefix` if needed, `images.unoptimized: true`; make sure fonts and assets (including `public/fonts`) resolve under the base path (use `process.env.NEXT_PUBLIC_BASE_PATH` or Next's base path helper). Add `.github/workflows/deploy.yml`: trigger on push to `main`; job `check` runs `npm ci`, lint, typecheck, test, build (Node LTS, npm cache); job `deploy` needs `check`, builds the export and publishes with `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages` (permissions `pages: write`, `id-token: write`, `contents: read`; `github-pages` environment; concurrency group). Mention in README that Pages must be set to "GitHub Actions" source.
  - Done when: `npm run build` produces `out/` with an `index.html` and `generator/index.html`, and the workflow is valid YAML.
  - Check: `npm run verify`

## fix: PDF layout bugs in Modern and Minimal

- [x] fix: Modern sidebar overlaps the header text
  - Do: in the Modern template the grey sidebar block overlaps the name/position text in the main column. Find the cause in `src/templates/Modern/ModernDocument.tsx` (absolute positioning, fixed height or width/padding mismatch) and fix it so columns never overlap, also with long names, a photo and a long link list. Add a regression test that renders the document with a long-name dataset and uses the PDF text positions (e.g. via pdfjs `getTextContent`, or whatever the existing tests use) to assert that no main-column text starts inside the sidebar's horizontal range.
  - Done when: sidebar and main text never overlap in the rendered PDF and the test proves it.
  - Check: `npm run verify`
- [x] fix: Minimal text runs past the right page edge
  - Do: in the Minimal template text goes beyond the right edge of the page. Find the cause in `src/templates/Minimal/MinimalDocument.tsx` (missing `flexShrink`/`minWidth: 0`/`flex: 1` on rows, fixed widths, long unbroken URLs or emails) and fix it so all text wraps inside the page margins. Add a regression test with long descriptions and long URLs/emails that asserts every text item's right edge is within page width minus the margin. Also run the same assertion on Classic and Modern.
  - Done when: no text leaves the page margins in any of the three templates.
  - Check: `npm run verify`

## feat: reorder form entries

- [x] feat: move entries up and down in the form lists
  - Do: the user must be able to change the order of entries without deleting them: experiences, educations, languages and links. Add "Move up" / "Move down" buttons with accessible names (e.g. "Move language 2 up") to each entry in the existing Generator section components; disable up on the first and down on the last. One small shared move helper (e.g. `moveItem(list, index, delta)`) with a unit test; no drag-and-drop library. The PDF follows the form order in all templates. Keep the design consistent with DESIGN.md (icons from lucide-react, same button style as remove).
  - Done when: reordering works for all four lists, survives reload (localStorage) and shows in the preview and the PDF.
  - Check: `npm run verify`

## feat: projects

- [x] feat: add projects to CV data and the form
  - Do: new `IProject` (id, name, description, url) in `src/types/`, `projects: IProject[]` in `ICVData` with default `[]` (old saved data without it must still load). New `ProjectsSection` in `src/components/Generator/` built like the other list sections, including the move up/down buttons and the shared move helper, URL validation hint like links, empty-state guidance. Follow DESIGN.md.
  - Done when: projects can be added, edited, removed, reordered and survive a reload.
  - Check: `npm run verify`
- [x] feat: render projects in all three templates
  - Do: add a Projects section to Classic, Modern and Minimal, after experience: name (a `Link` to the URL when set, URL normalised to `https://` if needed) and description; empty section is omitted; entries use `wrap={false}` and the heading stays with its first entry; no layout overflow or overlap (the layout tests added for Modern/Minimal must keep passing). Extend a template test: the project name is extractable and has a link annotation.
  - Done when: projects appear in the preview and PDF of every template and the name is clickable.
  - Check: `npm run verify`

## feat: home page section rhythm

- [x] feat: give every home page section its own space
  - Do: on the home page only the hero has breathing room; the other blocks are glued together. Rework the vertical rhythm with `impeccable` and DESIGN.md tokens: each section gets its own generous, consistent vertical padding, a clear visual separation (surface change, rule or spacing, not decoration), aligned container widths, and a deliberate hierarchy between sections. Start the app, look at the page at 1440px and 390px wide (screenshot with a headless browser or the `run` skill) before and after, and fix what looks cramped. Keep content and behaviour.
  - Done when: every section reads as its own block with comfortable space at desktop and mobile widths.
  - Check: `npm run verify`

## feat: certificates

- [x] feat: add certificates to CV data, form and templates
  - Do: new `ICertificate` (id, name, issuer, year, url) and `certificates: ICertificate[]` (default `[]`, old data still loads); `CertificatesSection` in the form with move up/down like the other lists; a Certificates section in Classic, Modern and Minimal after education (name links to the URL when set; omitted when empty; `wrap={false}` entries). Keep it compact. Tests: extractable text and link annotation in one template.
  - Done when: certificates work end to end in form, preview and all three PDFs.
  - Check: `npm run verify`
