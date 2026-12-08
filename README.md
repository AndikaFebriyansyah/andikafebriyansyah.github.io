# Andika Febriyansyah — Portfolio

Personal portfolio of an Electrical Engineer (embedded systems, IoT, automation, control systems).

**Live:** https://andikafebriyansyah.github.io/

## Features

- Hero with intro animation, rotating focus words, and a blur-on-scroll effect (CSS scroll-driven animation)
- Projects with detail dialogs, Experience timeline, Skills with category tabs, Contact form
- Scroll progress bar in the navbar (CSS scroll-driven animation, no JavaScript)
- Content-driven: all text lives in `src/data/`, so updating the portfolio never touches the components
- Desktop-first layout

## Tech stack

- [React](https://react.dev) + TypeScript
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) v4 (the only stylesheet is `src/index.css`)
- Prettier (with the Tailwind plugin) and Oxlint
- GitHub Actions for deployment to GitHub Pages

No animation library: effects use CSS, `IntersectionObserver`, and native browser features.

## Project structure

```
src/
├── components/   Nav, Profile, Projects, Experience, Skills, Certifications, Contact
│                 ui.tsx (shared: Reveal, Section, GroupHeading, Toast, Footer), icons.tsx
├── hooks/        useScroll, useAnimation, useContact
├── data/         links, profile, projects, experience, skills  <- edit content here
├── lib/          utils.ts (asset paths, date formatting)
├── types.ts
└── index.css     Tailwind import, design tokens, animations
public/           images, fonts, CV
```

## Getting started

Requires Node.js (LTS).

```bash
npm install
npm run dev       # development server
npm run build     # type-check and production build into dist/
npm run preview   # preview the production build
npm run lint      # Oxlint
npm run format    # Prettier
```

## Updating content

| What                                               | File                     |
| -------------------------------------------------- | ------------------------ |
| Name, links, email, CV path, contact form endpoint | `src/data/links.ts`      |
| Hero text and rotating focus words                 | `src/data/profile.ts`    |
| Projects (cards and detail dialogs)                | `src/data/projects.ts`   |
| Work experience and education                      | `src/data/experience.ts` |
| Skills and certifications                          | `src/data/skills.ts`     |

Images go in `public/images/` (WebP). Reference them with `asset("images/...")`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages
(Settings → Pages → Source: GitHub Actions).

## Browser support

The scroll-driven effects (navbar progress bar and hero blur) use `animation-timeline`, which is supported in
current Chrome, Edge, Safari 26+, and Firefox 159+. Older browsers simply do not show those two effects; all
content remains visible.
