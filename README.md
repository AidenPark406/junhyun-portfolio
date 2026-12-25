# Junhyun Park — Portfolio

Personal portfolio site for **Junhyun Park (Aiden)** — Computer Science student at the University of Michigan ('28), Software & Gameplay Engineering.

Built on the open-source template [`BUMBAIYA/portfolio-v2`](https://github.com/BUMBAIYA/portfolio-v2) (the template README grants free use, modification and distribution; there is no `LICENSE` file in the template repo — keep credit to `BUMBAIYA/portfolio-v2` in the repo).

## 🖥️ Tech stack

- [Next.js 13](https://nextjs.org/) (Pages Router) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com) (theme in `src/styles/globals.css`, CSS variables)
- [Framer Motion](https://www.framer.com/motion/)
- [Nodemailer](https://nodemailer.com/) for the contact form (`src/pages/api/sendmail.ts`)

## ✏️ Where the content lives

| What | File |
| --- | --- |
| Site title, description, email, GitHub, LinkedIn, site URL | `src/data/siteMetaData.mjs` |
| Hero name / tagline / intro | `src/components/landing-hero.tsx` |
| About hero (bio, location) | `src/components/about-hero.tsx` |
| Experience entries | `src/data/experience.ts` |
| Education | `src/data/education.ts` |
| Honors & Patents | `src/data/honors.ts` |
| Skills | `src/data/skills.tsx` |
| Featured projects (home page) + project cards (Projects page) | `src/data/projects.ts` |
| Footer contact block & socials | `src/layout/footer.tsx` |
| Per-page SEO (title / description / keywords) | `src/pages/index.tsx`, `about.tsx`, `projects.tsx` |

### Placeholder assets to replace

Everything in `public/` is currently a clean placeholder (no real photos yet):

- `public/images/heroProfile.png` — replace with a headshot/portrait (square, ~425×425 or larger). It's rendered with a duotone filter.
- `public/images/projects/*.webp` — all project thumbnails are generated text cards (`scripts/make-placeholders.py`). Replace with real screenshots (aspect ratio ~2.1:1, e.g. 1260×600).
- `public/favicon.ico` — simple "JP" monogram placeholder.
- `public/static/homepage.png` — Open Graph / social preview image (1208×630) placeholder.
- `src/data/siteMetaData.mjs` → `siteUrl` is set to `https://junhyunpark.vercel.app` until the real domain is chosen.

## ✉️ Contact form (optional)

The "Send Message" form posts to `/api/sendmail`, which uses Nodemailer with a Gmail app password. Without env vars it returns an error (the `mailto:` link in the footer always works). To enable it, create `.env.local`:

```bash
NODEMAILER_USER=2junhyunpark@gmail.com
NODEMAILER_PASS=<16-char Google app password>
```

See the original README steps (Google Account → Security → 2-Step Verification → App passwords). **Never commit `.env.local`.**

## 🛠️ Development

Requires Node.js 18.17+ (tested with Node 20).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build + generates public/sitemap.xml and public/robots.txt
npm start
```

## 🚀 Deployment

**Vercel (recommended, free Hobby plan)** — native Next.js hosting; supports the `/api/sendmail` contact form via environment variables.

1. Push this folder to the GitHub repo `AidenPark406/junhyun-portfolio`.
2. On [vercel.com](https://vercel.com), "Add New → Project" and import that repo (framework auto-detected: Next.js).
3. (Optional) add `NODEMAILER_USER` / `NODEMAILER_PASS` env vars for the contact form.
4. Deploy, then update `siteUrl` in `src/data/siteMetaData.mjs` to the live URL and redeploy.

**GitHub Pages (static only)** — would need `output: "export"` in `next.config.js`; the `/api/sendmail` route would not work (the contact form would need to be removed or swapped for a `mailto:` form). Vercel is simpler for this template.
