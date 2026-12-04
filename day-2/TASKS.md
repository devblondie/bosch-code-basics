# Day 2 – Hands-on with GitHub Copilot

You work in **`day-2/start/`**. It is yesterday's Home page plus an almost empty **Pricing page** (`pricing.html`).
Keep Figma open next to VS Code: **Pricing** and **Pricing – Yearly** frames, **Components → FAQ item** and **Billing toggle**.

## Before you start (5 min)

1. Open the `training-project` folder in VS Code and start **Live Server** (or Live Preview) on `day-2/start/pricing.html`.
   The pricing task reads a JSON file – that only works through Live Server, not by double-clicking the file.
2. **Source Control → Initialize Repository**, then commit everything with the message `start`.
   Now every step you like can be saved – and every step you don't like can be undone.
3. Open the Copilot chat and ask (Ask mode): `Explain in 3 sentences what day-2/start/pricing.html contains.`
   If you get an answer, Copilot works. If not – raise your hand.

## If something goes wrong

- **Copilot answers "Sorry, I can't assist with that"** – open a new chat (+), attach the file by typing `#` and choosing it, or switch the model in the model picker.
- **Copilot doesn't seem to know the project** – make sure you opened the whole `training-project` folder (not `day-2` or `start`), and that VS Code is up to date.
- **"Move to a New Worktree?"** – click **Skip**. We work directly in our folder.
- **"Open Browser Page?"** – click **Allow**. The agent opens the page to test its own work.
- **The pricing cards don't show up** – open the page with **Live Server**, not by double-clicking the file.
- **Tip:** Copilot doesn't see Figma. Attach a screenshot of the component: **⌘⇧4** (Mac) or **Win+Shift+S** (Windows), then paste it in the chat with your prompt.

## The loop – for every task

1. **Strong prompt** – where, what, how it should behave, which rules (see the examples below).
2. **Check in the browser** – mouse, keyboard (Tab, Enter, Space), mobile size in DevTools.
3. **Read the four zones** – structure · styles · data · state.
4. **What did the AI miss?** – tokens, states, accessibility, the design.
5. **One small fix prompt** – one thing at a time.
6. **Commit** – when it works.

Use **Agent** mode for changes. Review every change and click **Keep** or **Undo**.

---

## Task 1 – What did the AI miss? (15 min, no Copilot)

Open `day-2/ai-faq-bad.html` in the browser and in VS Code. Compare it with **Components → FAQ item** in Figma.

Find at least **6 problems** and sort them into the four zones:

| Structure | Styles | Data | State |
|---|---|---|---|
| | | | |

Hints: Can you open it with the keyboard? Do the numbers match the tokens? Where is the Open / Closed state? What does a screen reader hear?

---

## Task 2 – FAQ accordion (25 min)

**Figma:** Pricing → FAQ · Components → FAQ item (Closed / Open) · read the annotation on the FAQ item.

Example prompt:

```
In day-2/start/pricing.html and day-2/start/css/pricing.css, build the FAQ section
described in the "FAQ SECTION" comment.

Design (Figma → Pricing → FAQ): light violet section with rounded corners, title and text on the
left, the 4 questions on the right as white cards. On mobile everything stacks in one column.

Behaviour: each question is a <button> with aria-expanded and aria-controls pointing to its answer.
Click, Enter and Space open and close it. Several items can be open at once.
The first item is open by default. The icon is + when closed and – when open.

Use only the tokens from tokens.css. Small vanilla JavaScript in js/faq.js, no libraries.
Show me the changes per file.
```

**Done when:**

- [ ] It opens and closes with the mouse **and** the keyboard
- [ ] It matches the Closed / Open variants in Figma
- [ ] No hard-coded colors or spacing – only `var(--…)`
- [ ] You can point to the **state** in the code (what remembers “open”?)

---

## Task 3 – Monthly / Yearly pricing (30 min)

**Figma:** Pricing and Pricing – Yearly · Components → Pricing card and Billing toggle · read the annotation on the Billing toggle.

Example prompt:

```
In day-2/start/pricing.html, day-2/start/css/pricing.css and a new js/pricing.js,
build the pricing section described in the "PRICING SECTION" comment.

Data: render the three cards from day-2/start/pricing-data.json – don't write the plans by hand.
Each card: name, subtitle, list of features with a check icon, price, billing text, "Get started" button.
The plan with "highlighted": true has a blue border and a light gradient background.

Billing toggle: two buttons "Monthly" and "Yearly" with aria-pressed. Monthly is the default.
Switching updates the prices and billing texts of all cards without reloading the page.

Use only the tokens from tokens.css. On mobile the cards stack. Vanilla JavaScript, no libraries.
Show me the changes per file.
```

**Done when:**

- [ ] One set of cards, prices come from `pricing-data.json`
- [ ] The toggle switches **all** cards
- [ ] You can show **data** vs **state** in the code (where are the prices, what remembers “yearly”?)

---

## Bonus – Mobile menu

The ☰ button in the header is already there, but it does nothing. Write a prompt that makes it open and close the menu on small screens
(Figma: Navbar, Device = Mobile). Don't forget `aria-expanded` and the Esc key.

---

## Extra tasks – if you have time

### Extra 1 – Edge cases in pricing (15 min)

**Figma:** Edge cases → 3. Pricing data

```
Add two plans to day-2/start/pricing-data.json, based on Figma → Edge cases → 3. Pricing data:
"Enterprise Plus" (subtitle "For large organisations", price $12,999, billing "Billed yearly, excl. VAT")
and "Custom" (subtitle "Tailored to your team", price "On request", button "Contact sales").
Don't change the JavaScript unless it's needed for the different button text.
Then tell me what breaks in the layout with 5 cards.
```

**Look for:** How do 5 cards fit in 3 columns? Does $12,999 fit on one line? Are the cards the same height and the buttons aligned? Did the code need a change for "Contact sales"?

### Extra 2 – Dark mode (15 min)

**Figma:** Home – Mobile (Dark) · the dark values are already in `tokens.css`

```
Add a theme toggle button to the header in day-2/start/index.html and pricing.html.
It switches data-theme="dark" on the <html> element, using the dark values that already exist
in tokens.css. Use a <button> with aria-pressed and a clear label.
Start with the user's system setting (prefers-color-scheme) and remember the choice.
Put the JavaScript in js/theme.js. Don't change tokens.css.
```

**Look for:** Does everything change color? Whatever stays light is hard-coded. How do the logo, the dashboard image and the gradients look? Is the choice remembered after a reload?

### Extra 3 – Form states (15 min)

**Figma:** Edge cases → 4. Form states · Components → Input (Default / Focus / Error)

```
Add validation to the newsletter form in the footer of day-2/start/index.html.
Show the error state from Figma (Components → Input, variant Error) when the email is invalid:
a red border with --color-red and an error message under the field.
Show the error on submit, not while typing, and hide it when the email becomes valid.
Use aria-invalid and aria-describedby. Put the JavaScript in js/newsletter.js.
```

**Look for:** When does the error appear? Does a screen reader read the message (`aria-invalid`, `aria-describedby`)? What happens after a successful Subscribe – and who should have decided that?
