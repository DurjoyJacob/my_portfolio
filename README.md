# Durjoy Mrong — Portfolio

A single-page portfolio built with Next.js (App Router), Tailwind CSS, and
Framer Motion.

## Theme: "Build Log"

Durjoy works across two worlds — enterprise fintech software and 2D game
development — so the site is framed as a developer's build log / game HUD
rather than a generic template:

- **Experience** is shown as version-numbered patch notes (v1.0, v1.1…)
- **Skills** are ability bars grouped into a skill tree
- **Projects** are "level select" cards
- **Nav bar** has a scroll-driven XP bar as its bottom edge (the signature
  motion element) — it fills as you scroll through the page
- Color palette: deep charcoal-navy base, electric cyan primary accent, warm
  amber secondary accent — deliberately avoiding the generic cream/terracotta
  or black/neon-green looks common in AI-generated portfolios

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The dev server needs internet access on first
run to fetch Google Fonts (Space Grotesk, Inter, JetBrains Mono) via
`next/font/google`.

```bash
npm run build
npm start
```

## Editing content

All resume content (name, experience, projects, skills, education) lives in
one place: `lib/data.ts`. Update that file and every section re-renders
automatically — no need to touch component files for content changes.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, metadata
  page.tsx           Assembles all sections
  globals.css         Global styles, focus states, reduced-motion support
components/
  Navbar.tsx          Scroll-XP-bar nav (signature element)
  Hero.tsx            Title-screen style hero
  About.tsx           Bio panel
  Experience.tsx      Patch-notes timeline
  Projects.tsx        Level-select project grid
  Skills.tsx          Ability-tree skill bars
  Contact.tsx         "Continue?" contact section
  Footer.tsx
  ui/                 Reusable primitives: Button, Badge, ProgressBar,
                       SectionHeading, Reveal (scroll-in motion wrapper)
lib/
  data.ts             All resume content in one place
```

## Accessibility / HCI notes

- Visible keyboard focus ring on every interactive element (never suppressed)
- `prefers-reduced-motion` respected globally — animations collapse to near-
  instant for users who request it
- Skill bars use proper `role="progressbar"` + ARIA value attributes
- Color palette checked for adequate contrast against the dark background
- Fully responsive from mobile up; nav links collapse below `sm` breakpoint
