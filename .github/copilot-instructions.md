# Instructions for GitHub Copilot in this project

This is a training project for UX designers. Keep code simple and readable.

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
