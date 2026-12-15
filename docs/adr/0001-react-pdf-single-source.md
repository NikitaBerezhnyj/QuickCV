# The CV is rendered once, with @react-pdf/renderer, for both preview and download

The old export drew the HTML with html2canvas into an image PDF, so text could not be selected and links did not work. We build the PDF document with `@react-pdf/renderer` in the browser and show that same document as the preview.

Alternatives rejected: browser print-to-PDF (output depends on the browser, user must pick options) and server-side Puppeteer (needs a server and sends private data off the device; the site is a static GitHub Pages deployment).

Consequence: each template is written once as PDF components, not as HTML plus a PDF twin. HTML/CSS templates and `html2canvas`/`jspdf` are removed. Layout is limited to what react-pdf supports.
