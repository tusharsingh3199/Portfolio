# Tushar Singh — Portfolio

A responsive, single-page portfolio for [eureka7.xyz](https://eureka7.xyz). The visual direction pairs a blue glass palette with a full-screen Eureka Seven background, technical typography, and restrained motion.

## Features

- Fixed responsive navigation with active-section feedback and a compact mobile menu.
- Persistent light/dark theme toggle and an accessible back-to-top control.
- One-page vertical layout: hero, about, toolkit, projects, experience, milestones, skills, and contact.
- Responsive project panels with original SVG cover illustrations and links to source repositories.
- Full-screen background image with translucent blue panels for readable content.
- Scroll-triggered section reveals with animated project signal paths.
- Drifting hero clouds, subtle pointer and scroll parallax, cursor lighting, and a reading-progress indicator.
- Magnetic primary action and lightly interactive project cards with artwork scans and pointer tilt.
- Glassy, pointer-tilting technology badges.
- Technology logos loaded from Simple Icons with a text-mark fallback if a logo is unavailable.
- Reduced-motion support for visitors who prefer less animation.
- Mobile navigation and primary controls use touch-friendly target sizes.
- Résumé download and direct email and social links.
- No UI framework, animation library, analytics, or required environment variables.

## Technology

- **Next.js 15** with the App Router
- **React 19** and **TypeScript**
- Custom CSS and inline SVG illustrations
- Simple Icons CDN for technology marks
- Fonts loaded with `next/font/google` (Chakra Petch and JetBrains Mono)

## Getting started

### Requirements

- Node.js 18.18 or newer
- npm

### Install and run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

The production server runs at [http://localhost:3000](http://localhost:3000) by default.

## Project scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create and type-check the production build. |
| `npm start` | Serve the production build; run `npm run build` first. |

There are currently no separate lint or test scripts in `package.json`.

## Repository structure

```text
app/
  globals.css       Global styles, responsive layout, and reduced-motion rules
  layout.tsx        Root layout, fonts, and site metadata
  page.tsx          Portfolio sections and page composition
components/
  TechBadge.tsx     Interactive technology badges and logos
  Reveal.tsx        Scroll-triggered reveal wrapper
  SiteNavigation.tsx Active-section navigation and mobile menu
  ThemeToggle.tsx   Persistent light/dark theme control
lib/
  data.ts           Portfolio copy, skills, project data, and external links
public/
  Tushar_Singh_Resume.pdf
  assets/
    eureka7.png
    brain-tumor/cover.svg
    rate-limiter/cover.svg
    neural-flow/cover.svg
    agentic-game/cover.svg
```

## Updating portfolio content

Most of the portfolio content is centralized in [`lib/data.ts`](./lib/data.ts). Update the exported data there to change:

- Social profiles and contact email
- Technology groups and skills
- Project descriptions, highlights, dates, technologies, and repository URLs
- Freelance experience and achievements

The page structure and section copy are in [`app/page.tsx`](./app/page.tsx). Update the title and description in [`app/layout.tsx`](./app/layout.tsx) when changing the site's metadata.

### Résumé

Replace `public/Tushar_Singh_Resume.pdf` to update the file served by the résumé download link. Files in `public/` are publicly accessible, so make sure the PDF contains only information you intend to publish.

### Project artwork

The project panels currently use original SVG illustrations:

```text
public/assets/brain-tumor/cover.svg
public/assets/rate-limiter/cover.svg
public/assets/neural-flow/cover.svg
public/assets/agentic-game/cover.svg
```

To use project screenshots, add optimized images under the matching `public/assets/<project>/` directory and update the corresponding image path and alt text in `app/page.tsx`. Keep source images suitable for mobile as well as desktop screens.

## Projects featured

- **3D Brain Tumor Segmentation** — 3D U-Net and Swin-UNETR segmentation of BraTS 2019 MRI, with a FastAPI service and Streamlit interface. [Source repository](https://github.com/tusharsingh3199/3D-Brain-Tumor-Segmentation)
- **Distributed Rate Limiter** — Atomic multi-limit rate limiting for Python services with Redis and Lua, three algorithms, FastAPI/ASGI integrations, and Prometheus/Grafana observability. [Source repository](https://github.com/tusharsingh3199/Distributed-Rate-Limiter)
- **Neural Flow Dynamics** — A weather forecasting and disaster decision-support research platform with provenance-tracked data pipelines. [Source repository](https://github.com/tusharsingh3199/Neural-Flow-Dynamics)
- **Agentic-GameAI** — A modular framework for LLM agents playing games, with shared tooling for execution, logs, and visualization. [Source repository](https://github.com/tusharsingh3199/Agentic-Game-AI)

