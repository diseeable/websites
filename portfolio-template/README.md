# Portfolio Template

An editorial, minimalist portfolio website built with Next.js and Tailwind CSS. Inspired by the clean typographic aesthetic of middleplane.com — generous whitespace, tight letter-spacing, and a strict black-and-white palette.

## Quick start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Stack

- **Next.js 15** — App Router
- **React 19** — TypeScript strict mode
- **Tailwind CSS v4** — configured via `@theme {}` tokens in `app/globals.css`, no config file
- **Font** — [Syne](https://fonts.google.com/specimen/Syne) (body + headings)
- **Palette** — `#ffffff` bg · `#0a0a0a` text · `#888888` muted · `#e4e4e4` borders

## Pages

| Route | Description |
|---|---|
| `/` | Hero, selected work grid, brief bio |
| `/portfolio` | Full project archive |
| `/about` | Extended bio, experience, approach |
| `/jobs` | Open roles / availability |

## What it can be adapted to

| Use case | What to change |
|---|---|
| **Freelance designer portfolio** | Swap work grid images, update bio copy, add a contact form to `/about` |
| **Photographer** | Replace text-heavy grid with full-bleed image tiles; add a `/prints` shop page |
| **Developer portfolio** | Add a `/projects` page with GitHub links and tech stack tags |
| **Creative director** | Add a `/clients` page and case study sub-pages under `/portfolio/[slug]` |
| **Agency showcase** | Extend `/jobs` into a full careers section; add a `/contact` lead form |
| **Personal blog** | Add MDX blog support (see `saas-template` for the pattern) and link from homepage |
| **Artist website** | Add a `/shop` page with static product listings, wire Stripe later |
| **Consultant / advisor** | Turn `/jobs` into a `/services` page with a booking CTA |

## Customising

- **Copy** — placeholder text is marked `{/* TODO: copy */}`
- **Images** — drop files into `public/` and reference with `<Image src="/your-file.jpg" />`
- **Colours** — edit the `@theme {}` block in `app/globals.css`
- **Fonts** — swap the import in `app/layout.tsx`; update the CSS variable name to match
- **Nav links** — edit `app/components/Navigation.tsx`
