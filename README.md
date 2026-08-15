# Ashif — Full Stack Developer Portfolio

A production-quality developer portfolio built with React 19, Vite, Tailwind CSS v4 and Framer Motion. Visual identity is a "code editor / terminal" motif — grounded in the stack itself (Laravel red + a muted React cyan as accents) rather than a generic template look.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

Requires Node.js 18+.

## Architecture

Content and presentation are deliberately separated: every section component reads from a plain-data file in `src/data/`, so updating your name, jobs, or projects never requires touching JSX.

```
src/
├── data/                     # Single source of truth for all content
│   ├── profile.js            # Name, role, bio, contact links
│   ├── skills.js              # Skill groups + proficiency levels
│   ├── experience.js          # Career timeline
│   ├── projects.js            # Featured projects
│   └── highlights.js          # Career highlight stat cards
│
├── hooks/
│   └── useActiveSection.js    # Scrollspy for nav highlighting
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Sticky nav styled as editor tabs
│   │   └── Footer.jsx
│   │
│   ├── ui/                     # Small, reusable, presentational only
│   │   ├── EditorWindow.jsx    # Signature "code editor" chrome
│   │   ├── SectionEyebrow.jsx  # "// file.ext" section labels
│   │   ├── Tag.jsx             # Tech/skill pills
│   │   ├── Button.jsx
│   │   └── Typewriter.jsx      # Hero role-cycling effect
│   │
│   └── sections/                # One file per page section
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Experience.jsx
│       ├── Projects.jsx
│       │   └── projects/
│       │       ├── ProjectCard.jsx
│       │       └── ScreenshotPlaceholder.jsx
│       ├── Highlights.jsx
│       └── Contact.jsx
│
├── App.jsx                     # Composes layout + sections
├── main.jsx                    # React entry point
└── index.css                   # Tailwind v4 theme tokens + base styles
```

## Customizing content

- **Your info:** edit `src/data/profile.js` (name, email, socials, resume link).
- **Jobs:** add/edit entries in `src/data/experience.js` — the timeline renders in reverse-chronological order automatically.
- **Projects:** add/edit entries in `src/data/projects.js`. Each project needs `description`, `features`, `technologies`, `screenshots`, and a `github` link.
- **Screenshots:** projects currently use `ScreenshotPlaceholder` (a stylized mock browser). To use real screenshots, drop images into `public/screenshots/` and swap `<ScreenshotPlaceholder />` for a plain `<img>` in `ProjectCard.jsx`.
- **Resume:** drop your PDF at `public/resume.pdf` (referenced by `profile.resumeUrl`).
- **Colors/fonts:** all design tokens live in the `@theme` block at the top of `src/index.css`.

## Deployment

The app builds to static files in `dist/`. It deploys as-is to Vercel, Netlify, GitHub Pages, or any static host — no server required.
