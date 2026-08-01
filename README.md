# Muhamad Hamudi — Premium Developer Portfolio

Production React build of the Stitch "Ethereal Depth" design — Modern Soft Neumorphism, faithful to the original visual identity.

## Stack
React 19 · Vite · TypeScript · Tailwind CSS · Framer Motion · GSAP · React Router · React Icons · Lenis · Three.js

## Run
```bash
npm install
npm run dev      # local development
npm run build    # production build (type-checked)
npm run preview  # preview the build
```

## Deploy
Push to GitHub and import into Vercel — zero configuration needed (`vercel.json` handles SPA rewrites).

## Customize
- **Content** — everything lives in `src/data/content.ts` (profile, projects, skills, timeline, services). Add unlimited projects; each supports detail page, features, challenges, results, GitHub and live links.
- **Resume** — replace `public/resume.pdf` with your real CV.
- **Social links** — update `profile.socials` and `profile.email` in `content.ts`.
- **Design tokens** — palette, gradients, and neumorphic shadows are in `tailwind.config.js` and `src/styles/index.css`.

## Structure
```
src/
  components/
    layout/    Navbar, Footer, PageTransition
    ui/        ProjectCard, TiltCard, MagneticButton, Reveal, Stagger, Counter, TypingText, SectionHeading
    effects/   Background (blobs/grid/noise/Three particles), CursorGlow, ScrollProgress, LoadingScreen
  pages/       Home, Projects, ProjectDetail, About, Services
  data/        content.ts (single typed source of truth)
  hooks/       usePrefersReducedMotion
```

Accessibility: semantic landmarks, ARIA labels, keyboard-visible focus, skip link, `prefers-reduced-motion` respected everywhere (animations, Three.js, Lenis-safe).
