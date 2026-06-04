# SaaS Template

A clean, editorial SaaS marketing site with an MDX-powered blog. Built to cover everything a software product launch needs — from feature highlights and pricing to legal pages and auth entry points — all in a strict black-and-white design system.

## Quick start

```bash
npm install
npm run dev
# → http://localhost:3002
```

## Stack

- **Next.js 15** — App Router
- **React 19** — TypeScript strict mode
- **Tailwind CSS v4** — configured via `@theme {}` tokens in `app/globals.css`, no config file
- **MDX** — `@next/mdx` for the blog; posts export a `metadata` object (no YAML frontmatter)
- **Fonts** — [Syne](https://fonts.google.com/specimen/Syne) (body/UI) + [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (headings)
- **Palette** — `#ffffff` bg · `#0a0a0a` text · `#888888` muted · `#e4e4e4` borders

## Pages

| Route | Description |
|---|---|
| `/` | Hero, feature highlights, social proof, pricing preview, FAQ, CTA |
| `/features` | Full feature breakdown |
| `/pricing` | Pricing tiers with comparison table |
| `/about` | Team, mission, story |
| `/blog` | Blog index |
| `/blog/[slug]` | MDX blog post |
| `/contact` | Contact form |
| `/login` | Login placeholder |
| `/signup` | Signup placeholder |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Blog posts

Add new posts to `content/blog/` as `.mdx` files. Export metadata at the top:

```mdx
export const metadata = {
  title: 'Your post title',
  description: 'One-line description',
  date: '2026-06-01',
  author: 'Author Name',
  readTime: '4 min read',
}

# Your post title
...
```

Then register the slug in `app/blog/page.tsx` and `app/blog/[slug]/page.tsx`.

## What it can be adapted to

| Use case | What to change |
|---|---|
| **Developer tool / CLI** | Add a `/docs` section; swap feature icons for code snippet screenshots |
| **Mobile app** | Replace hero screenshot placeholder with phone mockup; add App Store / Play Store links |
| **API product** | Add a `/docs` page and a `/status` page; extend the blog for changelogs |
| **Newsletter / media product** | Remove pricing; make the homepage CTA an email subscribe form; wire to Beehiiv/ConvertKit |
| **Chrome extension** | Add a `/changelog` page; link to the Chrome Web Store from every CTA |
| **Design tool** | Add a `/gallery` or `/templates` page showing example outputs |
| **Marketplace / platform** | Add `/for-buyers` and `/for-sellers` pages; extend pricing into a commission model |
| **Open-source project** | Replace pricing with a GitHub stars badge and a `/sponsors` page |
| **Internal tool** | Strip public-facing pricing/signup; replace with SSO/auth gating |

## Integrations (stub → wire up)

| Feature | TODO stub location | Suggested service |
|---|---|---|
| Auth | `/login`, `/signup` | NextAuth · Clerk · Supabase |
| Email capture | Newsletter form in Footer | ConvertKit · Beehiiv · Resend |
| Contact form | `/contact` | Resend · Formspree |

## Customising

- **Copy** — placeholder text is marked `{/* TODO: copy */}`
- **Colours** — edit the `@theme {}` block in `app/globals.css`
- **Fonts** — swap imports in `app/layout.tsx`; update CSS variable names to match
- **Nav links** — edit `app/components/Navbar.tsx`
