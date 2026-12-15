# Product

<!-- impeccable:product-schema 1 -->

<!-- Written non-interactively: no one could answer the interview, so facts are derived from docs/SPEC.md and the repository. -->

## Platform

web

## Users

Job seekers who need a clean CV quickly, often in a hurry before an application deadline. They write in Latin or Cyrillic (Ukrainian, Russian, English). They are not designers; they want a result a recruiter will read, not a design tool.

## Product Purpose

QuickCV is a browser-only CV builder. The user fills in a form and downloads a real A4 text PDF (selectable text, clickable email, phone and links). Success: a good one-page CV, an accurate preview, and a download in a few minutes, with no sign-up.

## Positioning

The PDF is real text and real links, not a screenshot, and all data stays in the browser (`localStorage`). No backend, no accounts, no analytics. Free.

## Operating Context

- Static Next.js export on GitHub Pages under `/QuickCV`.
- Three templates (Classic, Modern, Minimal) render through the same data; the preview is the exact PDF.
- The UI is English; CV content may be Latin or Cyrillic, so every font must cover both.
- A CV longer than one page gets advice only ("Recruiters recommend keeping a CV to one page."); the PDF is still produced.

## Capabilities and Constraints

- Form sections: personal info, links, hard and soft skills, experience (with "current"), education, languages with level, optional photo.
- Out of scope: backend, accounts, cloud sync, JSON import/export, analytics, custom sections, template customisation, Letter format, UI translation.
- Not decided: logo or brand mark (none exists).

## Brand Commitments

Name: QuickCV. Tone: professional, strict, useful; no decoration for its own sake. Light theme, high legibility, one restrained accent colour.

## Evidence on Hand

No testimonials, user counts or benchmarks exist; do not invent them. Home page claims must be limited to what the product demonstrably does (real text PDF, private, free, no sign-up).

## Product Principles

1. The CV is the product; the interface stays quiet and serves it.
2. Honest and private by construction: say what happens to the data, claim nothing more.
3. Recruiter-friendly output over showy UI.
4. Latin and Cyrillic are equal citizens in every font and layout decision.
5. Every control is usable by keyboard and readable at 360px.

## Accessibility & Inclusion

Target WCAG 2.2 AA: text contrast at least 4.5:1, visible focus on every interactive element, labelled form fields, `prefers-reduced-motion` respected, touch targets at least 44px on mobile.
