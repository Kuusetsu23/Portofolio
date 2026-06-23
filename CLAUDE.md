# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server at http://localhost:3000
- `npm run build` - Create production build
- `npm run start` - Preview production build locally
- `npm run lint` - Run ESLint for code linting

## Project Structure

- `src/app/` - Next.js App Router (pages, layout, route groups)
- `src/components/` - Reusable UI components (Hero, Navbar, Skill, ProjectCard, etc.)
- `src/data/` - Centralized data source (`portfolio.ts` contains site content)
- `src/lib/` - Utility files (icon mappings)
- `src/app/globals.css` - Tailwind CSS base styles

## Key Files

- `src/data/portfolio.ts` - Edit to update site content (name, role, about, skills, projects, contacts)
- `src/app/layout.tsx` - Root layout, providers, and metadata
- `src/app/page.tsx` - Home page composes sections
- `next.config.ts` - Next.js configuration
- `tailwind.config.js` - Tailwind CSS configuration (if present)
- `eslint.config.mjs` - ESLint configuration

## Styling

- Tailwind CSS v4 for utility-first styling
- Dark/light mode via Tailwind's class strategy and system preference
- Framer Motion for animations (imported as `motion`)

## Component Patterns

- Sections are imported and composed in `src/app/page.tsx`
- Reusable components follow props pattern for content injection
- Icons from React Icons library via `src/lib/icons.ts` mapping