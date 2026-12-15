---
name: QuickCV
description: A strict, quiet, light interface for building a recruiter-ready CV; one ink-blue accent on near-white paper.
colors:
  paper: "#f7f7f5"
  surface: "#ffffff"
  ink: "#16181d"
  ink-muted: "#4b5059"
  ink-faint: "#6b7078"
  rule: "#d9dbdf"
  rule-strong: "#b4b8bf"
  accent: "#1f3f8f"
  accent-deep: "#172f6e"
  accent-wash: "#e9eef9"
  danger: "#b3261e"
  success: "#1e6b3a"
typography:
  display:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.3
  caption:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    height: "44px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
    height: "44px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: QuickCV

## Overview

**Creative North Star: "The Clean Desk"**

QuickCV is a desk with one sheet of paper on it. The page being built is the subject; the interface is the lamp and the ruler beside it. The whole system is light, flat and ruled: near-white paper, dark ink, hairline rules, and a single ink-blue accent that marks the one thing to do next.

Density is moderate and consistent. Forms are the main work surface, so labels are always visible, fields are generous, and sections are separated by rules and spacing rather than boxes, shadows or colour. Hierarchy comes from type size, weight and space.

The previous first draft (violet-to-purple gradients, pink accent, heavy shadows) is the anti-reference: nothing decorative, nothing that competes with the CV preview.

**Key Characteristics:**

- Light theme only; high contrast, AA minimum everywhere.
- One accent, used on primary actions, links, focus rings and the active state.
- Flat by default; hairline rules instead of shadows.
- One type family, IBM Plex Sans, covering Latin and Cyrillic.
- The preview sheet is the only element allowed a shadow.

## Colors

A restrained palette: tinted-neutral paper and ink plus one deep ink-blue accent.

### Primary

