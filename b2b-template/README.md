# B2B Template

A full-scale B2B marketing site with 45 routes, a mega-menu, and the complete set of pages a serious enterprise product needs — from solution pages and case studies to security documentation and an integration marketplace. Built in a strict black-and-white editorial design system.

## Quick start

```bash
npm install
npm run dev
# → http://localhost:3003
```

## Stack

- **Next.js 15** — App Router
- **React 19** — TypeScript strict mode
- **Tailwind CSS v4** — configured via `@theme {}` tokens in `app/globals.css`, no config file
- **MDX** — `@next/mdx` for the blog
- **Fonts** — [Syne](https://fonts.google.com/specimen/Syne) (body/UI) + [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (headings + display numbers)
- **Palette** — `#ffffff` bg · `#0a0a0a` text · `#888888` muted · `#e4e4e4` borders

## Pages

**Marketing core**

| Route | Description |
|---|---|
| `/` | Hero, metrics bar, value props, testimonials, feature sections, CTA |
| `/pricing` | Pricing tiers with feature comparison table |
| `/demo` | Demo request form with lead qualification |
| `/contact` | Contact form |
| `/login` | Login placeholder |

**Product**

| Route | Description |
|---|---|
| `/product` | Product overview |
| `/product/[module]` | Module detail pages (analytics, automation, integrations, security) |

**Solutions**

| Route | Description |
|---|---|
| `/solutions` | Solutions overview |
| `/solutions/[slug]` | Industry/role pages (financial-services, healthcare, retail, technology, for-revenue-ops, for-it-ops, for-finance) |

**Customers & social proof**

| Route | Description |
|---|---|
| `/customers` | Customer stories index |
| `/customers/[slug]` | Individual case studies (acme-corp, globex-industries, apex-solutions) |

**Resources & blog**

| Route | Description |
|---|---|
| `/blog` | Blog index |
| `/blog/[slug]` | MDX blog post |
| `/resources` | Resources hub (whitepapers, guides, webinars) |

**Company**

| Route | Description |
|---|---|
| `/about` | Company story, team, investors |
| `/careers` | Open roles |
| `/press` | Press kit and media coverage |
| `/partners` | Partner programme |

**Trust & legal**

| Route | Description |
|---|---|
| `/security` | Security overview |
| `/trust` | Trust centre |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/cookies` | Cookie policy |
| `/dpa` | Data processing agreement |
| `/subprocessors` | Subprocessor list |

**Integrations**

| Route | Description |
|---|---|
| `/integrations` | Integration marketplace |
| `/integrations/[slug]` | Integration detail pages (Salesforce, Slack, HubSpot, Microsoft Teams, Zapier) |

## What it can be adapted to

| Use case | What to change |
|---|---|
| **Enterprise SaaS** | Use as-is; wire demo form to CRM (HubSpot / Salesforce); add chat widget |
| **Data / analytics platform** | Lean into the metrics bar and feature sections; add a `/playground` live demo page |
| **Security / compliance product** | Promote the trust centre and DPA pages; add SOC 2 / ISO badge graphics |
| **HR / workforce tool** | Swap solution slugs to `for-hr`, `for-managers`, `for-employees`; add an ROI calculator |
| **FinTech / payments** | Add `/compliance` and `/bank-partners` pages; extend security section |
| **Healthcare SaaS** | Add a `/hipaa` compliance page; replace case study companies with healthcare providers |
| **DevTools / infrastructure** | Replace solutions with use-case pages (`ci-cd`, `monitoring`, `incident-response`) |
| **Professional services firm** | Strip product module pages; turn solutions into service lines; add `/case-studies` |
| **Marketplace** | Add `/for-buyers` and `/for-sellers` split; convert `/integrations` into a `/vendors` directory |
| **Agency** | Replace product pages with service pages; promote case studies and `/press` |

## Integrations (stub → wire up)

| Feature | TODO stub location | Suggested service |
|---|---|---|
| Auth | `/login` | NextAuth · Clerk · Supabase |
| Demo / lead form | `/demo` | HubSpot · Salesforce · Marketo |
| Chat widget | `ChatWidgetSlot` component | Intercom · Drift · Plain |
| Blog | `content/blog/` | MDX (built-in) |
| Email | Footer newsletter | ConvertKit · Beehiiv · Resend |

## Customising

- **Copy** — placeholder text is marked `{/* TODO: copy */}`
- **Solution slugs** — edit `app/solutions/[slug]/page.tsx` and update `generateStaticParams`
- **Integration slugs** — edit `app/integrations/[slug]/page.tsx` and update `generateStaticParams`
- **Mega-menu links** — edit `app/components/Navbar.tsx`
- **Colours** — edit the `@theme {}` block in `app/globals.css`
- **Fonts** — swap imports in `app/layout.tsx`; update CSS variable names to match
