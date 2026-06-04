# Education Template

A full-featured education and course-selling website. Covers the complete lifecycle of an online education business — from browsing a course catalog and watching a lesson preview to joining a live cohort, booking a coaching session, and participating in a community. Built in a strict black-and-white editorial design system.

## Quick start

```bash
npm install
npm run dev
# → http://localhost:3004
```

## Stack

- **Next.js 15** — App Router
- **React 19** — TypeScript strict mode
- **Tailwind CSS v4** — configured via `@theme {}` tokens in `app/globals.css`, no config file
- **MDX** — `@next/mdx` for the blog; posts export a `metadata` object (no YAML frontmatter)
- **Course data** — static array in `lib/courses.ts` (no database required out of the box)
- **Fonts** — [Syne](https://fonts.google.com/specimen/Syne) (body/UI) + [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (headings + prices)
- **Palette** — `#ffffff` bg · `#0a0a0a` text · `#888888` muted · `#e4e4e4` borders

## Pages

| Route | Description |
|---|---|
| `/` | Hero, social proof strip, featured courses, value props, testimonials, instructor bio, newsletter, FAQ |
| `/courses` | Full course catalog grid |
| `/courses/[slug]` | Course detail — YouTube preview embed, syllabus accordion, sticky enroll sidebar |
| `/blog` | Blog index |
| `/blog/[slug]` | MDX blog post |
| `/pricing` | Free · Pro · Team membership tiers |
| `/coaching` | 1-on-1 coaching session types and booking CTA |
| `/cohorts` | Live cohort schedule with start dates and seat counts |
| `/community` | Community overview and join CTA |
| `/about` | Instructor bio, credentials, story |
| `/dashboard` | Student dashboard skeleton (static — auth not wired) |
| `/contact` | Contact form |
| `/login` | Login placeholder |
| `/signup` | Signup / enroll placeholder |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Adding courses

Edit `lib/courses.ts` to add, remove, or update courses. Each course object includes title, subtitle, description, instructor, level, duration, student count, rating, price, topics list, and a full module/lesson syllabus.

## Adding blog posts

Add `.mdx` files to `content/blog/`. Export metadata at the top:

```mdx
export const metadata = {
  title: 'Your post title',
  description: 'One-line description',
  date: '2026-06-01',
  author: 'Author Name',
  readTime: '5 min read',
}

# Your post title
...
```

Then register the slug in `app/blog/page.tsx` and `app/blog/[slug]/page.tsx`.

## What it can be adapted to

| Use case | What to change |
|---|---|
| **Solo creator / course author** | Update instructor bio; replace placeholder courses with real ones; wire Stripe to enroll CTAs |
| **Design or creative school** | Use as-is; swap placeholder copy and course topics for your subject area |
| **Coding bootcamp** | Rename `/cohorts` to `/bootcamps`; add a `/curriculum` page; add job placement stats to homepage |
| **Fitness / wellness coaching** | Rename `/courses` to `/programs`; replace course cards with programme cards; add `/transformations` page |
| **Language learning** | Add a proficiency filter to `/courses`; add a `/free-lessons` page with ungated content |
| **Business / MBA-style school** | Promote `/cohorts` and `/coaching`; add a `/faculty` page; add an alumni testimonial strip |
| **Kids / youth education** | Add a `/for-parents` page; simplify nav; add age-range filters to course catalog |
| **Corporate L&D platform** | Add a `/for-teams` pricing page; add a `/enterprise` contact form; promote the dashboard |
| **Newsletter + course bundle** | Integrate ConvertKit/Beehiiv into the newsletter CTA; gate course access behind a list subscription |
| **Membership community** | Promote the `/community` page; make `/pricing` membership-first; downplay individual course sales |
| **Podcast + education** | Add a `/podcast` episodes page; use blog for show notes; link episodes from course pages |

## Integrations (stub → wire up)

| Feature | TODO stub location | Suggested service |
|---|---|---|
| Payments | Enroll buttons in `/courses/[slug]`, `/pricing` | Stripe |
| Auth + student dashboard | `/login`, `/signup`, `/dashboard` | NextAuth · Clerk · Supabase |
| Booking (coaching) | `/coaching` book buttons | Calendly · cal.com |
| Email capture | Newsletter component in Footer | ConvertKit · Beehiiv · Resend |
| Community | `/community` join CTA | Discord · Circle · Slack |
| Video hosting | `CoursePlayer` component (YouTube embed) | Mux · Cloudflare Stream · Vimeo |

## Customising

- **Copy** — placeholder text is marked `{/* TODO: copy */}`
- **Course slugs** — edit the `courses` array in `lib/courses.ts` and re-run the dev server
- **Pricing tiers** — edit `app/pricing/page.tsx`
- **Cohort schedule** — edit `app/cohorts/page.tsx`
- **Colours** — edit the `@theme {}` block in `app/globals.css`
- **Fonts** — swap imports in `app/layout.tsx`; update CSS variable names to match
- **Nav links** — edit `app/components/Navbar.tsx`