- **Ink Blue** (#1f3f8f): primary buttons, links, focus ring, selected template, active step. Contrast on white 9.6:1. Hover/pressed is **Deep Ink Blue** (#172f6e). **Blue Wash** (#e9eef9) is the selected or hovered row background.

### Neutral

- **Paper** (#f7f7f5): page background, slightly warm so white surfaces read as sheets.
- **Surface White** (#ffffff): cards, fields, preview sheet.
- **Ink** (#16181d): body and headings (contrast 17:1 on paper).
- **Muted Ink** (#4b5059): secondary text, helper text (7.6:1 on paper).
- **Faint Ink** (#6b7078): placeholders and captions only, never essential text (4.8:1 on white).
- **Rule** (#d9dbdf) and **Strong Rule** (#b4b8bf): dividers and field borders; field borders use Strong Rule to meet 3:1 non-text contrast.

### Status

- **Signal Red** (#b3261e): validation errors, destructive remove. **Signal Green** (#1e6b3a): confirmation. Status colours always pair with text or an icon, never colour alone. The one-page advisory uses Muted Ink on Blue Wash, not an alarm colour: it is advice, not an error.

### Named Rules

**The One Voice Rule.** Ink Blue covers at most 10% of any screen. If two things are blue and competing, one of them is wrong.
**The No Gradient Rule.** No gradients, no glow, no tinted shadows.

## Typography

**Display / Body / Label Font:** IBM Plex Sans (fallback `system-ui, sans-serif`), loaded with `next/font/google` using the `latin` and `cyrillic` subsets, weights 400, 500, 600. Self-hosted by Next at build time, so there are no CDN requests at runtime.

**Character:** Engineered, neutral, slightly technical, with true Cyrillic letterforms rather than borrowed Latin ones. Numerals are clear in phone numbers and dates.

### Hierarchy

- **Display** (600, clamp(2rem to 3rem), 1.1, -0.02em): home page headline only.
- **Headline** (600, 1.5rem, 1.25): page and major section titles.
- **Title** (600, 1.125rem, 1.35): form section headings, card titles.
- **Body** (400, 1rem, 1.55): all running text and field values; max line length 65ch.
- **Label** (500, 0.875rem, 1.3): field labels, buttons, navigation.
- **Caption** (400, 0.8125rem, 1.4): helper text, hints, footer.

### Named Rules

**The Sentence Case Rule.** No uppercase transforms and no letter-spacing on small text; uppercase hurts Cyrillic legibility.
**The Two Weights Rule.** Regular for reading, semibold for structure; medium only for labels. No bold body text and no italics for emphasis.

## Layout

A 4px base grid with the scale 4, 8, 16, 24, 40, 64. Content container is 1120px max with 24px side padding (16px below 480px); text-only pages cap at 65ch. The generator is two columns at 960px and up: form on the left (about 520px, scrolls), sticky preview on the right. Below 960px it stacks, form first, with a clear link to the preview. Everything works down to 360px with no horizontal scroll. Vertical rhythm: 40px between form sections, 16px between fields, 8px between a label and its field. Sections are separated by a Rule line, not nested boxes.

## Elevation & Depth

Flat. Depth comes from the Paper/Surface White step and hairline rules. The single exception is the preview sheet, which carries one soft shadow (`0 1px 2px rgba(22, 24, 29, 0.08), 0 8px 24px rgba(22, 24, 29, 0.08)`) so it reads as paper on a desk. Sticky header gets a bottom Rule line only.

### Named Rules

**The Flat-By-Default Rule.** No shadows on cards, buttons or inputs, at rest or on hover.

## Shapes

Small, honest corners: 4px on fields and chips, 6px on buttons and cards. No pills, no circles except the photo avatar. Borders are 1px; the focus ring is 2px Ink Blue with a 2px offset. No decorative borders or side-stripe accents.

## Components

### Buttons

- **Shape:** 6px radius, 44px min height, 10px 18px padding, Label type.
- **Primary:** Ink Blue fill, white text; one per view (Download, Create). Hover Deep Ink Blue. Disabled drops to Rule fill with Faint Ink text.
- **Secondary:** Surface White, 1px Strong Rule border, Ink text; hover Blue Wash background. Used for Add, template switching and other actions.
- **Quiet / destructive:** text-only, Ink Blue or Signal Red, for Remove and inline actions; still 44px hit area.
- **Focus:** 2px Ink Blue ring, 2px offset, on `:focus-visible` only. Transition 120ms on colour only.

### Inputs / Fields

- **Style:** Surface White, 1px Strong Rule border, 4px radius, 44px height (textarea min 96px). The label sits above in Label type and is always visible; placeholders are examples only.
- **Focus:** border becomes Ink Blue plus the 2px ring.
- **Error:** border and message in Signal Red, message under the field with an icon; `aria-describedby` links them.

### Cards / Containers

Used sparingly for repeatable entries (a job, a school). Surface White, 1px Rule border, 6px radius, 24px padding, no shadow. Never nest cards.

### Template picker

Three options as a radio group of equal tiles with a small thumbnail and name. Selected: 2px Ink Blue border and Blue Wash fill, plus a text "Selected" cue for non-colour signalling.

### Navigation

Header: wordmark "QuickCV" in Title weight on the left, one or two text links and the primary action on the right; Paper background with a bottom Rule. Current page marked with Ink Blue text and an underline. On mobile the links collapse to the wordmark plus one action; no hamburger needed for two pages.

### Notice (one-page advisory)

Blue Wash background, 1px Rule border, 6px radius, Caption type, placed directly under the preview. Informational, not an alert.

### Motion

Only state transitions (colour, border) at 120 to 160ms with ease-out. No entrance animation, no parallax. All motion is removed under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:

- **Do** use Ink Blue only for the primary action, links, focus and selection.
- **Do** keep labels visible above every field and tie errors to fields.
- **Do** test every screen with long Cyrillic strings and at 360px width.
- **Do** keep copy plain: "Download PDF", "Add experience", "Your data stays in this browser."
- **Do** meet 4.5:1 for text and 3:1 for field borders and focus rings.

### Don't:

- **Don't** use gradients, glows, glassmorphism, coloured shadows or decorative illustration.
- **Don't** add a second accent colour or a dark theme in this round.
- **Don't** use uppercase or letter-spaced labels; they degrade Cyrillic.
- **Don't** use cards inside cards, or side-stripe borders as accents.
- **Don't** claim anything the product does not do (no user counts, ratings or testimonials).
