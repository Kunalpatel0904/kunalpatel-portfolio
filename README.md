# Kunal Patel — Portfolio

**Live Site:** https://kunalpatel-portfolio.pages.dev/

Personal portfolio built with **React**, **Vite**, and **Framer Motion** featuring a dark indigo theme (`#0b0c10` / `#7b6dff`), interactive mouse-parallax background aura and floating particles, draggable 3D project showcase ribbon, case study modals, career timeline, filterable credentials, printable Resume modal, and an integrated Ask AI assistant.

## Tech Stack

- **Frontend:** React 18, Vite 6, Framer Motion, Lucide Icons
- **Hosting:** Cloudflare Pages (`https://kunalpatel-portfolio.pages.dev/`)

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Build & Deploy (Cloudflare Pages)

```bash
npm run build
npx --yes wrangler pages deploy dist --project-name=kunalpatel-portfolio --branch=main --commit-dirty=true
```
