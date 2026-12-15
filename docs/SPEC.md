# QuickCV

## Goal

A fast, private CV builder for people applying for jobs. The user fills in a form and gets a real A4 PDF (selectable text, clickable links), not a screenshot. This round: finish the core generator and redesign the whole app. "Finished" = the user can build a good one-page CV in Latin or Cyrillic, see an accurate preview, download a text PDF, and the site is deployed from `main` to GitHub Pages by CI.

## Features

- Form (saved to `localStorage`, restored on reload): personal info (name, position, email, phone, location, summary), links (label + URL, add/remove), hard and soft skills, work experiences (with "current"), educations, languages with level, optional photo with a show/hide toggle. Old saved data without `links` must still load.
- Projects: the user's own projects (name, description, optional URL). The project name is the clickable link when a URL is set. Certificates (name, issuer, year, optional URL) are a separate, optional block that the user may drop.
- Reordering: experiences, educations, languages, links, projects (and certificates) can be moved up and down in the form; the PDF follows that order.
- Templates: Classic, Modern, Minimal. All three are fully redesigned, professional and strict, and render through the same data.
- Preview: the exact PDF document shown on the page without the browser PDF viewer chrome (toolbar, side panel), so it feels like part of the app. If an iframe cannot be cleaned up enough, render pages with pdf.js instead.
- Download: A4 PDF, file name from the user's name (`Ivan_Petrenko_CV.pdf`, fallback `CV.pdf`). Text is selectable; email is `mailto:`, phone is `tel:`, links are real URLs (add `https://` if missing).
- One-page fit: if the CV exceeds one page, show a notice such as "Recruiters recommend keeping a CV to one page." It is advice only; the PDF is still produced. When it spills over, page breaks are logical: an experience, education or language entry is never split, a section heading is never left alone at the bottom.
- Cyrillic and Latin both render correctly (embedded fonts, no CDN requests).
- Home page explaining the product and leading to the generator.
- CI/CD: on push to `main`, run lint, typecheck, test and build; if all pass, deploy the static export to GitHub Pages (repo `NikitaBerezhnyj/QuickCV`, so the site lives under `/QuickCV`).

## Out of scope

- Backend, accounts, cloud sync, JSON import/export, analytics.
- Custom sections; template customisation (accent colour, font size); Letter format; UI translation (UI stays English).
- Server-side PDF generation.

## Technical decisions

- Next.js 16 (App Router), React 19, TypeScript, CSS modules. Static export (`output: "export"`, `basePath: "/QuickCV"`, unoptimized images) for GitHub Pages.
- `@react-pdf/renderer` for the PDF and the preview, see docs/adr/0001-react-pdf-single-source.md.
- vitest for one PDF test: it generates a PDF from sample data and asserts extractable text and link annotations, plus the page-count logic. This is the only test infrastructure wanted.
- Lint, typecheck, test and build must pass; `npm run format` is run but is not a check.
- Design direction: professional, strict, useful; recruiter-friendly CVs matter more than showy UI. Made with the impeccable skill, which writes PRODUCT.md and DESIGN.md.

## Current state

Works: form with localStorage, 3 HTML templates, home page, header/footer; lint and build pass. Broken: PDF is an image made with html2canvas + jsPDF (no text, no links); no links field; no tests, typecheck script or CI; UI is a first draft; README is a placeholder; `generator/page.tsx` is a 700-line single component.
