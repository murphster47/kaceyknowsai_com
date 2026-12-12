# kaceyknows.ai

Portfolio of AI builds by Kacey Murphy. Plain static HTML/CSS/JS, no build step. Deploys to Vercel as-is (`cleanUrls` serves `/work/mawobe` from `work/mawobe.html`).

## Add a project

1. Add an entry to `projects.js`. The card shows up on the home page automatically.
2. Optional: make a case study page by copying `work/mawobe.html` to `work/<slug>.html`, and point `href` at `/work/<slug>`.
3. Put any logo or screenshots in `assets/`.

Placeholder "next build" cards fill the grid until there are real entries to replace them.

## Run locally

```bash
npx serve .
```
