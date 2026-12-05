# Kingsford Amekudzi — Portfolio

Personal portfolio built with Next.js, Tailwind CSS and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

## Projects

Projects live in `components/projects/projects.tsx`. Each entry can have a live
link, a GitHub link and an optional screenshot (`image`, placed in
`public/projects/`). Without a screenshot, a cover is generated from the
project's accent colour.

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to the deployed URL so metadata, the sitemap and
social previews use the right domain.
