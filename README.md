# Haseeb Maqsood Portfolio

This is a standalone Next.js App Router application. It uses React, TypeScript, Tailwind CSS, Lenis, and Nodemailer. The previous HTML project can stay in its own folder.

## Local development

Use Node.js 22.16 or newer. In this directory run

```sh
npm ci
npm run dev
```

Open [the development site](http://localhost:3001). The development port is 3001 so the original server can run on 3000. Stop any existing preview on 3001 first.

## Production

```sh
npm test
npm run typecheck
npm run build
npm start
```

The production server defaults to port 3000 and honors PORT. To preview on another port use `npm start -- -p 3001`. Use Node hosting with outbound SMTP support. The form and filtered work page require the server.

## Email

The server reads GMAIL_USER and GMAIL_APP_PASSWORD from private environment variables. On this computer the existing settings at `~/.config/haseeb-portfolio/.env` are used if neither variable is set. For a separate setup copy .env.example to .env.local, fill in both values, and restart the server. On a hosting provider set both variables privately in the project settings. Keep credentials out of public assets and client code.

The contact API uses Gmail SMTP on port 465 and returns success only after SMTP acceptance. The test suite mocks SMTP. A local limit of five attempts per ten minutes is applied per process. On Vercel the limit uses the forwarded client IP. For other hosts behind a trusted reverse proxy that overwrites X-Forwarded-For, set TRUST_PROXY=1 to use the forwarded address. Configure rate limiting at the edge for multiple instances.

## Where to edit

- `app/` contains the pages, metadata and the contact POST route.
- `lib/projects.ts` provides 13 portfolio case studies and two Python projects for `/works/[slug]`.
- `components/catalogue.tsx` contains the grid, index, filter tags and previews. The home page displays five cards from `components/featured-work.tsx`.
- `components/writing/` contains the articles listed in `app/writing/[slug]/page.tsx`.
- `components/header.tsx` and `components/site-page.tsx` provide the shared navigation and footers.
- `styles/` contains the original theme and the Tailwind entry point for the sticky work stack.
- `public/assets/` contains the original images, videos, fonts and CV.
- `next.config.mjs` redirects the old HTML links, including case studies and articles.
