# QuickCV

Browser-only CV builder. Fill in a form, preview the result, and download a real A4 text PDF with selectable text and clickable links. Nothing leaves your device: there is no backend, no account and no analytics.

## Features

- Personal info, links, hard and soft skills, work experience (with "current"), education, languages with levels, and an optional photo.
- Three templates: Classic, Modern and Minimal, all rendered from the same data.
- Accurate live preview of the exact PDF.
- Download as `Name_Surname_CV.pdf`; email is `mailto:`, phone is `tel:`, links are real URLs.
- One-page advice notice; entries and section headings are never split across pages.
- Latin and Cyrillic text, with fonts embedded in the PDF.
- Data is saved in `localStorage` and restored on reload.

## Stack

- Next.js 16 (App Router, static export), React 19, TypeScript, CSS modules
- `@react-pdf/renderer` for the PDF and `pdfjs-dist` for the preview
- Vitest for the PDF tests

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command             | Purpose                         |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the development server    |
| `npm run build`     | Production build                |
| `npm run lint`      | ESLint                          |
| `npm run typecheck` | TypeScript check                |
| `npm test`          | Vitest                          |
| `npm run verify`    | Lint, typecheck, test and build |
| `npm run format`    | Prettier                        |

## Deployment

The site is a static export hosted on GitHub Pages under `/QuickCV`. Pushes to `main` run the checks and deploy via `.github/workflows/deploy.yml`. In the repository settings, set Pages → Source to "GitHub Actions".

## Project docs

- [Product context](PRODUCT.md) and [design system](DESIGN.md)
- [Specification](docs/SPEC.md) and [glossary](docs/GLOSSARY.md)

## License and community

- [License](LICENSE)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
