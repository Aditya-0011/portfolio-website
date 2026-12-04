# Portfolio Website

The public portfolio frontend for the platform.

[![React Version](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

## Overview

The portfolio website acts as the public-facing presentation layer for the platform. It interfaces securely with the `gateway` API via a long-lived API key to fetch dynamic profiles, experiences, projects, and technologies from the headless CMS (`manager` service).

## Architecture

This section explains the technologies and physical layout of the portfolio website.

- **Framework**: Built with React 19 and Next.js 16 (App Router)
- **Package manager**: Managed and executed using `bun`
- **Styling**: Styled with Tailwind CSS v4 and `lucide-react` icons, with Inter loaded through `next/font` using `display: optional`
- **State**: Uses Next.js Server Components and aggressive server-side caching for data fetching. Uses `@formisch/react` with Valibot and the `actions/message.ts` server action for the contact form.
- **Routing**: Server-side and client-side navigation handled natively by Next.js App Router

### Project structure

- `app/`: Next.js App Router pages, layouts, and global styles
- `actions/`: Server actions (`message.ts` handles the contact form)
- `components/`: Reusable React components for UI elements
- `app/api/chat/`: The streaming chatbot route, with its instructions and limits in `lib/chat.ts`
- `data/`: Server-side data fetching and integration logic
- `lib/`: Utility functions and Valibot schemas
- `public/`: Static assets
- `tests/`: Unit tests, run with `bun test`

## Features

This section outlines the capabilities of the portfolio website.

- **Performance**: Built on Next.js 16 with React Compiler and view transitions enabled.
- **Design**: Fully responsive, mobile-first design using Tailwind CSS.
- **Installable app**: Supports Progressive Web App (PWA) standards for native-like installation.
- **Type-safe validation**: Server API responses and contact forms validate strictly using `valibot`.
- **AI chatbot**: Streams answers about Aditya using the AI SDK and Vercel AI Gateway. The model is picked in Manager, questions are rate limited through the gateway, and chats are not saved.
- **Agent-friendly**: Every page is available as markdown through `Accept: text/markdown`, with `llms.txt` and `llms-full.txt` for AI agents.
- **Technology section**: Technologies set to **Shown** in Manager are grouped by category in this order: Language, Frontend, Backend, Data & Messaging, APIs & Protocols, Cloud & Hosting, DevOps & Tooling and Other. **Academic** ones appear only in a last Academics card, and **Hidden** ones stay out of the section but still show on project and experience cards. The Markdown version of `/` follows the same rules. An unknown category counts as Other, and a missing visibility is derived from the old categories (Academics becomes Academic, None becomes Hidden). The list is cached with the `default` cache profile (revalidated every 15 minutes, in the background on the next visit), so a change in Manager can take a little longer than that to show, or shows at once after a redeploy. The Markdown responses are also cached by the CDN for up to a day.
- **Search Engine Optimization**: Optimized for search engines with server-side rendering and automatic metadata.

## Platform routing

The portfolio maps to the public-facing routes:

- `/`: The home page featuring the profile, work timeline, and core technologies
- `/projects`: The full list of applications and services
- `/contact`: A secure contact form protected by Cloudflare Turnstile
- `/chat`: An AI chatbot that answers questions about Aditya. It uses the AI SDK and Vercel AI Gateway, the model is chosen in Manager, and chats are not saved
- `/architecture`: The platform architecture write-up, fetched from `ARCHITECTURE_URL`
- `/privacy`: The privacy policy

## Getting started

This section explains how to run the portfolio website locally.

### Prerequisites

- [Bun](https://bun.sh/) to manage dependencies and run scripts

### Configuration

Set these variables in your `.env` file (see `.env.sample`):

| Variable                         | Description                                                   | Required |
| :------------------------------- | :------------------------------------------------------------ | :------: |
| `SITE_URL`                       | Public origin of this site, `https://` with no trailing slash | **Yes**  |
| `MANAGER_BACKEND_URL`            | Base URL of the API Gateway / manager service                 | **Yes**  |
| `API_KEY`                        | Long-lived API key to authenticate with the API Gateway       | **Yes**  |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile public key                               | **Yes**  |
| `TURNSTILE_SECRET_KEY`           | Cloudflare Turnstile secret key                               | **Yes**  |
| `MAIL_HOST`                      | SMTP server host                                              | **Yes**  |
| `MAIL_USER`                      | SMTP server user                                              | **Yes**  |
| `MAIL_PASS`                      | SMTP server password                                          | **Yes**  |
| `MAIL_FROM`                      | Email address to send contact form submissions from           | **Yes**  |
| `MAIL_TO`                        | Email address to receive contact form submissions             | **Yes**  |
| `ARCHITECTURE_URL`               | URL to fetch the dynamic architecture README                  | **Yes**  |
| `AI_GATEWAY_API_KEY`             | Only for local chat development; Vercel authenticates itself  |    No    |
| `NEXT_PUBLIC_CLARITY_KEY`        | Microsoft Clarity analytics ID                                | **Yes**  |
| `G_TAG`                          | Google Analytics tag ID                                       |    No    |

Vercel also sets `VERCEL_ENV`. When it is `production`, the contact form accepts a Turnstile token only if it was issued on one of the production hostnames.

### Running locally

Install dependencies and start the development server:

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build and run the production server

Build the app and start the Node server. It serves the route handlers (`/api/chat`, `/api/quote`, `/api/markdown`), the contact server action and the proxy, so it is not a static export:

```bash
bun run build
bun start
```

The build validates the environment (copy `.env.sample` to `.env` first) and prerenders pages from the gateway, so `MANAGER_BACKEND_URL` and `API_KEY` must point at a reachable gateway with a valid key at build time.
