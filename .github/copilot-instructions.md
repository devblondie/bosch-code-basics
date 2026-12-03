# Instructions for GitHub Copilot in this project

This is a training project for UX designers. Keep code simple and readable.

## About this project
- A static website for a fictional brand, **Pulseboard**. Design: Figma file "Code Basics for Designers – Pulseboard".
- Languages: **HTML, CSS and vanilla JavaScript only**. No framework, no build step, no npm.
- Pages are opened with Live Server (needed for anything that loads a JSON file).

## Folders
- `day-1/` – the starting page: header, hero and footer.
- `checkpoints/01-…`, `02-…`, `03-…` – the same page after each step of Day 1. Every folder is a complete, standalone copy.
- `day-2/start/` – where we work on Day 2: `index.html` (Home) and `pricing.html` (Pricing + FAQ).
- `day-2/faq-react/`, `day-2/faq-angular/` – reading examples only, they are not run.
- When asked to change something, work only inside the folder that is mentioned (usually `day-2/start/`).

## CSS files (in every folder)
- `css/tokens.css` – design tokens from Figma. Read it, never change it.
- `css/base.css` – reset and helpers like `.visually-hidden`. Don't change it.
- `css/buttons.css` – `.btn` with the variants `.btn.dark` and `.btn.light`. Reuse these for buttons and button-like links.
- `css/styles.css` – the Home page styles. `css/pricing.css` – the Pricing page styles.

## Code style
- Every section follows the same pattern:
  `<section class="home-features"> <div class="max-w-container"> <div class="content-wrap"> … </div> </div> </section>`
- Class names: lowercase with hyphens, named after the content (`.home-hero`, `.feature-card`, `.menu-column-title`).
- CSS uses native nesting with `&`, grouped per section: `.home-features { .title { … } }`.
- Comments mark each section in HTML (`<!-- Features section -->`) and CSS (`/* Home features section */`).
- 4 spaces indentation (Prettier).

## Design tokens
- Use only the CSS variables from `css/tokens.css` (the same file in every folder) for colors, spacing, radius and typography.
- Never write hex colors, px spacing or font sizes directly in components.
- Text styles: use `font: var(--text-…)`, for example `font: var(--text-desktop-h4)`.

## HTML
- Use semantic HTML: `<button>` for actions, `<a>` for links, headings in a logical order.
- Every interactive element must work with the keyboard.
- Add `aria-expanded` to buttons that open or close content.
- Images need meaningful `alt` text, or `alt=""` if they are decorative.

## States
- Every interactive element needs `:hover`, `:focus-visible` and, where relevant, a disabled style.
- Respect `prefers-reduced-motion` for any animation.

## Responsive
- Desktop first: the default styles are for desktop, then `@media (max-width: 1023px)` for tablet and `@media (max-width: 767px)` for mobile – the same breakpoints as in `styles.css`.

## JavaScript
- Vanilla JavaScript in separate files in a `js/` folder, loaded with `<script src="…" defer>`.
- Keep data (like prices) in JSON or in one object – don't repeat it in the HTML.
- Name the state clearly, for example `isOpen` or `billing = "monthly"`.

## How to answer
- Make small, focused changes. Don't rewrite files you weren't asked to change.
- Show the changes per file and explain each one in one sentence.
- No external libraries unless asked.
