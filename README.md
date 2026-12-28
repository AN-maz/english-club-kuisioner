# English Club - Kuisioner

Form pendaftaran English Club dengan animasi idle.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Framer Motion (animasi)
- Lucide React (icons)

## Run Local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
# output: dist/
```

## Deploy (Cloudflare Pages)

```bash
npm run build
npx wrangler pages deploy dist/ --project-name english-club
```

Lalu add custom domain di Cloudflare dashboard.
