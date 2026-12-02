# Code Basics for Designers – training project

Training project for **Bosch Digital Bulgaria** · {dev} blondie;

The design is in Figma: [BDB: Code basics for designers](https://www.figma.com/design/Z42LAx4f1G3V1u0ovk9GCt/Bosch-Digital-Bulgaria)
All content is dummy content for a fictional brand (Pulseboard).

## How to open it

1. Download the project: green **Code** button → **Download ZIP** (or clone it).
2. Open the `training-project` folder in VS Code.
3. Start **Live Server** (or Live Preview) on the page you work on.
4. Keep Figma open next to it.

## Day 1 – How developers think and work

`day-1/` is the starting point: header, hero and footer are ready. We build the rest together.
If you get lost, open the checkpoint for that step and continue from there:

-   `checkpoints/01-features-html/` – Features section: HTML only
-   `checkpoints/02-features-css/` – Features styled with the tokens, cards in a grid
-   `checkpoints/03-responsive/` – tablet and mobile with media queries

In every folder:

-   `css/tokens.css` – colors, spacing, radius and text styles from Figma. **Read it, don't change it.**
-   `css/base.css` – a small reset · `css/buttons.css` – buttons · `css/styles.css` – the page styles
-   `assets/` – images and icons exported from Figma
-   `extras/cta-legacy.css` – CSS written "by eye" (hard-coded values instead of tokens)

## Day 2 – AI-generated code, GitHub and AI in practice

Tasks: **`day-2/TASKS.md`**

-   `day-2/start/` – yesterday's page + the Pricing page we build with Copilot
-   `day-2/ai-faq-bad.html` – AI output for "What did the AI miss?"
-   `day-2/faq-react/` and `day-2/faq-angular/` – the FAQ item in React and Angular, for reading in four zones
-   `.github/copilot-instructions.md` – rules Copilot follows in this project

**The four zones:** structure · styles · data · state
