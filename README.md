# dark-melord.com — Nikita Stashulenok CV

Personal resume & engineering profile built with **Next.js (App Router, static export)**, **TypeScript**, and **Tailwind CSS**, deployed automatically to **GitHub Pages** at `https://dark-melord.com`.

## Features

- Bilingual **EN / RU** switcher (`localStorage` persisted)
- **Dark / Light** theme toggle without initial flash
- Dedicated `@media print` stylesheet for clean **Save as PDF** export
- Interactive skill category filtering & one-click email copy
- Automatic GitHub Pages deployment via `.github/workflows/deploy.yml`
- Custom domain `dark-melord.com` configured via `public/CNAME`

## Editing CV Content

All resume data (profile links, Resliv & EtaCarSystems experience, skills, projects, education) lives in a single file:

- `src/data/resume.ts`

## Local Development

```bash
npm install
npm run dev
```

Build static export (outputs to `out/`):

```bash
npm run build
```
