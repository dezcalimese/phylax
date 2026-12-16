# Phylax

Landing page for Phylax: security checks for healthcare AI, before it touches patient data.

Built with Next.js (App Router) and Bun.

## Run locally

```bash
bun install
bun dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, choose **Add New Project** and import the repo. Vercel detects Next.js and Bun (from `bun.lock`) automatically.
3. Deploy.

Or from the repo: `bunx vercel --prod`

## Structure

- `app/page.tsx`: the page content
- `app/globals.css`: styles
- `app/layout.tsx`: fonts (DM Sans, DM Serif Display, JetBrains Mono) and metadata
- `app/icon.svg`: favicon
