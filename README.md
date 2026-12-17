# Muhammad Hamza — Portfolio

Personal portfolio site for Muhammad Hamza, Senior QA Automation Engineer.
It uses a "test runner" look: mono labels, status rows and one accent colour.
The site is dark by default and has a light theme toggle.

## Stack

- React 19 + TypeScript (strict), built with Vite
- Plain CSS with design tokens (`src/styles/tokens.css`) and CSS Modules per component
- `@fontsource` fonts: Space Grotesk and JetBrains Mono
- `framer-motion` for reveal and hover motion (off when the user prefers reduced motion)
- `lucide-react` for icons, plus inline SVG brand icons

## Scripts

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
npm run lint     # run ESLint
```

## Structure

```
public/                  resume.pdf (download), favicon.svg
src/
  data/portfolio.ts      all site content: profile, hero text, stats, experience, education, projects, testing steps, skills, certifications
  types/index.ts         shared TypeScript types
  styles/                design tokens and global styles
  hooks/                 useInView, useCountUp
  components/            one folder per section, each with a CSS Module
  App.tsx                page layout and section order
```

## Editing content

All text and numbers live in `src/data/portfolio.ts`.
To update the resume, replace `public/resume.pdf`. The download buttons link to `/resume.pdf`.
The theme choice is saved in `localStorage` under the key `theme`.

## Deploy

`netlify.toml` is set up for Netlify: build command `npm run build`, publish folder `dist`.
